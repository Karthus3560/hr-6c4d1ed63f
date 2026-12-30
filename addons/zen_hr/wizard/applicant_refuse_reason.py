from odoo import models


class ApplicantGetRefuseReason(models.TransientModel):
    _inherit = 'applicant.get.refuse.reason'

    def action_refuse_reason_apply(self):
        applicants = self.applicant_ids
        res = super().action_refuse_reason_apply()
        applicants._zen_close_open_items()
        return res
