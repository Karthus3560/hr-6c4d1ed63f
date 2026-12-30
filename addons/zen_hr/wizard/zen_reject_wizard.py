from odoo import _, fields, models
from odoo.exceptions import UserError


class ZenHrRejectWizard(models.TransientModel):
    _name = 'zen.hr.reject.wizard'
    _description = 'Reject with a reason'

    request_id = fields.Many2one('zen.hr.vacancy.request')
    adjustment_id = fields.Many2one('zen.hr.salary.adjustment')
    reason = fields.Text(required=True)

    def action_confirm(self):
        self.ensure_one()
        record = self.request_id or self.adjustment_id
        if not record or not record.can_approve:
            raise UserError(_("This request is not waiting for your approval."))
        record = record.sudo()
        record.activity_ids.action_done()
        record.write({'state': 'rejected', 'reject_reason': self.reason})
        record.message_post(body=_("Rejected: %s", self.reason))
        if self.adjustment_id:
            record.employee_id.message_post(body=_(
                "Salary adjustment %s was rejected. The contract keeps the current salary.", record.name))
        return {'type': 'ir.actions.act_window_close'}
