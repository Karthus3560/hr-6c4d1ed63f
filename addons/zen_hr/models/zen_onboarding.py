from dateutil.relativedelta import relativedelta

from odoo import _, api, fields, models
from odoo.exceptions import UserError, ValidationError

CATEGORIES = [('onboarding', 'Onboarding'), ('offboarding', 'Offboarding')]
TASK_TYPES = [
    ('profile', 'Complete profile'),
    ('upload', 'Upload a document'),
    ('download', 'Read a document'),
    ('asset', 'Assets (give / return)'),
    ('bank', 'Add bank account'),
    ('family', 'Add family member'),
    ('custom', 'Custom task'),
]
# An offboarding checklist only uses these three task types.
OFFBOARDING_TYPES = ('custom', 'upload', 'asset')
ASSIGNEES = [('employee', 'The employee'), ('hr', 'HR'), ('manager', 'Direct manager')]
# What someone who is not HR may fill in on a task.
TASK_INPUT_FIELDS = {'in_birthday', 'in_phone', 'in_emergency_contact', 'in_emergency_phone', 'in_name', 'in_relation',
                     'in_acc_number', 'in_file', 'in_file_name', 'in_serial', 'note'}


class ZenHrOnboardingTemplate(models.Model):
    _name = 'zen.hr.onboarding.template'
    _description = 'Onboarding / Offboarding Template'
    _order = 'category, sequence, id'

    name = fields.Char(required=True)
    sequence = fields.Integer(default=10)
    active = fields.Boolean(default=True)
    category = fields.Selection(CATEGORIES, required=True, default='onboarding')
    is_default = fields.Boolean('Use at Hire', help="Started automatically when an applicant is hired.")
    timing = fields.Selection([('on_date', 'On the first / last working day'), ('before', 'Days before that day')],
                              string='Send', required=True, default='before')
    days_before = fields.Integer(default=3)
    arrival_time = fields.Char('Arrival Time', help="e.g. 09:00")
    place = fields.Char('Where to Go')
    contact_employee_id = fields.Many2one('hr.employee', 'Contact Person')
    welcome_message = fields.Text()
    task_ids = fields.One2many('zen.hr.onboarding.template.task', 'template_id', string='Tasks', copy=True)

    @api.constrains('days_before', 'task_ids', 'category')
    def _check_template(self):
        for tpl in self:
            if tpl.days_before < 0:
                raise ValidationError(_("Days before can't be negative."))
            if not tpl.task_ids:
                raise ValidationError(_("A template needs at least one task."))
            if tpl.category == 'offboarding' and tpl.task_ids.filtered(lambda t: t.type not in OFFBOARDING_TYPES):
                raise ValidationError(_("An offboarding template only takes custom, upload and asset tasks."))


class ZenHrOnboardingTemplateTask(models.Model):
    _name = 'zen.hr.onboarding.template.task'
    _description = 'Template Task'
    _order = 'sequence, id'

    template_id = fields.Many2one('zen.hr.onboarding.template', required=True, ondelete='cascade')
    sequence = fields.Integer(default=10)
    name = fields.Char('Task', required=True)
    type = fields.Selection(TASK_TYPES, required=True, default='custom')
    assignee = fields.Selection(ASSIGNEES, 'Done By', required=True, default='employee')
    days_allowed = fields.Integer('Days Allowed', default=3, help="Days after the checklist is sent.")
    description = fields.Text('Instructions')
    file = fields.Binary('Document to Read', attachment=True)
    file_name = fields.Char()

    @api.constrains('days_allowed')
    def _check_days(self):
        if self.filtered(lambda t: t.days_allowed < 0):
            raise ValidationError(_("Days allowed can't be negative."))


