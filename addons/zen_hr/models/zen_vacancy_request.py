from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError


class ZenHrVacancyRequest(models.Model):
    _name = 'zen.hr.vacancy.request'
    _description = 'Vacancy Request'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _order = 'id desc'

    name = fields.Char('Reference', default=lambda self: _('New'), readonly=True, copy=False)
    employee_id = fields.Many2one('hr.employee', 'Requested By', required=True,
                                  default=lambda self: self.env.user.employee_id, tracking=True)
    manager_user_id = fields.Many2one('res.users', 'Direct Manager', compute='_compute_manager_user_id', store=True)
    company_id = fields.Many2one('res.company', 'Company', required=True, default=lambda self: self.env.company)
    currency_id = fields.Many2one(related='company_id.currency_id')
    job_title = fields.Char('Job Title', required=True, tracking=True)
    department_id = fields.Many2one('hr.department', required=True, tracking=True,
                                    default=lambda self: self.env.user.employee_id.department_id)
    no_of_positions = fields.Integer('Number of Positions', default=1, required=True, tracking=True)
    reason = fields.Selection([('new', 'New position'), ('replacement', 'Replacement'), ('expansion', 'Team expansion'),
                               ('temporary', 'Temporary cover')], required=True, default='new', tracking=True)
    justification = fields.Text(required=True)
    salary_min = fields.Monetary('Salary Range From')
    salary_max = fields.Monetary('Salary Range To')
    hiring_manager_id = fields.Many2one('res.users', 'Hiring Manager', default=lambda self: self.env.user,
                                        domain=[('share', '=', False)])
    state = fields.Selection([('draft', 'Draft'), ('manager', 'Direct Manager'), ('hr', 'HR Approval'),
                              ('approved', 'Approved'), ('rejected', 'Rejected')],
                             default='draft', required=True, tracking=True, copy=False)
    reject_reason = fields.Text('Rejection Reason', readonly=True, copy=False)
    job_id = fields.Many2one('hr.job', 'Job Position', readonly=True, copy=False)
    can_approve = fields.Boolean(compute='_compute_can_approve')

    @api.depends('employee_id.parent_id.user_id')
    def _compute_manager_user_id(self):
        for req in self:
            req.manager_user_id = req.employee_id.parent_id.user_id

    @api.depends_context('uid')
    @api.depends('state', 'manager_user_id')
    def _compute_can_approve(self):
        is_admin = self.env.user.has_group('hr_recruitment.group_hr_recruitment_manager')
        for req in self:
            req.can_approve = (req.state == 'manager' and (req.manager_user_id == self.env.user or is_admin)) or (req.state == 'hr' and is_admin)

    @api.constrains('no_of_positions', 'salary_min', 'salary_max')
    def _check_values(self):
        for req in self:
            if req.no_of_positions < 1:
                raise ValidationError(_("The number of positions must be at least 1."))
            if req.salary_min < 0 or req.salary_max < 0:
                raise ValidationError(_("The salary range can't be negative."))
            if req.salary_max and req.salary_min > req.salary_max:
                raise ValidationError(_("Salary range: 'From' must not be above 'To'."))

    @api.model_create_multi
    def create(self, vals_list):
        for vals in vals_list:
            if vals.get('name', _('New')) == _('New'):
                vals['name'] = self.env['ir.sequence'].next_by_code('zen.hr.vacancy.request') or _('New')
        return super().create(vals_list)

    def _notify_approvers(self):
        for req in self:
            if req.state == 'manager':
                users = req.manager_user_id
            else:
                users = self.env.ref('hr_recruitment.group_hr_recruitment_manager').sudo().all_user_ids \
                    if 'all_user_ids' in self.env['res.groups']._fields else self.env.ref('hr_recruitment.group_hr_recruitment_manager').sudo().user_ids
            for user in users:
                req.activity_schedule('mail.mail_activity_data_todo', user_id=user.id,
                                      summary=_("Vacancy request to approve: %s", req.job_title))

    def action_submit(self):
        for req in self:
            if req.state != 'draft':
                continue
            # The chain is Direct Manager, then HR. A requester with no manager goes straight to HR.
            has_manager = req.manager_user_id and req.manager_user_id != req.employee_id.user_id
            req.sudo().state = 'manager' if has_manager else 'hr'
            req.sudo()._notify_approvers()
        return True

    def action_approve(self):
        for req in self:
            if not req.can_approve:
                raise UserError(_("This request is not waiting for your approval."))
            req = req.sudo()
            req.activity_ids.action_done()
            if req.state == 'manager':
                req.state = 'hr'
                req.message_post(body=_("Approved by the direct manager. Now with HR."))
                req._notify_approvers()
            else:
                req._open_job()
                req.state = 'approved'
        return True

    def _open_job(self):
        """Approval opens the position. A request for a position that is already open adds to it instead."""
        self.ensure_one()
        Job = self.env['hr.job']
        job = Job.search([('name', '=ilike', self.job_title), ('department_id', '=', self.department_id.id),
                          ('company_id', '=', self.company_id.id), ('zen_status', '!=', 'closed')], limit=1)
        if job:
            job.write({'no_of_recruitment': job.no_of_recruitment + self.no_of_positions, 'zen_status': 'open'})
            self.message_post(body=_("Approved. %(count)s position(s) added to the open job position %(job)s.",
                                     count=self.no_of_positions, job=job.name))
        else:
            job = Job.create({
                'name': self.job_title, 'department_id': self.department_id.id, 'company_id': self.company_id.id,
                'no_of_recruitment': self.no_of_positions, 'zen_salary_min': self.salary_min, 'zen_salary_max': self.salary_max,
                'user_id': self.env.user.id, 'zen_status': 'open',
                'interviewer_ids': [(6, 0, self.hiring_manager_id.ids)],
            })
            self.message_post(body=_("Approved. Job position %s was opened.", job.name))
        self.job_id = job

    def action_reject(self):
        self.ensure_one()
        if not self.can_approve:
            raise UserError(_("This request is not waiting for your approval."))
        return {'type': 'ir.actions.act_window', 'name': _("Reject Vacancy Request"), 'res_model': 'zen.hr.reject.wizard',
                'view_mode': 'form', 'target': 'new', 'context': {'default_request_id': self.id}}

    def action_draft(self):
        self.filtered(lambda r: r.state == 'rejected').write({'state': 'draft', 'reject_reason': False})
        return True
