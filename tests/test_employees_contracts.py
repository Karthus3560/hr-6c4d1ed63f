from odoo.exceptions import UserError, ValidationError
from odoo import fields
import datetime
from dateutil.relativedelta import relativedelta
out = []
def expect_fail(label, fn):
    try:
        with env.cr.savepoint():
            fn()
        out.append("FAIL (no error) " + label)
    except (UserError, ValidationError) as e:
        out.append("ok blocked: %s -> %s" % (label, str(e).split('\n')[0][:90]))
try:
    today = fields.Date.today()
    admin = env.ref('base.user_admin'); demo = env.ref('base.user_demo')
    E = env['hr.employee'].with_user(admin)
    emp = E.create({'name': 'Nour Test', 'work_email': 'nour.test@example.com', 'parent_id': demo.employee_id.id})
    out.append("created no %s status %s" % (emp.zen_employee_no, emp.zen_status))
    expect_fail("duplicate number", lambda: E.create({'name': 'X', 'zen_employee_no': emp.zen_employee_no}))
    expect_fail("duplicate email", lambda: E.create({'name': 'Y', 'work_email': 'NOUR.test@example.com'}))
    expect_fail("under 18", lambda: emp.write({'birthday': today - relativedelta(years=10)}))
    expect_fail("negative allowance", lambda: emp.write({'zen_housing': -5}))
    emp.write({'contract_date_start': today + relativedelta(days=10), 'contract_date_end': today + relativedelta(days=10, years=1), 'wage': 15000, 'zen_housing': 2000, 'zen_transport': 500})
    emp.invalidate_recordset(); out.append("pending? %s total %s" % (emp.zen_status, emp.zen_total))
    emp.action_zen_activate_now(); emp.invalidate_recordset(); out.append("activated: %s start %s end %s" % (emp.zen_status, emp.contract_date_start, emp.contract_date_end))
    emp.write({'zen_document_ids': [(0, 0, {'name': 'Passport', 'expiry_date': today + relativedelta(days=30)}), (0, 0, {'name': 'Licence', 'expiry_date': today - relativedelta(days=3)})],
               'zen_family_ids': [(0, 0, {'name': 'Ali', 'relation': 'spouse'})], 'zen_asset_ids': [(0, 0, {'name': 'Laptop', 'serial': 'LT-1'})]})
    out.append("docs: " + ", ".join("%s=%s" % (d.name, d.state) for d in emp.zen_document_ids))
    # renewal with salary change
    W = env['zen.hr.contract.renew.wizard'].with_user(admin)
    w = W.with_context(default_employee_id=emp.id).create({})
    out.append("wizard defaults: start %s end %s title %s wage %s" % (w.date_start, w.date_end, w.job_title, w.current_wage))
    def bad_dates():
        x = W.with_context(default_employee_id=emp.id).create({'job_title': 'Nurse'}); x.date_end = x.date_start; x.action_renew()
    expect_fail("end not after start", bad_dates)
    w.write({'job_title': w.job_title or 'Staff Nurse', 'new_wage': 17000, 'notes': 'Annual review'}); w.action_renew()
    emp.invalidate_recordset()
    vers = emp.sudo().version_ids.sorted('date_version')
    out.append("versions: " + " | ".join("%s: %s..%s wage %s" % (v.date_version, v.contract_date_start, v.contract_date_end, v.wage) for v in vers))
    adj = env['zen.hr.salary.adjustment'].sudo().search([('employee_id', '=', emp.id)])
    out.append("adjustment %s state %s %s->%s manager %s" % (adj.name, adj.state, adj.old_wage, adj.new_wage, adj.manager_user_id.name))
    expect_fail("HR officer w/o role approves", lambda: adj.with_user(env['res.users'].search([('id', 'not in', (admin.id, demo.id)), ('share', '=', False)], limit=1)).action_approve())
    out.append("manager (Marc Demo) sees it: %s" % env['zen.hr.salary.adjustment'].with_user(demo).search_count([('id', '=', adj.id)]))
    adj.with_user(demo).action_approve(); out.append("after manager: " + adj.state)
    expect_fail("manager approves finance step", lambda: adj.with_user(demo).action_approve())
    adj.with_user(admin).action_approve(); out.append("after finance: %s wage still %s" % (adj.state, adj.version_id.wage))
    adj.with_user(admin).action_approve(); out.append("after CEO: %s wage now %s" % (adj.state, adj.version_id.wage))
    # second renewal, rejected
    w2 = W.with_context(default_employee_id=emp.id).create({}); w2.write({'job_title': 'Senior Nurse', 'new_wage': 30000}); w2.action_renew()
    adj2 = env['zen.hr.salary.adjustment'].sudo().search([('employee_id', '=', emp.id)], limit=1)
    env['zen.hr.reject.wizard'].with_user(demo).create({'adjustment_id': adj2.id, 'reason': 'Over budget'}).action_confirm()
    out.append("rejected: %s, contract wage stays %s, reason %s" % (adj2.state, adj2.version_id.wage, adj2.reject_reason))
    # hire from offer keeps basic + allowances
    job = env['hr.job'].with_user(admin).create({'name': 'Test Nurse'})
    app = env['hr.applicant'].with_user(admin).create({'partner_name': 'Hana Test', 'email_from': 'hana.t@example.com', 'job_id': job.id})
    app.action_zen_next()
    iv = env['zen.hr.interview'].with_user(admin).create({'applicant_id': app.id, 'interviewer_id': admin.id, 'date': fields.Datetime.now(), 'location': 'R1'})
    iv.score = '5'; iv.action_done(); app.action_zen_next()
    of = env['zen.hr.offer'].with_user(admin).create({'applicant_id': app.id, 'basic': 10000, 'housing': 1500, 'transport': 400, 'start_date': today + relativedelta(days=15)})
    of.action_accept(); app.action_zen_hire(); e2 = app.employee_id.sudo()
    out.append("hired: no %s status %s wage %s housing %s transport %s total %s start %s" % (e2.zen_employee_no, e2.zen_status, e2.wage, e2.zen_housing, e2.zen_transport, e2.zen_total, e2.contract_date_start))
    # terminate through Odoo's departure wizard
    act = emp.action_zen_terminate()
    dw = env['hr.departure.wizard'].with_user(admin).with_context(**act['context']).create({'departure_reason_id': env['hr.departure.reason'].search([], limit=1).id, 'departure_date': today})
    dw.action_register_departure(); emp.invalidate_recordset()
    out.append("terminated: active %s status %s reason %s" % (emp.active, emp.zen_status, emp.sudo().departure_reason_id.name))
    e2.with_user(admin).action_zen_cancel_hire(); e2.invalidate_recordset(); out.append('cancel hire: active %s status %s' % (e2.active, e2.zen_status))
    out.append("pending list count %s, expiring list ok %s" % (E.search_count([('contract_date_start', '>', today)]), E.search_count([('contract_date_end', '>=', today), ('contract_date_end', '<=', today + relativedelta(days=60))]) >= 0))
except Exception as ex:
    import traceback; out.append("EXCEPTION " + traceback.format_exc()[-1800:])
env.cr.rollback()
print("\n".join(["=====RESULT"] + out))
