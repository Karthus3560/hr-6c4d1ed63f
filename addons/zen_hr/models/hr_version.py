from odoo import _, api, fields, models
from odoo.exceptions import ValidationError


class HrVersion(models.Model):
    _inherit = 'hr.version'

    # Odoo's "wage" is the basic salary. The two allowances of the offer are kept next to it.
    zen_housing = fields.Monetary('Housing Allowance', tracking=True, groups="hr.group_hr_manager")
    zen_transport = fields.Monetary('Transportation Allowance', tracking=True, groups="hr.group_hr_manager")
    zen_total = fields.Monetary('Total Monthly Salary', compute='_compute_zen_total', groups="hr.group_hr_manager")

    @api.depends('wage', 'zen_housing', 'zen_transport')
    def _compute_zen_total(self):
        for version in self:
            version.zen_total = version.wage + version.zen_housing + version.zen_transport

    @api.constrains('wage', 'zen_housing', 'zen_transport')
    def _check_zen_amounts(self):
        for version in self:
            if version.wage < 0:
                raise ValidationError(_("The basic salary can't be negative."))
            if version.zen_housing < 0 or version.zen_transport < 0:
                raise ValidationError(_("Allowances must be 0 or more."))