class ZenHrOnboarding(models.Model):
    _name = 'zen.hr.onboarding'
    _description = 'Onboarding / Offboarding Checklist'
    _inherit = ['mail.thread']
    _order = 'date desc, id desc'

    name = fields.Char(compute='_compute_name', store=True)
    employee_id = fields.Many2one('hr.employee', required=True, ondelete='cascade', index=True, tracking=True)
    template_id = fields.Many2one('zen.hr.onboarding.template', required=True)
    category = fields.Selection(CATEGORIES, required=True, default='onboarding')
    date = fields.Date('First / Last Working Day', required=True, tracking=True)
    send_date = fields.Date('Sent On', readonly=True)
    arrival_time = fields.Char()
    place = fields.Char('Where to Go')
    contact_employee_id = fields.Many2one('hr.employee', 'Contact Person')
    welcome_message = fields.Text()
    state = fields.Selection([('scheduled', 'Scheduled'), ('in_progress', 'In Progress'), ('done', 'Completed'), ('cancelled', 'Cancelled')],
                             default='scheduled', required=True, tracking=True, copy=False)
    task_ids = fields.One2many('zen.hr.onboarding.task', 'onboarding_id', string='Tasks')
    progress = fields.Integer(compute='_compute_progress', store=True)
    countdown = fields.Char(compute='_compute_countdown')

    @api.depends('employee_id.name', 'category')
    def _compute_name(self):
        labels = dict(CATEGORIES)
        for rec in self:
            rec.name = "%s: %s" % (labels.get(rec.category, ''), rec.employee_id.name or '')

    @api.depends('task_ids.state')
    def _compute_progress(self):
        for rec in self:
            total = len(rec.task_ids)
            rec.progress = round(100 * len(rec.task_ids.filtered(lambda t: t.state == 'done')) / total) if total else 0

    @api.depends('date', 'category')
    def _compute_countdown(self):
        today = fields.Date.context_today(self)
        for rec in self:
            days = (rec.date - today).days if rec.date else 0
            what = _("first working day") if rec.category == 'onboarding' else _("last working day")
            if days > 0:
                rec.countdown = _("%(days)s day(s) to the %(what)s", days=days, what=what)
            elif days == 0:
                rec.countdown = _("Today is the %s", what)
            else:
                rec.countdown = _("The %(what)s was %(days)s day(s) ago", what=what, days=-days)

    @api.model
    def _start(self, employee, template, date):
        """Create the checklist of an employee from a template."""
        if self.search_count([('employee_id', '=', employee.id), ('category', '=', template.category),
                              ('state', 'in', ('scheduled', 'in_progress'))]):
            raise UserError(_("%s already has an open checklist of this kind.", employee.name))
        send_date = date - relativedelta(days=template.days_before) if template.timing == 'before' else date
        rec = self.create({
            'employee_id': employee.id, 'template_id': template.id, 'category': template.category, 'date': date,
            'send_date': send_date, 'arrival_time': template.arrival_time, 'place': template.place,
            'contact_employee_id': template.contact_employee_id.id, 'welcome_message': template.welcome_message,
            'task_ids': [(0, 0, {
                'sequence': t.sequence, 'name': t.name, 'type': t.type, 'assignee': t.assignee, 'days_allowed': t.days_allowed,
                'description': t.description, 'file': t.file, 'file_name': t.file_name,
            }) for t in template.task_ids],
        })
        rec._send_if_due()
        return rec

    def _send_if_due(self):
        today = fields.Date.context_today(self)
        for rec in self.filtered(lambda r: r.state == 'scheduled' and r.send_date <= today):
            rec.state = 'in_progress'
            for task in rec.task_ids:
                task.deadline = today + relativedelta(days=task.days_allowed)
            partner = rec.employee_id.sudo().user_id.partner_id
            rec.message_post(
                body=_("The checklist was sent: %s task(s) to complete.", len(rec.task_ids)),
                partner_ids=partner.ids, subtype_xmlid='mail.mt_comment' if partner else 'mail.mt_note')

    @api.model
    def _cron_send_due(self):
        self.search([('state', '=', 'scheduled'), ('send_date', '<=', fields.Date.context_today(self))])._send_if_due()

    def action_send_now(self):
        for rec in self.filtered(lambda r: r.state == 'scheduled'):
            rec.send_date = fields.Date.context_today(self)
        self._send_if_due()
        return True

    def action_cancel(self):
        self.filtered(lambda r: r.state in ('scheduled', 'in_progress')).state = 'cancelled'
        return True


