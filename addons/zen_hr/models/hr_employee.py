from dateutil.relativedelta import relativedelta

from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class HrEmployee(models.Model):
    _inherit = 'hr.employee'

    zen_housing = fields.Monetary(related='version_id.zen_housing', readonly=False, inherited=True, groups="hr.group_hr_manager")
    zen_transport = fields.Monetary(related='version_id.zen_transport', readonly=False, inherited=True, groups="hr.group_hr_manager")
    zen_total = fields.Monetary(related='version_id.zen_total', inherited=True, groups="hr.group_hr_manager")

    zen_employee_no = fields.Char('Employee No.', copy=False, tracking=True, groups="hr.group_hr_user",
                                  help="Unique number of the employee. Filled in automatically when left empty.")
    zen_status = fields.Selection([('pending', 'Pending'), ('active', 'Active'), ('terminated', 'Terminated')],
                                  string='Employment Status', compute='_compute_zen_status', groups="hr.group_hr_user",
                                  help="Pending: hired, but the first working day (contract start) is still ahead.")
    zen_days_to_contract_end = fields.Integer(compute='_compute_zen_status', groups="hr.group_hr_user")
    zen_family_ids = fields.One2many('zen.hr.employee.family', 'employee_id', string='Family', groups="hr.group_hr_user")
    zen_document_ids = fields.One2many('zen.hr.employee.document', 'employee_id', string='Documents', groups="hr.group_hr_user")
    zen_asset_ids = fields.One2many('zen.hr.employee.asset', 'employee_id', string='Assets', groups="hr.group_hr_user")
    zen_adjustment_ids = fields.One2many('zen.hr.salary.adjustment', 'employee_id', string='Salary Adjustments', groups="hr.group_hr_manager")

    def _compute_zen_status(self):
        today = fields.Date.context_today(self)
        for employee in self:
            emp = employee.sudo()
            start, end = emp.contract_date_start, emp.contract_date_end
            if not emp.active:
                employee.zen_status = 'terminated'
            elif start and start > today:
                employee.zen_status = 'pending'
            else:
                employee.zen_status = 'active'
            employee.zen_days_to_contract_end = (end - today).days if end and emp.active else 9999

    @api.constrains('zen_employee_no')
    def _check_zen_employee_no(self):
        for employee in self.filtered('zen_employee_no'):
            if self.with_context(active_test=False).sudo().search_count(
                    [('zen_employee_no', '=', employee.zen_employee_no), ('id', '!=', employee.id)]):
                raise ValidationError(_("Employee number %s has already been taken.", employee.zen_employee_no))

    @api.constrains('work_email', 'active')
    def _check_zen_work_email(self):
        for employee in self.filtered(lambda e: e.work_email and e.active):
            if self.sudo().search_count([('work_email', '=ilike', employee.work_email), ('id', '!=', employee.id),
                                         ('company_id', '=', employee.company_id.id)]):
                raise ValidationError(_("The work email %s is already used by another employee.", employee.work_email))

    @api.constrains('birthday')
    def _check_zen_age(self):
        limit = fields.Date.context_today(self) - relativedelta(years=18)
        for employee in self:
            if employee.birthday and employee.birthday > limit:
                raise ValidationError(_("An employee must be at least 18 years old."))

    @api.model_create_multi
    def create(self, vals_list):
        employees = super().create(vals_list)
        for employee in employees.sudo().filtered(lambda e: not e.zen_employee_no):
            employee.zen_employee_no = self.env['ir.sequence'].sudo().next_by_code('zen.hr.employee.no')
        return employees

    # ------------------------------------------------------------------
    # Buttons
    # ------------------------------------------------------------------
    def action_zen_activate_now(self):
        self.ensure_one()
        if self.zen_status != 'pending':
            raise UserError(_("Only a pending employee can be activated."))
        today = fields.Date.context_today(self)
        self.sudo().write({'contract_date_start': today})
        self.message_post(body=_("Activated before the planned first working day. The contract now starts today."))
        return True

    def action_zen_terminate(self):
        self.ensure_one()
        return {
            'type': 'ir.actions.act_window', 'name': _("Terminate Employee"), 'res_model': 'hr.departure.wizard',
            'view_mode': 'form', 'target': 'new',
            'context': {'active_id': self.id, 'default_employee_ids': self.ids, 'employee_termination': True},
        }

    def action_zen_cancel_hire(self):
        """A pending employee who will not join after all."""
        self.ensure_one()
        if self.zen_status != 'pending':
            raise UserError(_("Only a pending employee's hire can be cancelled."))
        self.message_post(body=_("Hire cancelled before the first working day."))
        self.with_context(no_wizard=True).action_archive()
        return True

    zen_onboarding_ids = fields.One2many('zen.hr.onboarding', 'employee_id', string='Checklists', groups="hr.group_hr_user")
    zen_onboarding_count = fields.Integer(compute='_compute_zen_onboarding_count', groups="hr.group_hr_user")

    def _compute_zen_onboarding_count(self):
        for employee in self:
            employee.zen_onboarding_count = len(employee.zen_onboarding_ids)

    def action_zen_open_onboardings(self):
        self.ensure_one()
        action = self.env['ir.actions.act_window']._for_xml_id('zen_hr.action_zen_onboarding_all')
        action['domain'] = [('employee_id', '=', self.id)]
        return action

    def _zen_start_wizard(self, category, name):
        self.ensure_one()
        return {'type': 'ir.actions.act_window', 'name': name, 'res_model': 'zen.hr.onboarding.start.wizard',
                'view_mode': 'form', 'target': 'new', 'context': {'default_employee_id': self.id, 'default_category': category}}

    def action_zen_start_onboarding(self):
        return self._zen_start_wizard('onboarding', _("Start Onboarding"))

    def action_zen_start_offboarding(self):
        return self._zen_start_wizard('offboarding', _("Start Offboarding"))

    def action_zen_renew_contract(self):
        self.ensure_one()
        return {
            'type': 'ir.actions.act_window', 'name': _("Renew Contract"), 'res_model': 'zen.hr.contract.renew.wizard',
            'view_mode': 'form', 'target': 'new', 'context': {'default_employee_id': self.id},
        }

    def action_zen_open_adjustments(self):
        self.ensure_one()
        action = self.env['ir.actions.act_window']._for_xml_id('zen_hr.action_zen_salary_adjustment')
        action['domain'] = [('employee_id', '=', self.id)]
        action['context'] = {'default_employee_id': self.id}
        return action


