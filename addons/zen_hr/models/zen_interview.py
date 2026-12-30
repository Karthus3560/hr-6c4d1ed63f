from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class ZenHrInterview(models.Model):
    _name = 'zen.hr.interview'
    _description = 'Interview'
    _inherit = ['mail.thread']
    _order = 'date desc, id desc'

    name = fields.Char(compute='_compute_name', store=True)
    applicant_id = fields.Many2one('hr.applicant', required=True, ondelete='cascade', index=True)
    job_id = fields.Many2one(related='applicant_id.job_id', store=True)
    company_id = fields.Many2one(related='applicant_id.company_id', store=True)
    interviewer_id = fields.Many2one('res.users', 'Interviewer', required=True, tracking=True,
                                     default=lambda self: self.env.user, domain=[('share', '=', False)])
    date = fields.Datetime('Date and Time', required=True, tracking=True)
    mode = fields.Selection([('onsite', 'On site'), ('video', 'Video call'), ('phone', 'Phone')],
                            default='onsite', required=True)
    location = fields.Char('Location / Link', required=True)
    state = fields.Selection([('scheduled', 'Scheduled'), ('done', 'Completed'), ('cancelled', 'Cancelled')],
                             default='scheduled', required=True, tracking=True, copy=False)
    score = fields.Selection([('1', '1 - Poor'), ('2', '2 - Below expectations'), ('3', '3 - Meets expectations'),
                              ('4', '4 - Good'), ('5', '5 - Excellent')], tracking=True, copy=False)
    feedback = fields.Text(copy=False)

    @api.depends('applicant_id.partner_name', 'interviewer_id.name')
    def _compute_name(self):
        for iv in self:
            iv.name = _("%(applicant)s with %(interviewer)s",
                        applicant=iv.applicant_id.partner_name or '', interviewer=iv.interviewer_id.name or '')

    @api.model_create_multi
    def create(self, vals_list):
        interviews = super().create(vals_list)
        for iv in interviews:
            app = iv.applicant_id
            if not app.active or app.zen_stage_code not in ('shortlisted', 'interview_scheduled'):
                raise UserError(_("An interview can only be scheduled for a shortlisted applicant."))
            if app.zen_stage_code == 'shortlisted':
                app._zen_move_to('interview_scheduled')
            app.interviewer_ids |= iv.interviewer_id
        return interviews

    def action_done(self):
        for iv in self:
            if iv.state != 'scheduled':
                continue
            if not (iv.interviewer_id == self.env.user or self.env.user.has_group('hr_recruitment.group_hr_recruitment_user')):
                raise UserError(_("Only the interviewer or a recruitment officer can give the feedback."))
            if not iv.score:
                raise ValidationError(_("Give a score from 1 to 5 before completing the interview."))
            iv.state = 'done'
            app = iv.applicant_id.sudo()
            if app.zen_stage_code == 'interview_scheduled' and not app.zen_interview_ids.filtered(lambda i: i.state == 'scheduled'):
                app._zen_move_to('interview_completed')
        return True

    def action_cancel(self):
        self.filtered(lambda i: i.state == 'scheduled').state = 'cancelled'
        return True
