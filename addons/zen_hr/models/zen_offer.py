from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class ZenHrOffer(models.Model):
    _name = 'zen.hr.offer'
    _description = 'Job Offer'
    _inherit = ['mail.thread']
    _order = 'id desc'

    name = fields.Char('Reference', default=lambda self: _('New'), readonly=True, copy=False)
    applicant_id = fields.Many2one('hr.applicant', required=True, ondelete='cascade', index=True)
    job_id = fields.Many2one(related='applicant_id.job_id', store=True)
    company_id = fields.Many2one(related='applicant_id.company_id', store=True)
    currency_id = fields.Many2one('res.currency', compute='_compute_currency_id')
    basic = fields.Monetary('Basic Salary', required=True, tracking=True)
    housing = fields.Monetary('Housing Allowance', tracking=True)
    transport = fields.Monetary('Transportation Allowance', tracking=True)
    total = fields.Monetary('Total Monthly Salary', compute='_compute_total', store=True)
    start_date = fields.Date('Start Date', required=True, tracking=True)
    state = fields.Selection([('pending', 'Pending'), ('accepted', 'Accepted'), ('declined', 'Declined'), ('withdrawn', 'Withdrawn')],
                             default='pending', required=True, tracking=True, copy=False)
    notes = fields.Text()
    range_warning = fields.Char(compute='_compute_range_warning')

    @api.depends('company_id')
    def _compute_currency_id(self):
        for offer in self:
            offer.currency_id = (offer.company_id or self.env.company).currency_id

    @api.depends('basic', 'housing', 'transport')
    def _compute_total(self):
        for offer in self:
            offer.total = offer.basic + offer.housing + offer.transport

    @api.depends('total', 'job_id.zen_salary_min', 'job_id.zen_salary_max')
    def _compute_range_warning(self):
        for offer in self:
            job = offer.job_id
            low, high = job.zen_salary_min, job.zen_salary_max
            if offer.total and ((low and offer.total < low) or (high and offer.total > high)):
                offer.range_warning = _("The total is outside the salary range of the position (%(low)s to %(high)s). "
                                        "This is a warning only: the offer can still be saved.", low=low, high=high)
            else:
                offer.range_warning = False

    @api.constrains('basic', 'housing', 'transport')
    def _check_amounts(self):
        for offer in self:
            if offer.basic <= 0:
                raise ValidationError(_("The basic salary must be more than 0."))
            if offer.housing < 0 or offer.transport < 0:
                raise ValidationError(_("Allowances must be 0 or more."))

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if vals.get('name', _('New')) == _('New'):
                vals['name'] = self.env['ir.sequence'].next_by_code('zen.hr.offer') or _('New')
        offers = super().create(vals_list)
        for offer in offers:
            app = offer.applicant_id
            if not app.active or app.zen_stage_code != 'selected':
                raise UserError(_("An offer can only be made to a selected applicant."))
            if app.zen_offer_ids.filtered(lambda o: o.state in ('pending', 'accepted')) - offer:
                raise UserError(_("This applicant already has an open offer. Withdraw it first."))
        return offers

    def _set_state(self, state, allowed=('pending',)):
        for offer in self:
            if offer.state not in allowed:
                raise UserError(_("This offer is already %s.", offer.state))
            offer.state = state
        return True

    def action_accept(self):
        return self._set_state('accepted')

    def action_decline(self):
        return self._set_state('declined')

    def action_withdraw(self):
        for offer in self:
            if offer.applicant_id.employee_id:
                raise UserError(_("The applicant was already hired with this offer."))
        return self._set_state('withdrawn', allowed=('pending', 'accepted'))
