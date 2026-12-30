/* Country (branch) rules, as configured in the ZenHR demo on 23 Nov 2026 (see ../raw-notes.md,
   "Country-specific settings"). In ZenHR each country is its own branch with its own settings.
   These are demo values for the walkthrough — confirm statutory numbers with a local payroll/tax advisor. */
"use strict";

const BRANCHES = {
  EG: {
    code: "EG", name: "Egypt Branch", ar: "فرع مصر", country: "Egypt", currency: "EGP", weekend: [5, 6], flag: "linear-gradient(#ce1126 33%, #fff 33% 66%, #111 66%)",
    socialInsurance: { label: "Social insurance (Law 148/2019)", employee: 0.11, employer: 0.1875, base: "basic+housing", min: 2700, max: 16700, note: "Insurable wage floor and ceiling are updated every year (2026: 2,700–16,700 EGP)." },
    // Annual brackets on taxable income after the 20,000 EGP personal exemption (2024 law).
    incomeTax: { label: "Income tax (2024 brackets)", exemption: 20000, brackets: [[40000, 0], [55000, 0.10], [70000, 0.15], [200000, 0.20], [400000, 0.225], [1200000, 0.25], [Infinity, 0.275]] },
    overtime: { day: 1.35, night: 1.7, weekend: 2.0, holiday: 2.0, label: "1.35× day · 1.7× night · 2× weekend or holiday" },
    endOfService: { label: "Retirement only (end of service is mostly through social insurance)", formula: "none" },
    leaves: ["Annual Vacations - Regular", "Annual Vacations - Emergency", "Sickness Vacation", "Overtime Compensatory", "Maternity Leave", "Pilgrimage Leave", "Unpaid Vacation"],
    leaveRules: { "Maternity Leave": 90, "Pilgrimage Leave": 30 },
    gov: [{ name: "NOSI (social insurance)", status: "Export only", detail: "Estimara 2 form generated monthly; no portal link." }, { name: "ETA tax e-filing", status: "Not integrated", detail: "" }],
    reports: ["Estimara 2 (NOSI form)", "Bank export", "Journal entries"],
  },
  SA: {
    code: "SA", name: "KSA Branch", ar: "فرع السعودية", country: "Saudi Arabia", currency: "SAR", weekend: [5, 6], flag: "linear-gradient(#006c35, #006c35)",
    // GOSI: Saudis 9.75% employee / 11.75% employer incl. SANED; non-Saudis 2% employer only (occupational hazards).
    socialInsurance: { label: "GOSI", employee: 0.0975, employer: 0.1175, nonNationalEmployee: 0, nonNationalEmployer: 0.02, nationality: "Saudi", base: "basic+housing", min: 1500, max: 45000, note: "Saudi: 9.75% employee / 11.75% employer incl. SANED. Non-Saudi: 2% employer only. Contributory wage 1,500–45,000 SAR." },
    incomeTax: null, // no personal income tax (ZenHR's KSA branch has no Tax page)
    overtime: { day: 1.5, night: 1.5, weekend: 1.5, holiday: 1.5, label: "1.5× flat (Saudi Labour Law)" },
    // End-of-service award (Labour Law Art. 84): half a month per year for the first 5 years, a full month after.
    // Resignation (Art. 85): under 2 years nothing, 2–5 years 1/3, 5–10 years 2/3, 10+ years full.
    endOfService: { label: "End-of-service award (Art. 84 / 85)", formula: "ksa" },
    leaves: ["Annual Vacations - Regular", "Sickness Vacation", "Maternity Leave", "Paternity Leave", "Marriage Leave", "Eddah Leave", "Exam Leave", "Unpaid Vacation"],
    leaveRules: { "Maternity Leave": 70, "Paternity Leave": 3, "Marriage Leave": 5, "Eddah Leave": 130 },
    gov: [{ name: "GOSI", status: "Live link", detail: "Sync salaries, register, terminate on GOSI." }, { name: "Mudad (WPS)", status: "Live link", detail: "Payroll file to banks, payment status." }, { name: "Muqeem", status: "Live link", detail: "Iqamas, exit/re-entry and final exit visas, passports." }, { name: "Qiwa", status: "Not integrated", detail: "Contracts and Saudization (Nitaqat) not seen in the demo." }],
    reports: ["WPS export", "GOSI report", "Vacation in-advance salary batches"],
    verify: "Demo shows maternity 70 days; 2025 amendments reportedly raised it to 12 weeks. Sick leave shows one 30-day balance instead of the legal 30/60/30 tiers.",
  },
  IQ: {
    code: "IQ", name: "Iraq Branch", ar: "فرع العراق", country: "Iraq", currency: "IQD", secondCurrency: "USD", weekend: [5, 6], flag: "linear-gradient(#ce1126 33%, #fff 33% 66%, #111 66%)",
    // Iraq social security: 5% employee; employer 12% (from 2019), 20% (from 2023) as stored in ZenHR's settings.
    socialInsurance: { label: "Iraq social security", employee: 0.05, employer: 0.20, base: "basic+housing", min: 0, max: Infinity, note: "Employee 5%. Employer 12% (2019) → 20% (from 2023), as stored in the ZenHR demo's settings." },
    // ZenHR demo: "Iraq Tax 5% (2026)" with personal 2.5M and family 4.5M IQD annual exemptions.
    incomeTax: { label: "Iraq income tax (5%, 2026 as configured)", exemption: 2500000, familyExemption: 4500000, brackets: [[Infinity, 0.05]] },
    overtime: { day: 1.5, night: 2.0, weekend: 2.0, holiday: 2.0, label: "Not reviewed in the ZenHR demo — demo assumes 1.5× day, 2× night/weekend/holiday" },
    endOfService: { label: "Not reviewed in the ZenHR demo", formula: "none" },
    leaves: ["Annual Vacations - Regular", "Sickness Vacation", "Maternity Leave", "Pilgrimage Leave", "Unpaid Vacation"],
    leaveRules: { "Maternity Leave": 98, "Pilgrimage Leave": 30 },
    gov: [{ name: "Iraqi social security portal", status: "None", detail: "No Iraqi government integration in ZenHR." }, { name: "Tax authority", status: "None", detail: "No Iraq-specific tax forms or reports seen." }],
    reports: ["Bank export", "Journal entries"],
    verify: "Iraq is ZenHR's thinnest country: rates and taxes only, no Iraqi reports or government links. Ask for the Iraq roadmap. Overtime, end of service and leave rules for Iraq were not configured in the demo; the values here are placeholders to confirm with Iraqi labour law (Law 37 of 2015) and your payroll advisor.",
  },
};
// Which branch a person belongs to (sample data sets USERS[u].branch; default Egypt).
const branchOf = (u) => BRANCHES[(typeof USERS !== "undefined" && USERS[u]?.branch) || "EG"];
const currencyOf = (u) => branchOf(u).currency;

