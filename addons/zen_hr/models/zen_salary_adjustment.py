from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class ZenHrSalaryAdjustment(models.Model):
    """A change of the basic salary. It goes Direct Manager, then Finance, then CEO.
    The contract keeps the old salary until the last approval."""
    _name = 'zen.hr.salary.adjustment'
    _description = 'Salary Adjustment'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _order = 'id desc'

    name = fields.Char('Reference', default=lambda self: _('New'), readonly=True, copy=False)
    employee_id = fields.Many2one('hr.employee', required=True, tracking=True)
    version_id = fields.Many2one('hr.version', 'Contract', readonly=True)
    manager_user_id = fields.Many2one('res.users', 'Direct Manager', compute='_compute_manager_user_id', store=True)
    company_id = fields.Many2one(related='employee_id.company_id', store=True)
    currency_id = fields.Many2one(related='company_id.currency_id')
    old_wage = fields.Monetary('Current Basic Salary', readonly=True)
    new_wage = fields.Monetary('New Basic Salary', required=True, tracking=True)
    effective_date = fields.Date(required=True, default=fields.Date.context_today)
    reason = fields.Text()
    state = fields.Selection([('manager', 'Direct Manager'), ('finance', 'Finance'), ('ceo', 'CEO'),
                              ('approved', 'Approved'), ('rejected', 'Rejected')],
                             default='manager', required=True, tracking=True, copy=False)
    reject_reason = fields.Text('Rejection Reason', readonly=True, copy=False)
    can_approve = fields.Boolean(compute='_compute_can_approve')

    @api.depends('employee_id.parent_id.user_id')
    def _compute_manager_user_id(self):
        for adj in self:
            adj.manager_user_id = adj.employee_id.parent_id.user_id

    @api.depends_context('uid')
    @api.depends('state', 'manager_user_id')
    def _compute_can_approve(self):
        user = self.env.user
        finance = user.has_group('zen_hr.group_zen_finance_approver')
        ceo = user.has_group('zen_hr.group_zen_ceo_approver')
        for adj in self:
            adj.can_approve = ((adj.state == 'manager' and (adj.manager_user_id == user or ceo))
                               or (adj.state == 'finance' and finance) or (adj.state == 'ceo' and ceo))

    @api.constrains('new_wage')
    def _check_new_wage(self):
        for adj in self:
            if adj.new_wage <= 0:
                raise ValidationError(_("The new basic salary must be more than 0."))

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if vals.get('name', _('New')) == _('New'):
                vals['name'] = self.env['ir.sequence'].sudo().next_by_code('zen.hr.salary.adjustment') or _('New')
        adjustments = super().create(vals_list)
        for adj in adjustments:
            emp = adj.employee_id.sudo()
            if not adj.version_id:
                adj.version_id = emp.version_id
            if not adj.old_wage:
                adj.old_wage = adj.version_id.sudo().wage
            if adj.new_wage == adj.old_wage:
                raise UserError(_("The new basic salary is the same as the current one."))
            # No direct manager (or the manager is the employee): the chain starts at Finance.
            if not adj.manager_user_id or adj.manager_user_id == emp.user_id:
                adj.state = 'finance'
            adj._notify_approvers()
        return adjustments

    def _approver_users(self):
        self.ensure_one()
        if self.state == 'manager':
            return self.manager_user_id
        xmlid = {'finance': 'zen_hr.group_zen_finance_approver', 'ceo': 'zen_hr.group_zen_ceo_approver'}.get(self.state)
        return self.env.ref(xmlid).sudo().user_ids if xmlid else self.env['res.users']

    def _notify_approvers(self):
        for adj in self.sudo():
            for user in adj._approver_users():
                adj.activity_schedule('mail.mail_activity_data_todo', user_id=user.id,
                                      summary=_("Salary adjustment to approve: %s", adj.employee_id.name))

    def action_approve(self):
        for adj in self:
            if not adj.can_approve:
                raise UserError(_("This request is not waiting for your approval."))
            adj = adj.sudo()
            adj.activity_ids.action_done()
            if adj.state == 'manager':
                adj.state = 'finance'
            elif adj.state == 'finance':
                adj.state = 'ceo'
            else:
                adj.version_id.write({'wage': adj.new_wage})
                adj.state = 'approved'
                adj.employee_id.message_post(body=_(
                    "Salary adjustment %(ref)s approved: basic salary %(old)s to %(new)s, effective %(date)s.",
                    ref=adj.name, old=adj.old_wage, new=adj.new_wage, date=adj.effective_date))
                continue
            adj._notify_approvers()
        return True

    def action_reject(self):
        self.ensure_one()
        if not self.can_approve:
            raise UserError(_("This request is not waiting for your approval."))
        return {'type': 'ir.actions.act_window', 'name': _("Reject Salary Adjustment"), 'res_model': 'zen.hr.reject.wizard',
                'view_mode': 'form', 'target': 'new', 'context': {'default_adjustment_id': self.id}}