class ZenHrOnboardingTask(models.Model):
    _name = 'zen.hr.onboarding.task'
    _description = 'Checklist Task'
    _order = 'sequence, id'

    onboarding_id = fields.Many2one('zen.hr.onboarding', required=True, ondelete='cascade', index=True)
    employee_id = fields.Many2one(related='onboarding_id.employee_id', store=True)
    category = fields.Selection(related='onboarding_id.category')
    onboarding_state = fields.Selection(related='onboarding_id.state')
    sequence = fields.Integer(default=10)
    name = fields.Char('Task', required=True)
    type = fields.Selection(TASK_TYPES, required=True, default='custom')
    assignee = fields.Selection(ASSIGNEES, 'Done By', required=True, default='employee')
    days_allowed = fields.Integer()
    deadline = fields.Date()
    description = fields.Text('Instructions')
    file = fields.Binary('Document to Read', attachment=True)
    file_name = fields.Char()
    state = fields.Selection([('todo', 'To Do'), ('done', 'Done')], default='todo', required=True, copy=False)
    done_date = fields.Datetime(readonly=True)
    done_by = fields.Many2one('res.users', readonly=True)
    is_late = fields.Boolean(compute='_compute_is_late')
    can_do = fields.Boolean(compute='_compute_can_do')
    note = fields.Text()
    # What the task collects. It is written to the employee file when the task is completed.
    in_birthday = fields.Date('Date of Birth')
    in_phone = fields.Char('Private Phone')
    in_emergency_contact = fields.Char('Emergency Contact')
    in_emergency_phone = fields.Char('Emergency Phone')
    in_name = fields.Char('Name')
    in_relation = fields.Selection([('spouse', 'Spouse'), ('child', 'Child'), ('parent', 'Parent'), ('sibling', 'Sibling'), ('other', 'Other')], 'Relation')
    in_acc_number = fields.Char('Bank Account Number / IBAN')
    in_file = fields.Binary('File', attachment=True)
    in_file_name = fields.Char()
    in_serial = fields.Char('Serial Number')

    @api.depends('deadline', 'state')
    def _compute_is_late(self):
        today = fields.Date.context_today(self)
        for task in self:
            task.is_late = bool(task.state == 'todo' and task.deadline and task.deadline < today)

    def _is_hr(self):
        return self.env.user.has_group('hr.group_hr_user')

    @api.depends_context('uid')
    @api.depends('state', 'assignee', 'onboarding_id.state')
    def _compute_can_do(self):
        hr, user = self._is_hr(), self.env.user
        for task in self:
            emp = task.employee_id.sudo()
            mine = (task.assignee == 'employee' and emp.user_id == user) or (task.assignee == 'manager' and emp.parent_id.user_id == user)
            task.can_do = task.state == 'todo' and task.onboarding_id.state == 'in_progress' and (hr or mine)

    def write(self, vals):
        if not self.env.su and not self._is_hr() and set(vals) - TASK_INPUT_FIELDS:
            raise UserError(_("You can only fill in the answer of a task."))
        return super().write(vals)

    def _apply(self):
        """Check what the task needs and write it to the employee file."""
        self.ensure_one()
        emp = self.employee_id.sudo()
        if self.type == 'profile':
            if not self.in_birthday or not self.in_phone:
                raise ValidationError(_("Fill in the date of birth and the private phone."))
            emp.write({'birthday': self.in_birthday, 'private_phone': self.in_phone,
                       'emergency_contact': self.in_emergency_contact or emp.emergency_contact,
                       'emergency_phone': self.in_emergency_phone or emp.emergency_phone})
        elif self.type == 'upload':
            if not self.in_file:
                raise ValidationError(_("Attach the file first."))
            self.env['zen.hr.employee.document'].sudo().create({
                'employee_id': emp.id, 'name': self.name, 'attachment': self.in_file, 'attachment_name': self.in_file_name})
        elif self.type == 'bank':
            if not self.in_acc_number:
                raise ValidationError(_("Fill in the bank account number."))
            if not emp.work_contact_id:
                raise UserError(_("The employee has no contact to attach a bank account to. Ask HR."))
            Bank = self.env['res.partner.bank'].sudo()
            account = Bank.search([('acc_number', '=', self.in_acc_number), ('partner_id', '=', emp.work_contact_id.id)], limit=1) \
                or Bank.create({'acc_number': self.in_acc_number, 'partner_id': emp.work_contact_id.id})
            emp.write({'bank_account_ids': [(4, account.id)]})
        elif self.type == 'family':
            if not self.in_name or not self.in_relation:
                raise ValidationError(_("Fill in the name and the relation of the family member."))
            self.env['zen.hr.employee.family'].sudo().create({'employee_id': emp.id, 'name': self.in_name, 'relation': self.in_relation})
        elif self.type == 'asset':
            if self.category == 'offboarding':
                emp.zen_asset_ids.filtered(lambda a: not a.returned_date).write({'returned_date': fields.Date.context_today(self)})
            else:
                if not self.in_name:
                    raise ValidationError(_("Fill in the asset that was given."))
                self.env['zen.hr.employee.asset'].sudo().create({'employee_id': emp.id, 'name': self.in_name, 'serial': self.in_serial})

    def action_done(self):
        for task in self:
            if not task.can_do:
                raise UserError(_("This task is not yours to complete, or the checklist is not open."))
            task._apply()
            task.sudo().write({'state': 'done', 'done_date': fields.Datetime.now(), 'done_by': self.env.user.id})
            onboarding = task.onboarding_id.sudo()
            # HR (whoever started the checklist) is told as each task is completed.
            onboarding.message_post(
                body=_("Task completed by %(user)s: %(task)s (%(progress)s%%)", user=self.env.user.name, task=task.name, progress=onboarding.progress),
                partner_ids=onboarding.create_uid.partner_id.ids, subtype_xmlid='mail.mt_comment')
            if not onboarding.task_ids.filtered(lambda t: t.state == 'todo'):
                onboarding.state = 'done'
        return True

    def action_reopen(self):
        if not self._is_hr():
            raise UserError(_("Only HR can reopen a task."))
        for task in self.filtered(lambda t: t.state == 'done'):
            task.write({'state': 'todo', 'done_date': False, 'done_by': False})
            if task.onboarding_id.state == 'done':
                task.onboarding_id.state = 'in_progress'
        return True