// Social insurance for one month (employee + employer share), in the branch currency.
function socialInsurance(u, insurableWage) {
  const b = branchOf(u), si = b.socialInsurance;
  const wage = Math.min(Math.max(insurableWage, si.min || 0), si.max || Infinity);
  const national = !si.nationality || USERS[u]?.nationality === si.nationality;
  return {
    label: si.label, wage,
    employee: +(wage * (national ? si.employee : si.nonNationalEmployee || 0)).toFixed(2),
    employer: +(wage * (national ? si.employer : si.nonNationalEmployer || 0)).toFixed(2),
  };
}
// Monthly income tax from annualised taxable income (after social insurance and exemptions).
function incomeTaxMonthly(u, monthlyTaxable) {
  const tx = branchOf(u).incomeTax;
  if (!tx) return 0;
  const exemption = USERS[u]?.married && tx.familyExemption ? tx.familyExemption : tx.exemption;
  let annual = Math.max(0, monthlyTaxable * 12 - exemption), tax = 0, prev = 0;
  for (const [upTo, rate] of tx.brackets) { const slice = Math.min(annual, upTo) - prev; if (slice > 0) tax += slice * rate; prev = upTo; if (annual <= upTo) break; }
  return +(tax / 12).toFixed(2);
}
// End-of-service award (KSA only in this demo); years = full years of service, monthlyWage = basic + housing.
function endOfServiceAward(u, years, monthlyWage, reason) {
  if (branchOf(u).endOfService.formula !== "ksa") return { amount: 0, note: branchOf(u).endOfService.label };
  const full = Math.min(years, 5) * monthlyWage / 2 + Math.max(0, years - 5) * monthlyWage;
  let factor = 1;
  if (reason === "Resignation") factor = years < 2 ? 0 : years < 5 ? 1 / 3 : years < 10 ? 2 / 3 : 1;
  return { amount: +(full * factor).toFixed(2), note: reason === "Resignation" ? `Art. 85: ${factor === 1 ? "full" : factor === 0 ? "none (under 2 years)" : `${Math.round(factor * 100)}%`} of the Art. 84 award` : "Art. 84 award" };
}
