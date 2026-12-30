from odoo.exceptions import UserError, ValidationError
from odoo import fields
import datetime
out = []
def expect_fail(label, fn):
    try:
        with env.cr.savepoint():
            fn()
        out.append("FAIL (no error) " + label)
    except (UserError, ValidationError) as e:
        out.append("ok blocked: %s -> %s" % (label, str(e).split('\n')[0][:90]))
try:
    stages = env['hr.recruitment.stage'].search([], order='sequence')
    out.append("stages: " + ", ".join("%s[%s]" % (s.name, s.zen_code) for s in stages))
    admin = env.ref('base.user_admin')
    emps = env['hr.employee'].search([('parent_id.user_id', '!=', False), ('user_id', '!=', False)], limit=5)
    out.append("employees with user+manager user: " + ", ".join("%s<-%s" % (e.name, e.parent_id.name) for e in emps))
    req_emp = emps[:1] or env['hr.employee'].search([('user_id', '!=', False)], limit=1)
    ruser = req_emp.user_id
    V = env['zen.hr.vacancy.request']
    req = V.with_user(ruser).create({'employee_id': req_emp.id, 'job_title': 'Staff Nurse', 'department_id': (req_emp.department_id or env['hr.department'].search([], limit=1)).id,
                                     'no_of_positions': 2, 'justification': 'Ward expansion', 'salary_min': 12000, 'salary_max': 18000})
    out.append("request %s state %s manager %s" % (req.name, req.state, req.manager_user_id.name))
    expect_fail("bad range", lambda: req.write({'salary_min': 30000}))
    req.with_user(ruser).action_submit(); out.append("after submit: " + req.state)
    expect_fail("requester approves own", lambda: req.with_user(ruser).action_approve()) if req.manager_user_id != ruser else None
    if req.state == 'manager':
        req.with_user(req.manager_user_id).action_approve(); out.append("after manager: " + req.state)
    req.with_user(admin).action_approve(); out.append("after HR: %s job %s positions %s status %s" % (req.state, req.job_id.name, req.job_id.no_of_recruitment, req.job_id.zen_status))
    job = req.job_id.with_user(admin)
    req2 = V.with_user(admin).create({'employee_id': admin.employee_id.id or req_emp.id, 'job_title': 'staff nurse', 'department_id': job.department_id.id, 'no_of_positions': 1, 'justification': 'One more'})
    req2.with_user(admin).action_submit()
    if req2.state == 'manager': req2.with_user(admin).action_approve()
    req2.with_user(admin).action_approve(); out.append("duplicate merged: same job %s positions %s" % (req2.job_id == job, job.no_of_recruitment))
    req3 = V.with_user(ruser).create({'employee_id': req_emp.id, 'job_title': 'Porter', 'department_id': job.department_id.id, 'justification': 'x'}); req3.with_user(ruser).action_submit()
    approver = req3.manager_user_id if req3.state == 'manager' else admin
    env['zen.hr.reject.wizard'].with_user(approver).create({'request_id': req3.id, 'reason': 'No budget'}).action_confirm(); out.append("rejected: %s / %s" % (req3.state, req3.reject_reason))
    # applications
    A = env['hr.applicant'].with_user(admin)
    app = A.create({'partner_name': 'Sara Test', 'email_from': 'sara.test@example.com', 'job_id': job.id})
    out.append("new applicant stage: %s" % app.stage_id.name)
    expect_fail("skip to Selected", lambda: app._zen_move_to('selected'))
    app.action_zen_next(); out.append("-> " + app.stage_id.name)
    expect_fail("to Interview Scheduled without interview", lambda: app.action_zen_next())
    expect_fail("offer before selected", lambda: env['zen.hr.offer'].with_user(admin).create({'applicant_id': app.id, 'basic': 100, 'start_date': fields.Date.today()}))
    iv = env['zen.hr.interview'].with_user(admin).create({'applicant_id': app.id, 'interviewer_id': admin.id, 'date': fields.Datetime.now() + datetime.timedelta(days=2), 'location': 'Room 2'})
    out.append("interview scheduled -> " + app.stage_id.name)
    expect_fail("complete while interview open", lambda: app.action_zen_next())
    expect_fail("feedback without score", lambda: iv.action_done())
    iv.score = '4'; iv.feedback = 'Good'; iv.action_done(); out.append("feedback -> %s avg %.1f" % (app.stage_id.name, app.zen_avg_score))
    app.action_zen_next(); out.append("-> " + app.stage_id.name)
    expect_fail("hire without offer", lambda: app.action_zen_hire())
    expect_fail("offer basic 0", lambda: env['zen.hr.offer'].with_user(admin).create({'applicant_id': app.id, 'basic': 0, 'start_date': fields.Date.today()}))
    offer = env['zen.hr.offer'].with_user(admin).create({'applicant_id': app.id, 'basic': 17000, 'housing': 2500, 'transport': 800, 'start_date': fields.Date.today() + datetime.timedelta(days=20)})
    out.append("offer %s total %s warning: %s" % (offer.name, offer.total, bool(offer.range_warning)))
    expect_fail("second open offer", lambda: env['zen.hr.offer'].with_user(admin).create({'applicant_id': app.id, 'basic': 1, 'start_date': fields.Date.today()}))
    expect_fail("hire with pending offer", lambda: app.action_zen_hire())
    expect_fail("move back with open offer", lambda: app._zen_move_to('interview_completed'))
    offer.action_accept(); act = app.action_zen_hire()
    e = app.employee_id.sudo()
    out.append("hired -> %s employee %s job %s wage %s start %s" % (app.stage_id.name, e.name, e.job_id.name, getattr(e, 'wage', 'n/a'), getattr(e, 'contract_date_start', 'n/a')))
    out.append("job hired count %s" % job.no_of_hired_employee)
    # refuse + restore
    app2 = A.create({'partner_name': 'Omar Test', 'email_from': 'omar.test@example.com', 'job_id': job.id}); app2.action_zen_next()
    iv2 = env['zen.hr.interview'].with_user(admin).create({'applicant_id': app2.id, 'interviewer_id': admin.id, 'date': fields.Datetime.now(), 'location': 'Call'})
    w = env['applicant.get.refuse.reason'].with_user(admin).create({'applicant_ids': [(6, 0, app2.ids)], 'refuse_reason_id': env['hr.applicant.refuse.reason'].search([], limit=1).id, 'send_mail': False})
    w.action_refuse_reason_apply(); out.append("refused: active %s interview %s" % (app2.active, iv2.state))
    app2.action_unarchive(); out.append("restored -> %s" % app2.stage_id.name)
    # closed job, job board
    job.zen_status = 'on_hold'
    expect_fail("apply to on-hold job", lambda: A.create({'partner_name': 'X', 'job_id': job.id}))
    job.write({'zen_status': 'open', 'zen_internal_board': True})
    job.with_user(ruser).action_zen_apply_internal(); out.append("internal application created: %s" % bool(env['hr.applicant'].search([('zen_internal_employee_id', '=', req_emp.id), ('job_id', '=', job.id)])))
    expect_fail("apply twice", lambda: job.with_user(ruser).action_zen_apply_internal())
    out.append("plain employee sees %s vacancy requests; reads job board ok: %s" % (V.with_user(ruser).search_count([]), bool(env['hr.job'].with_user(ruser).search([('zen_internal_board', '=', True)]).mapped('name'))))
except Exception as ex:
    import traceback; out.append("EXCEPTION " + traceback.format_exc()[-1500:])
env.cr.rollback()
print("\n".join(["=====RESULT"] + out))
