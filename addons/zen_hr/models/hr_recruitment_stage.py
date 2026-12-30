from odoo import fields, models

ZEN_STAGES = [
    ('applied', 'Applied'),
    ('shortlisted', 'Shortlisted'),
    ('interview_scheduled', 'Interview Scheduled'),
    ('interview_completed', 'Interview Completed'),
    ('selected', 'Selected'),
    ('hired', 'Hired'),
]
ZEN_ORDER = [code for code, _label in ZEN_STAGES]


class HrRecruitmentStage(models.Model):
    _inherit = 'hr.recruitment.stage'

    zen_code = fields.Selection(
        ZEN_STAGES, string='Workflow Step', copy=False,
        help="The step of the hiring workflow this stage stands for. The rules of each step "
             "(interview before selection, accepted offer before hire) follow this value, not the stage name.")
