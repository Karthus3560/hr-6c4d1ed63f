from odoo.exceptions import UserError, ValidationError, AccessError
from odoo import fields
from dateutil.relativedelta import relativedelta
import base64
out = []
def expect_fail(label, fn):
    try:
        with env.cr.savepoint():
            fn()
        out.append("FAIL (no error) " + label)
    except (UserError, ValidationError, AccessError) as e:
        out.append("ok blocked: %s -> %s" % (label, str(e).split('\n')[0][:90]))
try:
    today = fields.Date.today()
    admin = env.ref('base.user_admin'); demo = env.ref('base.user_demo')
    T = env['zen.hr.onboarding.template']
    out.append("templates: " + ", ".join("%s(%s tasks)" % (t.name, len(t.task_ids)) for t in T.search([])))
    expect_fail("offboarding template with bank task", lambda: T.create({'name': 'Bad', 'category': 'offboarding', 'task_ids': [(0, 0, {'name': 'x', 'type': 'bank'})]}))
    expect_fail("template without tasks", lambda: T.create({'name': 'Empty'}))
    # hire -> onboarding starts by itself
    job = env['hr.job'].with_user(admin).create({'name': 'Test Nurse'})
    app = env['hr.applicant'].with_user(admin).create({'partner_name': 'Hana Test', 'email_from': 'hana.t@example.com', 'job_id': job.id})
    app.action_zen_next()
    iv = env['zen.hr.interview'].with_user(admin).create({'applicant_id': app.id, 'interviewer_id': admin.id, 'date': fields.Datetime.now(), 'location': 'R1'})
    iv.score = '5'; iv.action_done(); app.action_zen_next()
    of = env['zen.hr.offer'].with_user(admin).create({'applicant_id': app.id, 'basic': 10000, 'start_date': today + relativedelta(days=15)})
    of.action_accept(); app.action_zen_hire(); emp = app.employee_id
    ob = env['zen.hr.onboarding'].search([('employee_id', '=', emp.id)])
    out.append("hire started: %s state %s send %s tasks %s | %s" % (ob.name, ob.state, ob.send_date, len(ob.task_ids), ob.countdown))
    expect_fail("second open onboarding", lambda: env['zen.hr.onboarding']._start(emp, ob.template_id, today))
    expect_fail("task done while scheduled", lambda: ob.task_ids[0].with_user(admin).action_done())
    ob.with_user(admin).action_send_now(); out.append("sent: %s deadlines %s" % (ob.state, [str(t.deadline) for t in ob.task_ids[:2]]))
    # the new hire gets a user (Marc Demo plays the manager); use a fresh internal user as the employee
    u = env['res.users'].with_context(no_reset_password=True).create({'name': 'Hana Test', 'login': 'hana.t@example.com', 'email': 'hana.t@example.com', 'group_ids': [(6, 0, [env.ref('base.group_user').id])]})
    out.append('test user is HR: %s' % u.has_group('hr.group_hr_user'))
    emp.sudo().write({'user_id': u.id, 'parent_id': demo.employee_id.id})
    tasks = {t.type: t for t in ob.task_ids}
    mine = env['zen.hr.onboarding.task'].with_user(u).search([])
    out.append("employee sees %s tasks of %s; own checklist visible %s" % (len(mine), len(ob.task_ids), env['zen.hr.onboarding'].with_user(u).search_count([])))
    tp = tasks['profile'].with_user(u)
    expect_fail("profile without data", lambda: tp.action_done())
    expect_fail("employee edits task name", lambda: tp.write({'name': 'hack'}))
    tp.write({'in_birthday': '1995-03-02', 'in_phone': '+20 100 000 0000'}); tp.action_done()
    out.append("profile done -> birthday %s phone %s progress %s%%" % (emp.sudo().birthday, emp.sudo().private_phone, ob.progress))
    expect_fail("upload without file", lambda: tasks['upload'].with_user(u).action_done())
    tasks['upload'].with_user(u).write({'in_file': base64.b64encode(b'id copy'), 'in_file_name': 'id.txt'}); tasks['upload'].with_user(u).action_done()
    tasks['bank'].with_user(u).write({'in_acc_number': 'EG00 1234 5678'}); tasks['bank'].with_user(u).action_done()
    tasks['family'].with_user(u).write({'in_name': 'Omar', 'in_relation': 'spouse'}); tasks['family'].with_user(u).action_done()
    tasks['download'].with_user(u).action_done()
    e = emp.sudo()
    out.append("file: docs %s, bank %s, family %s, progress %s%%" % (e.zen_document_ids.mapped('name'), e.bank_account_ids.mapped('acc_number'), e.zen_family_ids.mapped('name'), ob.progress))
    expect_fail("employee does HR asset task", lambda: tasks['asset'].with_user(u).action_done())
    expect_fail("employee does manager task", lambda: tasks['custom'].with_user(u).action_done())
    tasks['custom'].with_user(demo).action_done(); out.append("manager did his task; manager sees %s task(s)" % env['zen.hr.onboarding.task'].with_user(demo).search_count([('onboarding_id', '=', ob.id)]))
    expect_fail("asset without name", lambda: tasks['asset'].with_user(admin).action_done())
    tasks['asset'].with_user(admin).write({'in_name': 'Laptop', 'in_serial': 'LT-9'}); tasks['asset'].with_user(admin).action_done()
    out.append("all done: state %s progress %s%% assets %s messages %s" % (ob.state, ob.progress, e.zen_asset_ids.mapped('name'), len(ob.message_ids)))
    # offboarding
    w = env['zen.hr.onboarding.start.wizard'].with_user(admin).with_context(default_employee_id=emp.id, default_category='offboarding').create({})
    out.append("offboarding wizard default template: %s date %s" % (w.template_id.name, w.date))
    w.date = today; act = w.action_start(); off = env['zen.hr.onboarding'].browse(act['res_id'])
    out.append("offboarding: state %s tasks %s" % (off.state, off.task_ids.mapped('type')))
    off.with_user(admin).action_send_now()
    off.task_ids.filtered(lambda t: t.type == 'asset').with_user(admin).action_done()
    out.append("assets returned: %s" % e.zen_asset_ids.mapped('state'))
    env['zen.hr.onboarding']._cron_send_due(); out.append("cron ran ok")
except Exception as ex:
    import traceback; out.append("EXCEPTION " + traceback.format_exc()[-1800:])
env.cr.rollback()
print("\n".join(["=====RESULT"] + out))
