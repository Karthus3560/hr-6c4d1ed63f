/* Shared sample data: branches and staff. All people are invented (same sample cast as our ZenHR evaluation demo).
   In Odoo, each ZenHR branch is a Company (multi-company), which also gives each branch its own currency. */
"use strict";

const BRANCHES = {
  EG: { code: "EG", name: "Egypt Branch", country: "Egypt", currency: "EGP" },
  SA: { code: "SA", name: "KSA Branch", country: "Saudi Arabia", currency: "SAR" },
  IQ: { code: "IQ", name: "Iraq Branch", country: "Iraq", currency: "IQD" },
};

// dm = direct manager (ZenHR's first approver). roles: super = Super Admin, hr = HR admin, finance = Financial Officer.
const EMP = {
  magdy:  { name: "Mohammad Magdy", no: "01", title: "Chief Executive Officer", dept: "Management", dm: null, color: "#2a303b", roles: ["super", "hr"], email: "m.magdy@demo.example", branch: "EG", nationality: "Egyptian", gender: "Male", joined: "2018-01-01" },
  ruba:   { name: "Ruba El Sayed", no: "02", title: "VP of Sales", dept: "Sales", dm: "magdy", color: "#b25d8c", roles: [], email: "ruba@demo.example", branch: "EG", nationality: "Egyptian", gender: "Female", joined: "2019-03-10" },
  abdel:  { name: "Abdel Galeel Gamal", no: "03", title: "VP of Customer Success", dept: "Customer Success", dm: "magdy", color: "#0f7c7b", roles: [], email: "abdel@demo.example", branch: "EG", nationality: "Egyptian", gender: "Male", joined: "2019-06-01" },
  rua:    { name: "Ru'a Ramadan", no: "04", title: "VP of Operations", dept: "Operations", dm: "magdy", color: "#6a4bbf", roles: [], email: "rua@demo.example", branch: "EG", nationality: "Jordanian", gender: "Female", joined: "2019-09-15" },
  bahgat: { name: "Bahgat Medhat", no: "05", title: "Finance Manager", dept: "Finance", dm: "magdy", color: "#4169b2", roles: ["finance"], email: "bahgat@demo.example", branch: "EG", nationality: "Egyptian", gender: "Male", joined: "2020-01-20" },
  amgad:  { name: "Amgad El Sayed", no: "06", title: "Solution Delivery Manager", dept: "Operations", dm: "rua", color: "#7a8b99", roles: [], email: "amgad@demo.example", branch: "EG", nationality: "Egyptian", gender: "Male", joined: "2021-02-01" },
  salim:  { name: "Salim Al Harbi", no: "07", title: "Head of HR", dept: "Human Resources", dm: "magdy", color: "#a2650a", roles: ["hr"], email: "salim@demo.example", branch: "EG", nationality: "Saudi", gender: "Male", joined: "2019-11-03" },
  feryal: { name: "Feryal Helmy", no: "08", title: "Senior Account Executive", dept: "Sales", dm: "ruba", color: "#c2577a", roles: [], email: "feryal@demo.example", branch: "EG", nationality: "Egyptian", gender: "Female", joined: "2022-04-10" },
  sayed:  { name: "Sayed Ezzat", no: "09", title: "Account Executive", dept: "Sales", dm: "ruba", color: "#3f8f6b", roles: [], email: "sayed@demo.example", branch: "EG", nationality: "Egyptian", gender: "Male", joined: "2023-08-01" },
  mariam: { name: "Mariam Nabil", no: "10", title: "Solution Delivery Engineer", dept: "Operations", dm: "amgad", color: "#8a6d3b", roles: [], email: "mariam@demo.example", branch: "EG", nationality: "Egyptian", gender: "Female", joined: "2023-02-12" },
  faisal: { name: "Faisal Al Qahtani", no: "21", title: "Nursing Manager", dept: "Nursing", dm: "magdy", color: "#006c35", roles: [], email: "faisal@demo.example", branch: "SA", nationality: "Saudi", gender: "Male", joined: "2016-02-01" },
  joseph: { name: "Joseph Mathew", no: "22", title: "Staff Nurse", dept: "Nursing", dm: "faisal", color: "#5b7fa6", roles: [], email: "joseph@demo.example", branch: "SA", nationality: "Indian", gender: "Male", joined: "2021-09-12" },
  haider: { name: "Haider Al Saadi", no: "31", title: "Medical Director", dept: "Medical", dm: "magdy", color: "#8f2a20", roles: [], email: "haider@demo.example", branch: "IQ", nationality: "Iraqi", gender: "Male", joined: "2017-05-01" },
  zainab: { name: "Zainab Kareem", no: "32", title: "Pharmacist", dept: "Pharmacy", dm: "haider", color: "#b06d1a", roles: [], email: "zainab@demo.example", branch: "IQ", nationality: "Iraqi", gender: "Female", joined: "2022-01-09" },
  ali:    { name: "Ali Hussein", no: "33", title: "Staff Nurse", dept: "Nursing", dm: "haider", color: "#4a6b3a", roles: [], email: "ali@demo.example", branch: "IQ", nationality: "Iraqi", gender: "Male", joined: "2023-11-01" },
};

// Users offered in the "switch demo user" menu, with the part they play in the flow.
const LOGINS = [
  ["salim", "HR admin: runs recruitment"],
  ["magdy", "CEO, Super Admin: final approver"],
  ["rua", "Manager: approves her team's requests"],
  ["amgad", "Manager: requests vacancies"],
  ["haider", "Hiring manager and interviewer (Iraq)"],
  ["faisal", "Hiring manager and interviewer (KSA)"],
  ["zainab", "Employee: Internal Job Board"],
];

const DEPTS = ["Customer Success", "Finance", "Human Resources", "Laboratory", "Management", "Medical", "Nursing", "Operations", "Pharmacy", "Radiology", "Sales"];
const NATIONALITIES = ["Egyptian", "Iraqi", "Saudi", "Jordanian", "Lebanese", "Indian", "Other"];
