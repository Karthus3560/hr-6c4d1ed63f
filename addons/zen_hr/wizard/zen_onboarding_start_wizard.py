from odoo import _, api, fields, models
from odoo.exceptions import UserError


class ZenHrOnboardingStartWizard(models.TransientModel):
    _name = 'zen.hr.onboarding.start.wizard'
    _description = 'Start a checklist'

    employee_id = fields.Many2one('hr.employee', required=True)
    category = fields.Selection([('onboarding', 'Onboarding'), ('offboarding', 'Offboarding')], required=True, default='onboarding')
    template_id = fields.Many2one('zen.hr.onboarding.template', required=True, domain="[('category', '=', category)]")
    date = fields.Date('First / Last Working Day', required=True)

    @api.model
    def default_get(self, fields_list):
        res = super().default_get(fields_list)
        emp = self.env['hr.employee'].browse(res.get('employee_id')).sudo()
        category = res.get('category') or 'onboarding'
        if emp:
            today = fields.Date.context_today(self)
            res['date'] = (emp.contract_date_start if category == 'onboarding' else emp.contract_date_end) or today
        res['template_id'] = self.env['zen.hr.onboarding.template'].search([('category', '=', category)], limit=1).id
        return res

    def action_start(self):
        self.ensure_one()
        if not self.env.user.has_group('hr.group_hr_user'):
            raise UserError(_("Only HR can start a checklist."))
        rec = self.env['zen.hr.onboarding']._start(self.employee_id, self.template_id, self.date)
        return {'type': 'ir.actions.act_window', 'res_model': 'zen.hr.onboarding', 'res_id': rec.id, 'view_mode': 'form'}