class ZenHrEmployeeFamily(models.Model):
    _name = 'zen.hr.employee.family'
    _description = 'Employee Family Member'

    employee_id = fields.Many2one('hr.employee', required=True, ondelete='cascade', index=True)
    name = fields.Char(required=True)
    relation = fields.Selection([('spouse', 'Spouse'), ('child', 'Child'), ('parent', 'Parent'), ('sibling', 'Sibling'), ('other', 'Other')],
                                required=True, default='spouse')
    birthdate = fields.Date('Date of Birth')
    phone = fields.Char()
    emergency_contact = fields.Boolean('Emergency Contact')


class ZenHrEmployeeDocument(models.Model):
    _name = 'zen.hr.employee.document'
    _description = 'Employee Document'
    _order = 'expiry_date, id'

    employee_id = fields.Many2one('hr.employee', required=True, ondelete='cascade', index=True)
    name = fields.Char('Document', required=True)
    number = fields.Char()
    issue_date = fields.Date()
    expiry_date = fields.Date()
    attachment = fields.Binary('File', attachment=True)
    attachment_name = fields.Char()
    state = fields.Selection([('valid', 'Valid'), ('expiring', 'Expiring Soon'), ('expired', 'Expired')], compute='_compute_state')

    @api.depends('expiry_date')
    def _compute_state(self):
        today = fields.Date.context_today(self)
        for doc in self:
            if doc.expiry_date and doc.expiry_date < today:
                doc.state = 'expired'
            elif doc.expiry_date and (doc.expiry_date - today).days <= 60:
                doc.state = 'expiring'
            else:
                doc.state = 'valid'

    @api.constrains('issue_date', 'expiry_date')
    def _check_dates(self):
        for doc in self:
            if doc.issue_date and doc.expiry_date and doc.expiry_date < doc.issue_date:
                raise ValidationError(_("The expiry date can't be before the issue date."))


class ZenHrEmployeeAsset(models.Model):
    _name = 'zen.hr.employee.asset'
    _description = 'Asset Given to an Employee'

    employee_id = fields.Many2one('hr.employee', required=True, ondelete='cascade', index=True)
    name = fields.Char('Asset', required=True)
    serial = fields.Char('Serial Number')
    given_date = fields.Date('Given On', default=fields.Date.context_today)
    returned_date = fields.Date('Returned On')
    state = fields.Selection([('with', 'With Employee'), ('returned', 'Returned')], compute='_compute_state')

    @api.depends('returned_date')
    def _compute_state(self):
        for asset in self:
            asset.state = 'returned' if asset.returned_date else 'with'
