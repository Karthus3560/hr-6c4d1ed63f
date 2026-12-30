from dateutil.relativedelta import relativedelta

from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class ZenHrContractRenewWizard(models.TransientModel):
    """Renewal: the new contract is saved at once. A new basic salary is not written on it:
    it becomes a Salary Adjustment request and only applies when that is approved."""
    _name = 'zen.hr.contract.renew.wizard'
    _description = 'Renew Contract'

    employee_id = fields.Many2one('hr.employee', required=True)
    currency_id = fields.Many2one(related='employee_id.company_id.currency_id')
    current_end = fields.Date('Current Contract Ends', compute='_compute_current')
    current_wage = fields.Monetary('Current Basic Salary', compute='_compute_current')
    limited = fields.Selection([('limited', 'Limited'), ('unlimited', 'Unlimited')], string='Duration', default='limited', required=True)
    contract_type_id = fields.Many2one('hr.contract.type', 'Contract Type')
    job_title = fields.Char('Job Title')
    date_start = fields.Date('Start Date', required=True)
    date_end = fields.Date('End Date')
    new_wage = fields.Monetary('New Basic Salary', help="Leave empty to keep the current salary.")
    notes = fields.Text()

    @api.depends('employee_id')
    def _compute_current(self):
        for wiz in self:
            emp = wiz.employee_id.sudo()
            last = self._last_contract(emp)
            wiz.current_end = last.contract_date_end
            wiz.current_wage = last.wage

    @api.model
    def _last_contract(self, emp):
        """The latest contract of the employee, which may already be a future one."""
        versions = emp.sudo().version_ids.sorted('date_version')
        return versions.filtered('contract_date_start')[-1:] or versions[-1:]

    @api.model
    def default_get(self, fields_list):
        res = super().default_get(fields_list)
        emp = self.env['hr.employee'].browse(res.get('employee_id')).sudo()
        if emp:
            today = fields.Date.context_today(self)
            last = self._last_contract(emp)
            start = last.contract_date_end + relativedelta(days=1) if last.contract_date_end else today
            res.update({
                'job_title': last.job_title, 'contract_type_id': last.contract_type_id.id,
                'date_start': start, 'date_end': start + relativedelta(years=1, days=-1),
            })
        return res

    def action_renew(self):
        self.ensure_one()
        if not self.env.user.has_group('hr.group_hr_user'):
            raise UserError(_("Only HR can renew a contract."))
        emp = self.employee_id.sudo()
        if not emp.active:
            raise UserError(_("A terminated employee can't be renewed."))
        end = False if self.limited == 'unlimited' else self.date_end
        if self.limited == 'limited' and not end:
            raise ValidationError(_("A limited contract needs an end date."))
        if end and end <= self.date_start:
            raise ValidationError(_("The end date must be after the start date."))
        if self.new_wage < 0:
            raise ValidationError(_("The new basic salary must be more than 0."))
        current = self._last_contract(emp)
        old_start, old_wage = current.contract_date_start, current.wage
        if old_start and self.date_start <= old_start:
            raise ValidationError(_("The new contract must start after the current contract's start date."))
        # Close the running contract the day before the new one starts.
        if old_start and (not current.contract_date_end or current.contract_date_end >= self.date_start):
            current.write({'contract_date_end': self.date_start - relativedelta(days=1)})
        version = emp.create_contract(self.date_start)
        vals = {'contract_date_end': end, 'wage': old_wage}
        if self.job_title:
            vals['job_title'] = self.job_title
        if self.contract_type_id:
            vals['contract_type_id'] = self.contract_type_id.id
        version.write(vals)
        emp.message_post(body=_(
            "Contract renewed: %(start)s to %(end)s.%(notes)s", start=self.date_start, end=end or _("open ended"),
            notes=(" " + self.notes) if self.notes else ""))
        adjustment = False
        if self.new_wage and self.new_wage != old_wage:
            adjustment = self.env['zen.hr.salary.adjustment'].sudo().create({
                'employee_id': emp.id, 'version_id': version.id, 'old_wage': old_wage, 'new_wage': self.new_wage,
                'effective_date': self.date_start, 'reason': self.notes or _("Contract renewal"),
            })
        message = _("Contract renewed.") if not adjustment else _(
            "Contract renewed. Salary change %s is waiting for approval; the contract keeps the current salary until then.", adjustment.name)
        return {
            'type': 'ir.actions.client', 'tag': 'display_notification',
            'params': {'type': 'success', 'message': message, 'sticky': False, 'next': {'type': 'ir.actions.act_window_close'}},
        }
