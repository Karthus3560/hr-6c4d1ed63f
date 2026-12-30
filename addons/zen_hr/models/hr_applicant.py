from odoo import _, api, fields, models
from odoo.exceptions import UserError

from .hr_recruitment_stage import ZEN_ORDER


class HrApplicant(models.Model):
    _inherit = 'hr.applicant'

    zen_stage_code = fields.Selection(related='stage_id.zen_code', string='Workflow Step')
    zen_interview_ids = fields.One2many('zen.hr.interview', 'applicant_id', string='Interviews')
    zen_interview_count = fields.Integer(compute='_compute_zen_interviews')
    zen_avg_score = fields.Float('Average Score', compute='_compute_zen_interviews', digits=(2, 1))
    zen_offer_ids = fields.One2many('zen.hr.offer', 'applicant_id', string='Offers',
                                    groups='hr_recruitment.group_hr_recruitment_user')
    zen_offer_state = fields.Selection(
        [('none', 'No offer'), ('pending', 'Pending'), ('accepted', 'Accepted'), ('declined', 'Declined'), ('withdrawn', 'Withdrawn')],
        string='Offer', compute='_compute_zen_offer_state')
    zen_internal_employee_id = fields.Many2one('hr.employee', 'Internal Applicant', readonly=True, copy=False,
                                               help="Set when an employee applied from the internal job board.")

    @api.depends('zen_interview_ids.state', 'zen_interview_ids.score')
    def _compute_zen_interviews(self):
        for app in self:
            interviews = app.zen_interview_ids.filtered(lambda i: i.state != 'cancelled')
            scores = [int(i.score) for i in interviews if i.state == 'done' and i.score]
            app.zen_interview_count = len(interviews)
            app.zen_avg_score = sum(scores) / len(scores) if scores else 0.0

    def _compute_zen_offer_state(self):
        for app in self:
            offers = app.sudo().zen_offer_ids.sorted('id')
            app.zen_offer_state = offers[-1].state if offers else 'none'

    # ------------------------------------------------------------------
    # Stage rules
    # ------------------------------------------------------------------
    def _zen_stage(self, code):
        stage = self.env['hr.recruitment.stage'].search([('zen_code', '=', code)], limit=1)
        if not stage:
            raise UserError(_("No recruitment stage is set for the workflow step '%s'.", code))
        return stage

    def _zen_move_to(self, code):
        self.write({'stage_id': self._zen_stage(code).id})

    def _zen_check_stage_move(self, new_stage):
        """One stage at a time, and each step has its own condition."""
        self.ensure_one()
        old, new = self.stage_id.zen_code, new_stage.zen_code
        if not old or not new or old == new:
            return
        step = ZEN_ORDER.index(new) - ZEN_ORDER.index(old)
        if abs(step) > 1:
            raise UserError(_("Move one stage at a time: %(name)s is at '%(old)s'.",
                              name=self.partner_name, old=self.stage_id.name))
        interviews = self.zen_interview_ids
        offers = self.sudo().zen_offer_ids
        if step > 0:
            if not self.job_id:
                raise UserError(_("Set the job position before moving the application forward."))
            if new == 'interview_scheduled' and not interviews.filtered(lambda i: i.state == 'scheduled'):
                raise UserError(_("Schedule an interview first (button 'Schedule Interview')."))
            if new == 'interview_completed':
                if interviews.filtered(lambda i: i.state == 'scheduled'):
                    raise UserError(_("Every scheduled interview needs its feedback and score first."))
                if not interviews.filtered(lambda i: i.state == 'done'):
                    raise UserError(_("There is no completed interview yet."))
            if new == 'selected' and not interviews.filtered(lambda i: i.state == 'done' and i.score):
                raise UserError(_("An applicant can only be selected after a scored interview."))
            if new == 'hired' and not offers.filtered(lambda o: o.state == 'accepted'):
                raise UserError(_("An applicant can only be hired after accepting an offer."))
        else:
            if old == 'hired' and self.employee_id:
                raise UserError(_("The employee was already created from this application."))
            if old == 'selected' and offers.filtered(lambda o: o.state in ('pending', 'accepted')):
                raise UserError(_("Withdraw the open offer before moving the applicant back."))

    def write(self, vals):
        moving_back = self.env['hr.applicant']
        if vals.get('stage_id') and not self.env.context.get('zen_skip_stage_check'):
            new_stage = self.env['hr.recruitment.stage'].browse(vals['stage_id'])
            for app in self:
                app._zen_check_stage_move(new_stage)
                if app.zen_stage_code == 'interview_scheduled' and new_stage.zen_code == 'shortlisted':
                    moving_back |= app
        res = super().write(vals)
        if moving_back:
            moving_back.zen_interview_ids.filtered(lambda i: i.state == 'scheduled').action_cancel()
        return res

    @api.model_create_multi
    def create(self, vals_list):
        applicants = super().create(vals_list)
        for app in applicants:
            if app.job_id and app.job_id.sudo().zen_status != 'open':
                raise UserError(_("The position '%s' is not open, so it can't take new applications.", app.job_id.name))
        return applicants

    def reset_applicant(self):
        # Restoring a refused applicant puts it back at the first stage, whatever stage it was refused at.
        return super(HrApplicant, self.with_context(zen_skip_stage_check=True)).reset_applicant()

    def _zen_close_open_items(self):
        """A refused applicant keeps no open interview or offer."""
        self.zen_interview_ids.filtered(lambda i: i.state == 'scheduled').action_cancel()
        self.sudo().zen_offer_ids.filtered(lambda o: o.state == 'pending').action_withdraw()

    # ------------------------------------------------------------------
    # Buttons
    # ------------------------------------------------------------------
    def action_zen_next(self):
        for app in self:
            code = app.zen_stage_code
            if code and code != 'hired':
                app._zen_move_to(ZEN_ORDER[ZEN_ORDER.index(code) + 1])
        return True

    def _zen_dialog(self, name, model):
        self.ensure_one()
        return {
            'type': 'ir.actions.act_window', 'name': name, 'res_model': model,
            'view_mode': 'form', 'target': 'new',
            'context': {'default_applicant_id': self.id},
        }

    def action_zen_schedule_interview(self):
        return self._zen_dialog(_("Schedule Interview"), 'zen.hr.interview')

    def action_zen_make_offer(self):
        return self._zen_dialog(_("Make Offer"), 'zen.hr.offer')

    def action_zen_hire(self):
        self.ensure_one()
        self._zen_move_to('hired')
        return self.create_employee_from_applicant()

    def create_employee_from_applicant(self):
        self.ensure_one()
        offer = self.sudo().zen_offer_ids.filtered(lambda o: o.state == 'accepted')[:1]
        if self.zen_stage_code and not offer:
            raise UserError(_("An employee can only be created after the applicant accepted an offer."))
        action = super().create_employee_from_applicant()
        employee = self.employee_id.sudo()
        if employee and offer:
            vals = {}
            if 'contract_date_start' in employee._fields:
                vals['contract_date_start'] = offer.start_date
            if 'wage' in employee._fields:
                vals.update({'wage': offer.basic, 'zen_housing': offer.housing, 'zen_transport': offer.transport})
            if vals:
                employee.write(vals)
            employee.message_post(body=_(
                "Created from the accepted offer %(ref)s: basic %(basic)s + housing %(housing)s + transportation %(transport)s "
                "= %(total)s per month, starting %(start)s.",
                ref=offer.name, basic=offer.basic, housing=offer.housing, transport=offer.transport,
                total=offer.total, start=offer.start_date))
            template = self.env['zen.hr.onboarding.template'].sudo().search(
                [('category', '=', 'onboarding'), ('is_default', '=', True)], limit=1)
            if template:
                self.env['zen.hr.onboarding'].sudo()._start(employee, template, offer.start_date)
        return action
