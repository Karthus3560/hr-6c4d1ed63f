from odoo import _, api, fields, models
from odoo.exceptions import ValidationError


class HrJob(models.Model):
    _inherit = 'hr.job'

    zen_status = fields.Selection(
        [('open', 'Open'), ('on_hold', 'On Hold'), ('closed', 'Closed')],
        string='Hiring Status', default='open', required=True, tracking=True,
        help="Only open positions accept new applications.")
    zen_currency_id = fields.Many2one('res.currency', compute='_compute_zen_currency_id')
    zen_salary_min = fields.Monetary('Salary Range From', currency_field='zen_currency_id', tracking=True)
    zen_salary_max = fields.Monetary('Salary Range To', currency_field='zen_currency_id', tracking=True)
    zen_internal_board = fields.Boolean(
        'Internal Job Board', tracking=True,
        help="Show this position to employees on the internal job board so they can apply.")
    zen_vacancy_request_ids = fields.One2many('zen.hr.vacancy.request', 'job_id', string='Vacancy Requests')

    @api.depends('company_id')
    def _compute_zen_currency_id(self):
        for job in self:
            job.zen_currency_id = (job.company_id or self.env.company).currency_id

    @api.constrains('zen_salary_min', 'zen_salary_max')
    def _check_zen_salary_range(self):
        for job in self:
            if job.zen_salary_min < 0 or job.zen_salary_max < 0:
                raise ValidationError(_("The salary range can't be negative."))
            if job.zen_salary_max and job.zen_salary_min > job.zen_salary_max:
                raise ValidationError(_("Salary range: 'From' must not be above 'To'."))

    def action_zen_apply_internal(self):
        """An employee applies to an open position from the internal job board."""
        self.ensure_one()
        employee = self.env.user.employee_id
        if not employee:
            raise ValidationError(_("Your user is not linked to an employee, so you can't apply."))
        job = self.sudo()
        if job.zen_status != 'open' or not job.zen_internal_board:
            raise ValidationError(_("This position is not open on the internal job board."))
        Applicant = self.env['hr.applicant'].sudo()
        if Applicant.with_context(active_test=False).search_count([('job_id', '=', job.id), ('zen_internal_employee_id', '=', employee.id)]):
            raise ValidationError(_("You have already applied to this position."))
        Applicant.create({
            'partner_name': employee.name,
            'email_from': employee.work_email or self.env.user.email,
            'partner_phone': employee.work_phone,
            'job_id': job.id,
            'zen_internal_employee_id': employee.id,
        })
        return {
            'type': 'ir.actions.client', 'tag': 'display_notification',
            'params': {'type': 'success', 'title': _("Application sent"),
                       'message': _("You applied to %s. HR will contact you.", job.name), 'sticky': False},
        }
