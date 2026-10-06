export const trainees = [
  { id:'TMS-PR-2026-0142', name:'Aina Binti Rahman', category:'PROTÉGÉ', division:'Corporate Transformation & Talent Development', section:'Talent Development', supervisor:'M. Supervisor', start:'01 Jul 2026', end:'31 Dec 2026', status:'Active', attendance:96, allowance:1420 },
  { id:'TMS-IT-2026-0088', name:'Daniel Anak Jantan', category:'Industrial', division:'Technology Services', section:'Application Development', supervisor:'N. Supervisor', start:'15 Aug 2026', end:'15 Feb 2027', status:'Active', attendance:98, allowance:900 },
  { id:'TMS-PR-2026-0138', name:'Farah Nadia', category:'PROTÉGÉ', division:'Corporate Services', section:'Finance', supervisor:'R. Supervisor', start:'01 Jun 2026', end:'30 Nov 2026', status:'Ending Soon', attendance:94, allowance:1380 },
  { id:'TMS-IT-2026-0091', name:'Jason Lee', category:'Industrial', division:'Technology Services', section:'Infrastructure', supervisor:'K. Supervisor', start:'01 Sep 2026', end:'28 Feb 2027', status:'Active', attendance:97, allowance:900 },
  { id:'TMS-PR-2026-0145', name:'Nur Izzati', category:'PROTÉGÉ', division:'Business Solutions', section:'Project Delivery', supervisor:'S. Supervisor', start:'15 Jul 2026', end:'14 Jan 2027', status:'Active', attendance:95, allowance:1410 },
  { id:'TMS-IT-2026-0079', name:'Adrian Ting', category:'Industrial', division:'Corporate Services', section:'Procurement', supervisor:'L. Supervisor', start:'02 May 2026', end:'31 Oct 2026', status:'Offboarding', attendance:96, allowance:880 },
]

export const onboardingRows = [
  { id:'ONB-0261', name:'Siti Hajar', category:'Industrial', division:'Technology Services', section:'Application Development', sectionHead:'Pending assignment', offer:'Draft', response:'Not issued', docs:'Not started', status:'HR Review', step:1 },
  { id:'ONB-0258', name:'Marcus Wong', category:'PROTÉGÉ', division:'Business Solutions', section:'Product Management', sectionHead:'A. Section Head', offer:'Awaiting signature', response:'Not issued', docs:'Not started', status:'Offer Preparation', step:4 },
  { id:'ONB-0254', name:'Amira Sofea', category:'Industrial', division:'Corporate Services', section:'Finance', sectionHead:'B. Section Head', offer:'Issued', response:'Accepted', docs:'3 / 4 complete', status:'Documents Pending', step:7 },
  { id:'ONB-0249', name:'Kevin Lau', category:'PROTÉGÉ', division:'Technology Services', section:'Cybersecurity', sectionHead:'C. Section Head', offer:'Issued', response:'Amendment requested', docs:'Not started', status:'Offer Amendment', step:6 },
]

export const candidateProfiles = [
  {
    id:'ONB-0261',
    reference:'2026-ECA310',
    general:{
      name:'Siti Hajar', nric:'950318-10-4482', passport:'', nationality:'Malaysian', dob:'18 Mar 1995', gender:'Female', maritalStatus:'Single',
      email:'sitihajar@mail.com', phone:'012-447 2291', address:'No. 12, Jalan Melur, 55100 Kuala Lumpur',
      emergencyName:'Ahmad Hajar', emergencyRelation:'Father', emergencyPhone:'013-908 7742',
      position:'Application Development Intern', category:'Industrial', division:'Technology Services', section:'Application Development',
      sectionHead:'Pending assignment', supervisor:'Pending assignment', startDate:'01 Nov 2026', duration:'6 months',
      allowance:'RM 900.00', bank:'Maybank', account:'5012 7788 1023', accountName:'Siti Hajar binti Ahmad', medical:'Fit',
      offer:'Draft', response:'Not issued', docs:'Not started', status:'HR Review',
    },
    family:[
      { name:'Ahmad Hajar', relationship:'Father', occupation:'Businessman', phone:'013-908 7742', dependent:'Yes' },
      { name:'Rohana Idris', relationship:'Mother', occupation:'Teacher', phone:'012-338 9041', dependent:'No' },
    ],
    documents:[
      { name:'IC / NRIC', status:'Verified', updated:'28 Oct 2026', note:'Verified against SUMS identity service' },
      { name:'Diploma certificate', status:'Verified', updated:'28 Oct 2026', note:'Original sighted by HR' },
      { name:'Academic transcript', status:'Uploaded', updated:'29 Oct 2026', note:'Awaiting supervisor confirmation' },
      { name:'Passport photo', status:'Missing', updated:'—', note:'Not uploaded by candidate' },
      { name:'Medical fitness report', status:'Uploaded', updated:'30 Oct 2026', note:'Valid for 6 months' },
    ],
    education:[
      { institution:'Universiti Teknologi MARA, Shah Alam', qualification:'Diploma in Information Technology', field:'Information Technology', period:'2022 – 2024', result:'CGPA 3.42' },
      { institution:'SMK Sultan Abdul Samad, Klang', qualification:'Sijil Pelajaran Malaysia', field:'Science', period:'2020 – 2021', result:'9A / 11A' },
    ],
    experience:[
      { employer:'Apex Digital Sdn Bhd', role:'Software Testing Intern', period:'Jun 2024 – Dec 2024', duties:'Executed manual and regression test cases for the client portal.' },
      { employer:'MyCampus Marketplace', role:'Part-time Frontend Assistant', period:'Feb 2023 – Jan 2024', duties:'Maintained landing pages and product listings.' },
    ],
    certifications:[
      { name:'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer:'Microsoft', issued:'20 Jun 2024', expiry:'No expiry', credential:'MS-AZ-900-448210' },
      { name:'Oracle Java Foundations', issuer:'Oracle', issued:'11 Mar 2023', expiry:'No expiry', credential:'OCP-JF-88214' },
    ],
    skills:[
      { name:'JavaScript / React', level:'Advanced', evidence:'Academic project and internship' },
      { name:'HTML / CSS', level:'Advanced', evidence:'Academic project' },
      { name:'SQL', level:'Intermediate', evidence:'Academic project' },
      { name:'Manual Testing', level:'Intermediate', evidence:'AZ-900 certification' },
      { name:'Python', level:'Basic', evidence:'Self-taught' },
    ],
    languages:[
      { language:'Malay', proficiency:'Native', certificate:'—' },
      { language:'English', proficiency:'Fluent', certificate:'TOEFL 92' },
    ],
    references:[
      { name:'Dr. Lim Wei Ming', relationship:'Lecturer', organisation:'Universiti Teknologi MARA', position:'Programme Coordinator', phone:'012-338 9041', email:'limwm@uitm.edu.my' },
      { name:'Pn. Salmah Noor', relationship:'Internship Supervisor', organisation:'Apex Digital Sdn Bhd', position:'QA Lead', phone:'019-441 7720', email:'salmah@apexdigital.my' },
    ],
    preferences:[
      { item:'Preferred division', value:'Technology Services', note:'Application Development' },
      { item:'Preferred section', value:'Application Development', note:'Matches existing background' },
      { item:'Preferred start date', value:'01 Nov 2026', note:'After diploma completion' },
      { item:'Allowance preference', value:'RM 900.00 monthly', note:'Industrial trainee rate' },
      { item:'Work arrangement', value:'On-site, Klang Valley', note:'Commuting from Kuala Lumpur' },
    ],
    personality:{
      instrument:'TMS Trait Inventory · TI/RI/FI/AI', date:'22 Oct 2026', status:'Completed',
      result:'Recommended for Technical and Analytical track',
      note:'No supervisor restriction. Suitable for development and testing assignments.',
      scores:[ { trait:'Technical / Investigative (TI)', score:82 }, { trait:'Realistic (RI)', score:58 }, { trait:'Conventional (FI)', score:71 }, { trait:'Artistic / Investigative (AI)', score:64 } ],
    },
  },
  {
    id:'ONB-0258',
    reference:'2026-ECA311',
    general:{
      name:'Marcus Wong', nric:'000705-14-2291', passport:'K1234567', nationality:'Malaysian', dob:'05 Jul 2000', gender:'Male', maritalStatus:'Single',
      email:'marcus.wong@mail.com', phone:'017-556 2234', address:'B-14-3, Taman Tasik Glenmarie, 40150 Shah Alam',
      emergencyName:'Grace Wong', emergencyRelation:'Mother', emergencyPhone:'012-667 1188',
      position:'Product Management Intern', category:'PROTÉGÉ', division:'Business Solutions', section:'Product Management',
      sectionHead:'A. Section Head', supervisor:'Pending assignment', startDate:'15 Nov 2026', duration:'6 months',
      allowance:'RM 1,380.00', bank:'CIMB Bank', account:'8823 1145 0092', accountName:'Marcus Wong', medical:'Fit',
      offer:'Awaiting signature', response:'Not issued', docs:'Not started', status:'Offer Preparation',
    },
    family:[
      { name:'Grace Wong', relationship:'Mother', occupation:'Accountant', phone:'012-667 1188', dependent:'Yes' },
      { name:'Daniel Wong', relationship:'Father', occupation:'Civil Engineer', phone:'013-902 4477', dependent:'No' },
      { name:'Alicia Wong', relationship:'Sibling', occupation:'University Student', phone:'019-441 7720', dependent:'No' },
    ],
    documents:[
      { name:'IC / NRIC', status:'Verified', updated:'24 Oct 2026', note:'Verified against SUMS identity service' },
      { name:'Passport', status:'Verified', updated:'24 Oct 2026', note:'Passport valid to 2031' },
      { name:'Degree certificate', status:'Uploaded', updated:'26 Oct 2026', note:'Pending HR verification' },
      { name:'Academic transcript', status:'Uploaded', updated:'26 Oct 2026', note:'Pending HR verification' },
      { name:'Passport photo', status:'Verified', updated:'24 Oct 2026', note:'Recent photo on file' },
      { name:'Medical fitness report', status:'Missing', updated:'—', note:'Required before offer issuance' },
    ],
    education:[
      { institution:'Universiti Malaya, Kuala Lumpur', qualification:'Bachelor of Business Administration', field:'Business Administration', period:'2022 – 2025', result:'CGPA 3.61' },
    ],
    experience:[
      { employer:'Shopee MY', role:'Product Operations Intern', period:'Jan 2025 – Jun 2025', duties:'Supported seller onboarding and catalogue data quality reviews.' },
      { employer:'Unit 3', relationship:'Universiti Malaya', role:'Product Marketing Intern', period:'Aug 2024 – Dec 2024', duties:'Drafted go-to-market plans for two campus products.' },
    ],
    certifications:[
      { name:'Google Analytics Certification', issuer:'Google', issued:'15 Aug 2024', expiry:'15 Aug 2026', credential:'GA-CERT-772190' },
      { name:'Certified ScrumMaster', issuer:'Scrum Alliance', issued:'02 Feb 2025', expiry:'No expiry', credential:'CSM-330921' },
    ],
    skills:[
      { name:'Product Analytics', level:'Advanced', evidence:'Google Analytics certification' },
      { name:'Agile / Scrum', level:'Advanced', evidence:'Certified ScrumMaster' },
      { name:'Stakeholder Management', level:'Intermediate', evidence:'Operations internship' },
      { name:'SQL', level:'Basic', evidence:'Academic coursework' },
    ],
    languages:[
      { language:'Malay', proficiency:'Fluent', certificate:'—' },
      { language:'English', proficiency:'Fluent', certificate:'IELTS 7.5' },
      { language:'Mandarin', proficiency:'Intermediate', certificate:'—' },
    ],
    references:[
      { name:'Assoc. Prof. Tan Boon Huat', relationship:'Lecturer', organisation:'Universiti Malaya', position:'Project Supervisor', phone:'03-7967 4412', email:'tanbh@um.edu.my' },
      { name:'Nurul Aziz', relationship:'Internship Supervisor', organisation:'Shopee MY', position:'Operations Manager', phone:'019-220 8891', email:'nurul@shopee.example' },
    ],
    preferences:[
      { item:'Preferred division', value:'Business Solutions', note:'Product Management' },
      { item:'Preferred section', value:'Product Management', note:'First choice' },
      { item:'Preferred start date', value:'15 Nov 2026', note:'Graduation completed' },
      { item:'Allowance preference', value:'RM 1,380.00 monthly', note:'PROTÉGÉ rate' },
      { item:'Work arrangement', value:'Hybrid, Kuala Lumpur', note:'Two on-site days per week' },
    ],
    personality:{
      instrument:'TMS Trait Inventory · TI/RI/FI/AI', date:'20 Oct 2026', status:'Completed',
      result:'Recommended for Product and Client-facing track',
      note:'Strong communication indicators. Suitable for product owner shadowing.',
      scores:[ { trait:'Technical / Investigative (TI)', score:69 }, { trait:'Realistic (RI)', score:44 }, { trait:'Conventional (FI)', score:77 }, { trait:'Artistic / Investigative (AI)', score:81 } ],
    },
  },
  {
    id:'ONB-0254',
    reference:'2026-ECA312',
    general:{
      name:'Amira Sofea', nric:'970922-12-6634', passport:'', nationality:'Malaysian', dob:'22 Sep 1997', gender:'Female', maritalStatus:'Married',
      email:'amira.sofea@mail.com', phone:'013-556 7742', address:'No. 8, Jalan Cempaka, 40200 Shah Alam',
      emergencyName:'Hafiz Sofea', emergencyRelation:'Husband', emergencyPhone:'012-221 3390',
      position:'Finance Intern', category:'Industrial', division:'Corporate Services', section:'Finance',
      sectionHead:'B. Section Head', supervisor:'Pending assignment', startDate:'01 Oct 2026', duration:'6 months',
      allowance:'RM 900.00', bank:'RHB Bank', account:'3011 9920 4418', accountName:'Amira Sofea', medical:'Fit',
      offer:'Issued', response:'Accepted', docs:'3 / 4 complete', status:'Documents Pending',
    },
    family:[
      { name:'Hafiz Sofea', relationship:'Husband', occupation:'Logistics Executive', phone:'012-221 3390', dependent:'Yes' },
      { name:'Siti Nurhaliza', relationship:'Mother', occupation:'Housewife', phone:'013-778 1120', dependent:'Yes' },
      { name:'Muhammad Irfan', relationship:'Child', occupation:'Kindergarten student', phone:'—', dependent:'Yes' },
    ],
    documents:[
      { name:'IC / NRIC', status:'Verified', updated:'18 Oct 2026', note:'Verified against SUMS identity service' },
      { name:'Marriage certificate', status:'Uploaded', updated:'21 Oct 2026', note:'Pending verification' },
      { name:'Diploma certificate', status:'Verified', updated:'19 Oct 2026', note:'Original sighted by HR' },
      { name:'Academic transcript', status:'Verified', updated:'19 Oct 2026', note:'Original sighted by HR' },
      { name:'Medical fitness report', status:'Missing', updated:'—', note:'Outstanding at HR review' },
    ],
    education:[
      { institution:'Universiti Teknologi MARA, Johor', qualification:'Diploma in Accounting', field:'Accounting', period:'2019 – 2022', result:'CGPA 3.28' },
    ],
    experience:[
      { employer:'Sime Darby Property', role:'Finance Intern', period:'Mar 2022 – Aug 2022', duties:'Prepared monthly reconciliations and vendor payment schedules.' },
    ],
    certifications:[
      { name:'Certified Accounting Technician', issuer:'MICPA', issued:'04 Sep 2022', expiry:'No expiry', credential:'CAT-2022-11882' },
    ],
    skills:[
      { name:'Accountancy (MYST)', level:'Intermediate', evidence:'Diploma and internship' },
      { name:'Microsoft Excel', level:'Advanced', evidence:'Finance internship' },
      { name:'Payroll Processing', level:'Basic', evidence:'Academic project' },
      { name:'SQL', level:'Basic', evidence:'Self-taught' },
    ],
    languages:[
      { language:'Malay', proficiency:'Native', certificate:'—' },
      { language:'English', proficiency:'Intermediate', certificate:'—' },
    ],
    references:[
      { name:'Cikgu Rohaiza', relationship:'Lecturer', organisation:'Universiti Teknologi MARA', position:'Course Coordinator', phone:'07-388 2000', email:'rohaiza@uitm.edu.my' },
      { name:'Syafiq Rahman', relationship:'Internship Supervisor', organisation:'Sime Darby Property', position:'Finance Manager', phone:'019-332 8801', email:'syafiq@simedarby.example' },
    ],
    preferences:[
      { item:'Preferred division', value:'Corporate Services', note:'Finance' },
      { item:'Preferred section', value:'Finance', note:'Accounts payable' },
      { item:'Preferred start date', value:'01 Oct 2026', note:'Confirmed by candidate' },
      { item:'Allowance preference', value:'RM 900.00 monthly', note:'Industrial trainee rate' },
      { item:'Work arrangement', value:'On-site, Shah Alam', note:'Close to home' },
    ],
    personality:{
      instrument:'TMS Trait Inventory · TI/RI/FI/AI', date:'16 Oct 2026', status:'Completed',
      result:'Recommended for Finance and Records track',
      note:'High diligence indicators. Suitable for accounts reconciliation duties.',
      scores:[ { trait:'Technical / Investigative (TI)', score:61 }, { trait:'Realistic (RI)', score:52 }, { trait:'Conventional (FI)', score:86 }, { trait:'Artistic / Investigative (AI)', score:47 } ],
    },
  },
  {
    id:'ONB-0249',
    reference:'2026-ECA313',
    general:{
      name:'Kevin Lau', nric:'010128-14-9017', passport:'K7654321', nationality:'Malaysian', dob:'28 Jan 2001', gender:'Male', maritalStatus:'Single',
      email:'kevin.lau@mail.com', phone:'019-881 4402', address:'No. 45, Jalan SS2/22, 47300 Petaling Jaya',
      emergencyName:'Peggy Lau', emergencyRelation:'Mother', emergencyPhone:'012-887 1200',
      position:'Cybersecurity Intern', category:'PROTÉGÉ', division:'Technology Services', section:'Cybersecurity',
      sectionHead:'C. Section Head', supervisor:'Pending assignment', startDate:'01 Dec 2026', duration:'6 months',
      allowance:'RM 1,410.00', bank:'Public Bank', account:'1145 2290 6631', accountName:'Kevin Lau Zhi Wei', medical:'Pending',
      offer:'Issued', response:'Amendment requested', docs:'Not started', status:'Offer Amendment',
    },
    family:[
      { name:'Peggy Lau', relationship:'Mother', occupation:'Admin Officer', phone:'012-887 1200', dependent:'Yes' },
      { name:'Vincent Lau', relationship:'Father', occupation:'Sales Manager', phone:'019-220 6674', dependent:'No' },
    ],
    documents:[
      { name:'IC / NRIC', status:'Verified', updated:'14 Oct 2026', note:'Verified against SUMS identity service' },
      { name:'Passport', status:'Uploaded', updated:'15 Oct 2026', note:'Pending verification' },
      { name:'Degree certificate', status:'Uploaded', updated:'15 Oct 2026', note:'Pending verification' },
      { name:'Academic transcript', status:'Missing', updated:'—', note:'Candidate requested amendment to transcript entry' },
      { name:'Medical fitness report', status:'Uploaded', updated:'16 Oct 2026', note:'Valid for 12 months' },
    ],
    education:[
      { institution:'Taylor’s University Lakeside Campus', qualification:'Bachelor of Information Technology (Security)', field:'Information Security', period:'2022 – 2025', result:'CGPA 3.18' },
      { institution:'SMK Bukit Heights, KL', qualification:'Sijil Pelajaran Malaysia', field:'Science', period:'2019 – 2020', result:'5A / 11A' },
    ],
    experience:[
      { employer:'Darknet Labs', role:'Security Research Assistant', period:'Feb 2025 – Jun 2025', duties:'Maintained vulnerability scanning scripts and lab environments.' },
    ],
    certifications:[
      { name:'CompTIA Security+', issuer:'CompTIA', issued:'09 Sep 2024', expiry:'No expiry', credential:'SEC-2024-661290' },
      { name:'TryHackMe Jr Penetration Tester', issuer:'TryHackMe', issued:'21 Jan 2024', expiry:'No expiry', credential:'THM-JPT-33910' },
      { name:'CEH (in progress)', issuer:'EC-Council', issued:'Expected Mar 2027', expiry:'—', credential:'—' },
    ],
    skills:[
      { name:'Penetration Testing', level:'Intermediate', evidence:'TryHackMe certification' },
      { name:'Network Security', level:'Advanced', evidence:'Security+ certification' },
      { name:'Python Scripting', level:'Intermediate', evidence:'Research assistant role' },
      { name:'Linux Administration', level:'Advanced', evidence:'Lab environments' },
      { name:'Cloud Security', level:'Basic', evidence:'Self-taught' },
    ],
    languages:[
      { language:'Malay', proficiency:'Fluent', certificate:'—' },
      { language:'English', proficiency:'Fluent', certificate:'TOEFL 105' },
      { language:'Mandarin', proficiency:'Fluent', certificate:'HSK 5' },
      { language:'Cantonese', proficiency:'Native', certificate:'—' },
    ],
    references:[
      { name:'Dr. Chin Wei Ren', relationship:'Lecturer', organisation:'Taylor’s University', position:'Security Programme Lead', phone:'03-5749 2211', email:'chinwr@taylors.edu.my' },
      { name:'Izzat Rahman', relationship:'Internship Supervisor', organisation:'Darknet Labs', position:'Lead Researcher', phone:'012-441 8890', email:'izzat@darknetlabs.example' },
    ],
    preferences:[
      { item:'Preferred division', value:'Technology Services', note:'Cybersecurity' },
      { item:'Preferred section', value:'Cybersecurity', note:'Incident response team' },
      { item:'Preferred start date', value:'01 Dec 2026', note:'Pending candidate confirmation' },
      { item:'Allowance preference', value:'RM 1,410.00 monthly', note:'PROTÉGÉ rate' },
      { item:'Work arrangement', value:'On-site, Cyberjaya', note:'Security lab access required' },
    ],
    personality:{
      instrument:'TMS Trait Inventory · TI/RI/FI/AI', date:'14 Oct 2026', status:'Completed',
      result:'Recommended for Technical and Investigative track',
      note:'Strong investigative profile. Report requires supervisor awareness for lab protocols.',
      scores:[ { trait:'Technical / Investigative (TI)', score:91 }, { trait:'Realistic (RI)', score:66 }, { trait:'Conventional (FI)', score:58 }, { trait:'Artistic / Investigative (AI)', score:53 } ],
    },
  },
]

export const onboardingPackTemplate = [
  { name:'Training Agreement', description:'Signed agreement covering training period, allowance terms and obligations.', status:'Not prepared' },
  { name:'Personal Data Protection Consent', description:'Consent for trainee personal data handling in TMS, SUMS and eTagMe.', status:'Not prepared' },
  { name:'Medical Cover & Emergency Information', description:'Medical cover enrolment details and emergency contact confirmation.', status:'Not prepared' },
]

export const attendanceSummaries = [
  { trainee:'Aina Binti Rahman', id:'TMS-PR-2026-0142', division:'CTD', present:20, incomplete:0, rate:96, supervisor:'Verified', allowance:'Eligible' },
  { trainee:'Daniel Anak Jantan', id:'TMS-IT-2026-0088', division:'Technology Services', present:21, incomplete:0, rate:98, supervisor:'Verified', allowance:'Eligible' },
  { trainee:'Farah Nadia', id:'TMS-PR-2026-0138', division:'Corporate Services', present:19, incomplete:1, rate:94, supervisor:'Pending verification', allowance:'Excluded until verified' },
  { trainee:'Jason Lee', id:'TMS-IT-2026-0091', division:'Technology Services', present:20, incomplete:2, rate:97, supervisor:'Pending verification', allowance:'Excluded until verified' },
  { trainee:'Nur Izzati', id:'TMS-PR-2026-0145', division:'Business Solutions', present:20, incomplete:0, rate:95, supervisor:'Verified', allowance:'Eligible' },
]

export const leaveRows = [
  { id:'LV-1042', trainee:'Aina Binti Rahman', type:'Annual Leave', period:'09 Oct 2026', days:'1.0', approver:'M. Supervisor', status:'Approved', bsms:'Synced' },
  { id:'LV-1041', trainee:'Daniel Anak Jantan', type:'Sick Leave', period:'07 Oct 2026', days:'1.0', approver:'N. Supervisor', status:'Approved', bsms:'Synced' },
  { id:'LV-1039', trainee:'Nur Izzati', type:'Examination Leave', period:'14–15 Oct 2026', days:'2.0', approver:'S. Supervisor', status:'Pending', bsms:'—' },
  { id:'LV-1034', trainee:'Farah Nadia', type:'Unrecorded Leave', period:'02 Oct 2026', days:'1.0', approver:'R. Supervisor', status:'Rejected', bsms:'—' },
]

export const claimRows = [
  { id:'CLM-0788', trainee:'Aina Binti Rahman', type:'Mileage', amount:86.40, eligible:86.40, submitted:'01 Oct 2026', route:'HR Review', validation:'Valid', status:'Pending HR Review', documents:'2 attachments', step:2 },
  { id:'CLM-0785', trainee:'Nur Izzati', type:'Travel Expenses', amount:318.00, eligible:300.00, submitted:'30 Sep 2026', route:'HR Review', validation:'Adjusted eligible amount', status:'Pending HR Review', documents:'3 attachments', step:2 },
  { id:'CLM-0779', trainee:'Daniel Anak Jantan', type:'Lodging', amount:180.00, eligible:180.00, submitted:'28 Sep 2026', route:'Direct to Supervisor', validation:'Valid', status:'Supervisor Review', documents:'1 attachment', step:3 },
  { id:'CLM-0771', trainee:'Farah Nadia', type:'Mileage', amount:64.80, eligible:64.80, submitted:'25 Sep 2026', route:'HR Review', validation:'Valid', status:'Forwarded to Supervisor', documents:'2 attachments', step:3 },
]

export const allowanceSources = [
  { id:'TMS-PR-2026-0142', trainee:'Aina Binti Rahman', division:'Corporate Transformation & Talent Development', contact:'012-338 9041', nric:'880101-14-5512', allowance:1600, npl:44, epf:136.00, socso:9.60, eis:4.80, pcb:0, employer:150.40, miscClaim:86.40, travel:0 },
  { id:'TMS-IT-2026-0088', trainee:'Daniel Anak Jantan', division:'Technology Services', contact:'013-902 4477', nric:'990318-08-1120', allowance:900, npl:0, epf:0, socso:0, eis:0, pcb:0, employer:0, miscClaim:180.00, travel:0 },
  { id:'TMS-PR-2026-0138', trainee:'Farah Nadia', division:'Corporate Services', contact:'019-441 7720', nric:'950622-10-3391', allowance:1600, npl:84, epf:136.00, socso:9.60, eis:4.80, pcb:96.00, employer:150.40, miscClaim:64.80, travel:0 },
  { id:'TMS-IT-2026-0091', trainee:'Jason Lee', division:'Technology Services', contact:'017-556 2234', nric:'970911-14-8823', allowance:900, npl:36, epf:0, socso:0, eis:0, pcb:0, employer:0, miscClaim:0, travel:0 },
  { id:'TMS-PR-2026-0145', trainee:'Nur Izzati', division:'Business Solutions', contact:'012-667 1188', nric:'960214-08-5561', allowance:1600, npl:54, epf:136.00, socso:9.60, eis:4.80, pcb:120.00, employer:150.40, miscClaim:0, travel:300.00 },
]

const cutOffRetrieved = ['division','contact','nric','allowance','npl','epf','socso','eis','employer']

const allowanceBatchSeed = [
  { id:'TMS-PR-2026-0142', category:'PROTÉGÉ', attendance:'Verified', included:true },
  { id:'TMS-IT-2026-0088', category:'Industrial', attendance:'Verified', included:true },
  { id:'TMS-PR-2026-0138', category:'PROTÉGÉ', attendance:'Pending', included:false },
  { id:'TMS-IT-2026-0091', category:'Industrial', attendance:'Pending', included:false },
  { id:'TMS-PR-2026-0145', category:'PROTÉGÉ', attendance:'Verified', included:true },
]

export const allowanceRows = allowanceSources.map(source => {
  const seed = allowanceBatchSeed.find(row => row.id === source.id)
  return {
    ...seed,
    trainee: source.trainee,
    values: Object.fromEntries(cutOffRetrieved.map(key => [key, source[key]])),
    retrieved: [...cutOffRetrieved],
  }
})

export const trainingChanges = [
  { id:'TPC-0208', trainee:'Farah Nadia', type:'Extension', currentEnd:'30 Nov 2026', approvedEnd:'31 Dec 2026', supervisor:'Approved', reason:'Project handover completion', status:'Awaiting HR Processing', step:4 },
  { id:'TPC-0204', trainee:'Daniel Anak Jantan', type:'Extension', currentEnd:'15 Feb 2027', approvedEnd:'15 Mar 2027', supervisor:'Approved', reason:'University placement adjustment', status:'Awaiting HR Processing', step:4 },
  { id:'TPC-0201', trainee:'Jason Lee', type:'Early Completion', currentEnd:'28 Feb 2027', approvedEnd:'—', supervisor:'Rejected', reason:'Requested early completion', status:'Rejected by Supervisor', step:2 },
  { id:'TPC-0198', trainee:'Aina Binti Rahman', type:'Early Completion', currentEnd:'31 Dec 2026', approvedEnd:'18 Dec 2026', supervisor:'Approved', reason:'Programme completion', status:'Completed', step:6 },
]

export const performanceRows = [
  { trainee:'Farah Nadia', end:'30 Nov 2026', self:'Completed', supervisor:'In Progress', score:'—', status:'Open' },
  { trainee:'Adrian Ting', end:'31 Oct 2026', self:'Completed', supervisor:'Completed', score:'84%', status:'Finalised' },
  { trainee:'Aina Binti Rahman', end:'31 Dec 2026', self:'Not Started', supervisor:'Not Started', score:'—', status:'Scheduled' },
  { trainee:'Nur Izzati', end:'14 Jan 2027', self:'Not Started', supervisor:'Not Started', score:'—', status:'Scheduled' },
]

export const quizRows = [
  { id:'QZ-2104', quiz:'Information Security Basics', trainee:'Daniel Anak Jantan', supervisor:'N. Supervisor', window:'04–11 Oct 2026', attempt:'1 / 2', score:'—', status:'Scheduled' },
  { id:'QZ-2098', quiz:'Project Delivery', trainee:'Aina Binti Rahman', supervisor:'M. Supervisor', window:'28 Sep–05 Oct 2026', attempt:'1 / 1', score:'78%', status:'Supervisor Review' },
  { id:'QZ-2088', quiz:'Workplace Conduct', trainee:'Nur Izzati', supervisor:'S. Supervisor', window:'20–27 Sep 2026', attempt:'1 / 2', score:'86%', status:'Completed' },
]

export const offboardingRows = [
  { id:'OFF-0115', trainee:'Adrian Ting', end:'31 Oct 2026', type:'Normal Completion', supervisor:'Cleared', access:'Review required', finalAllowance:'Pending', certificate:'Not ready', status:'HR Access Review', step:3 },
  { id:'OFF-0109', trainee:'Melissa Chong', end:'18 Oct 2026', type:'Normal Completion', supervisor:'Cleared', access:'Removed', finalAllowance:'Paid', certificate:'Ready to issue', status:'Certificate Review', step:7 },
]

export const documents = [
  { name:'Industrial Training Offer Letter', trainee:'Amira Sofea', process:'Onboarding', version:'Official v1', status:'Official', updated:'29 Sep 2026' },
  { name:'Personal Data Protection Consent', trainee:'Aina Binti Rahman', process:'Onboarding', version:'Official v1', status:'Official', updated:'01 Jul 2026' },
  { name:'Mileage Claim Supporting Receipt', trainee:'Aina Binti Rahman', process:'Claims', version:'Uploaded v1', status:'Submitted', updated:'01 Oct 2026' },
  { name:'Training Extension Supporting Letter', trainee:'Farah Nadia', process:'Training Period', version:'Approved v2', status:'Approved', updated:'30 Sep 2026' },
  { name:'Exit Declaration Form', trainee:'Adrian Ting', process:'Offboarding', version:'Draft v1', status:'Draft', updated:'02 Oct 2026' },
]

export const notifications = [
  { title:'2 training period changes are ready for HR processing', meta:'Today · 09:12', status:'New', module:'/training-period' },
  { title:'October attendance import completed from BSMS/eTagMe', meta:'Today · 08:45', status:'New', module:'/attendance' },
  { title:'2 claims require HR review', meta:'Yesterday · 16:30', status:'New', module:'/claims' },
  { title:'October allowance batch is ready for HR review', meta:'Yesterday · 10:05', status:'Read', module:'/allowance' },
]

export const initialUsers = [
  { id:'USR-001', name:'Emily Lim', username:'emilylim', role:'HR Admin', scope:'All CTD', status:'Active', source:'SUMS/LDAP', lastReview:'02 Oct 2026' },
  { id:'USR-002', name:'Amir Hakim', username:'amirh', role:'Supervisor', scope:'Digital Services · Assigned trainees', status:'Active', source:'SUMS/LDAP', lastReview:'22 Sep 2026' },
  { id:'USR-003', name:'Nadia Rahman', username:'nadiar', role:'Finance', scope:'Allowance Payment', status:'Active', source:'SUMS/LDAP', lastReview:'18 Sep 2026' },
  { id:'USR-004', name:'Kelvin Tan', username:'kelvint', role:'Section Head', scope:'Enterprise Apps', status:'Active', source:'SUMS/LDAP', lastReview:'15 Sep 2026' },
  { id:'USR-005', name:'Farah Yusuf', username:'farahy', role:'CTD Director', scope:'CTD', status:'Active', source:'SUMS/LDAP', lastReview:'10 Sep 2026' },
  { id:'USR-006', name:'System Maintainer', username:'tmsadmin', role:'System Administrator', scope:'System', status:'Suspended', source:'SUMS/LDAP', lastReview:'01 Oct 2026' },
]

export const initialAuditLogs = [
  { id:'AUD-0005', time:'02 Oct 2026, 10:54 AM', actor:'Emily Lim', role:'HR Admin', module:'Allowance', action:'Finalised monthly financial and attendance', record:'ALW-2026-09', result:'Success', details:'September 2026 allowance list finalised.' },
  { id:'AUD-0004', time:'02 Oct 2026, 10:31 AM', actor:'TMS Service', role:'System', module:'Attendance', action:'Imported monthly attendance', record:'ATT-2026-09', result:'Success', details:'BSMS/eTagMe monthly records received and checked.' },
  { id:'AUD-0003', time:'02 Oct 2026, 10:12 AM', actor:'Emily Lim', role:'HR Admin', module:'User Management', action:'Changed authorised scope', record:'USR-014', result:'Success', details:'Scope changed from Division A to All CTD.' },
  { id:'AUD-0002', time:'02 Oct 2026, 09:58 AM', actor:'Emily Lim', role:'HR Admin', module:'Claims', action:'Approved HR review', record:'CLM-0264', result:'Success', details:'Claim forwarded to Supervisor.' },
  { id:'AUD-0001', time:'02 Oct 2026, 09:42 AM', actor:'Emily Lim', role:'HR Admin', module:'Authentication', action:'Login', record:'SESSION-8841', result:'Success', details:'Authenticated through SAINS identity service.' },
]

export const divisionDistribution = [
  ['Technology Services', 13],
  ['Corporate Transformation & Talent Development', 9],
  ['Business Solutions', 8],
  ['Corporate Services', 7],
  ['Other divisions', 5],
]

export const intakeTrend = [6, 8, 5, 11, 7, 9]

/* ==================================================================== *
 * Corporate workspace data
 * Richer directory, department, supervisor, programme, task and
 * assessment records used by the executive dashboard and the
 * day-to-day HR modules.
 * ==================================================================== */

export const departments = [
  { id: 'DEP-01', code: 'TS', name: 'Technology Services', head: 'Kelvin Tan', trainees: 13, programs: 4, supervisors: 5, attendance: 97, completion: 88, performance: 86, budget: 'RM 268,400', status: 'Active' },
  { id: 'DEP-02', code: 'CTD', name: 'Corporate Transformation & Talent Development', head: 'Emily Lim', trainees: 9, programs: 3, supervisors: 3, attendance: 96, completion: 91, performance: 89, budget: 'RM 142,900', status: 'Active' },
  { id: 'DEP-03', code: 'BS', name: 'Business Solutions', head: 'Razali Osman', trainees: 8, programs: 3, supervisors: 3, attendance: 95, completion: 84, performance: 83, status: 'Active', budget: 'RM 119,600' },
  { id: 'DEP-04', code: 'CS', name: 'Corporate Services', head: 'Siti Nadhirah', trainees: 7, programs: 2, supervisors: 2, attendance: 94, completion: 79, performance: 81, budget: 'RM 96,200' },
  { id: 'DEP-05', code: 'GF', name: 'Group Finance & Treasury', head: 'Nadia Rahman', trainees: 5, programs: 1, supervisors: 2, attendance: 98, completion: 92, performance: 87, budget: 'RM 74,800' },
]

export const supervisors = [
  { id: 'SUP-01', name: 'Amir Hakim', department: 'Technology Services', role: 'Section Head', trainees: 6, email: 'amir.hakim@sains.com.my', phone: '03-8327 4410', attendanceCompliance: 98, avgPerformance: 88, lastReview: '22 Sep 2026', status: 'Active' },
  { id: 'SUP-02', name: 'Nurul Farida', department: 'Technology Services', role: 'Supervisor', trainees: 5, email: 'nurul.farida@sains.com.my', phone: '03-8327 4418', attendanceCompliance: 96, avgPerformance: 85, lastReview: '18 Sep 2026', status: 'Active' },
  { id: 'SUP-03', name: 'Kelvin Tan', department: 'Technology Services', role: 'Section Head', trainees: 4, email: 'kelvin.tan@sains.com.my', phone: '03-8327 4402', attendanceCompliance: 99, avgPerformance: 91, lastReview: '15 Sep 2026', status: 'Active' },
  { id: 'SUP-04', name: 'Rohana Idris', department: 'Business Solutions', role: 'Supervisor', trainees: 5, email: 'rohana.idris@sains.com.my', phone: '03-2148 2210', attendanceCompliance: 94, avgPerformance: 82, lastReview: '11 Sep 2026', status: 'Active' },
  { id: 'SUP-05', name: 'Hafiz Ramli', department: 'Corporate Services', role: 'Supervisor', trainees: 4, email: 'hafiz.ramli@sains.com.my', phone: '03-2718 3300', attendanceCompliance: 92, avgPerformance: 79, lastReview: '09 Sep 2026', status: 'Active' },
  { id: 'SUP-06', name: 'Priya Menon', department: 'Group Finance & Treasury', role: 'Supervisor', trainees: 5, email: 'priya.menon@sains.com.my', phone: '03-2174 8800', attendanceCompliance: 98, avgPerformance: 90, lastReview: '05 Sep 2026', status: 'Active' },
  { id: 'SUP-07', name: 'Zulkifli Ali', department: 'Corporate Transformation & Talent Development', role: 'Supervisor', trainees: 3, email: 'zulkifli.ali@sains.com.my', phone: '03-2167 1120', attendanceCompliance: 95, avgPerformance: 84, lastReview: '28 Sep 2026', status: 'Active' },
]

const directoryExtras = [
  {
    id: 'TMS-PR-2026-0151', name: 'Amira Sofea', category: 'PROTÉGÉ', division: 'Corporate Services', section: 'Finance',
    supervisor: 'Hafiz Ramli', status: 'Active', attendance: 95, allowance: 1380, performance: 88, rating: 'Exceeds expectations',
    start: '01 Oct 2026', end: '31 Mar 2027', program: 'Finance & Records Track', position: 'Finance Analyst Intern',
    email: 'amira.sofea@mail.com', phone: '013-556 7742', location: 'Shah Alam', nationality: 'Malaysian', dateOfBirth: '22 Sep 1997',
    attendanceBreakdown: { present: 21, late: 1, absent: 0, leave: 1 }, tasksDone: 7, tasksTotal: 9, assessmentsDone: 1, assessmentsTotal: 3, documents: 5,
  },
  {
    id: 'TMS-IT-2026-0095', name: 'Kevin Lau', category: 'Industrial', division: 'Technology Services', section: 'Cybersecurity',
    supervisor: 'Amir Hakim', status: 'On Leave', attendance: 91, allowance: 900, performance: 81, rating: 'Meets expectations',
    start: '01 Dec 2026', end: '30 May 2027', program: 'Cyber Security Track', position: 'Security Operations Intern',
    email: 'kevin.lau@mail.com', phone: '019-881 4402', location: 'Cyberjaya', nationality: 'Malaysian', dateOfBirth: '28 Jan 2001',
    attendanceBreakdown: { present: 18, late: 2, absent: 1, leave: 2 }, tasksDone: 3, tasksTotal: 8, assessmentsDone: 0, assessmentsTotal: 3, documents: 6,
  },
  {
    id: 'TMS-PR-2026-0156', name: 'Siti Hajar', category: 'Industrial', division: 'Technology Services', section: 'Application Development',
    supervisor: 'Nurul Farida', status: 'Active', attendance: 97, allowance: 900, performance: 92, rating: 'Outstanding',
    start: '01 Nov 2026', end: '30 Apr 2027', program: 'Software Engineering Track', position: 'Application Development Intern',
    email: 'sitihajar@mail.com', phone: '012-447 2291', location: 'Kuala Lumpur', nationality: 'Malaysian', dateOfBirth: '18 Mar 1995',
    attendanceBreakdown: { present: 22, late: 0, absent: 0, leave: 1 }, tasksDone: 5, tasksTotal: 8, assessmentsDone: 1, assessmentsTotal: 3, documents: 4,
  },
  {
    id: 'TMS-PR-2026-0159', name: 'Marcus Wong', category: 'PROTÉGÉ', division: 'Business Solutions', section: 'Product Management',
    supervisor: 'Rohana Idris', status: 'Active', attendance: 94, allowance: 1380, performance: 85, rating: 'Exceeds expectations',
    start: '15 Nov 2026', end: '14 Apr 2027', program: 'Product & Client Track', position: 'Product Management Intern',
    email: 'marcus.wong@mail.com', phone: '017-556 2234', location: 'Kuala Lumpur', nationality: 'Malaysian', dateOfBirth: '05 Jul 2000',
    attendanceBreakdown: { present: 20, late: 1, absent: 1, leave: 1 }, tasksDone: 4, tasksTotal: 7, assessmentsDone: 1, assessmentsTotal: 2, documents: 6,
  },
  {
    id: 'TMS-IT-2026-0062', name: 'Melissa Chong', category: 'PROTÉGÉ', division: 'Group Finance & Treasury', section: 'Treasury Operations',
    supervisor: 'Priya Menon', status: 'Completed', attendance: 98, allowance: 1410, performance: 90, rating: 'Outstanding',
    start: '01 Mar 2026', end: '31 Aug 2026', program: 'Treasury & Controls Track', position: 'Treasury Analyst Intern',
    email: 'melissa.chong@mail.com', phone: '012-881 3320', location: 'Kuala Lumpur', nationality: 'Malaysian', dateOfBirth: '11 Feb 1999',
    attendanceBreakdown: { present: 22, late: 0, absent: 0, leave: 0 }, tasksDone: 12, tasksTotal: 12, assessmentsDone: 3, assessmentsTotal: 3, documents: 8,
  },
  {
    id: 'TMS-IT-2026-0048', name: 'Aiman Hakim', category: 'Industrial', division: 'Technology Services', section: 'Infrastructure',
    supervisor: 'Kelvin Tan', status: 'Inactive', attendance: 76, allowance: 900, performance: 68, rating: 'Needs improvement',
    start: '01 Feb 2026', end: '01 Aug 2026', program: 'Infrastructure Operations Track', position: 'Infrastructure Support Intern',
    email: 'aiman.hakim@mail.com', phone: '019-330 7712', location: 'Cyberjaya', nationality: 'Malaysian', dateOfBirth: '09 Jun 1998',
    attendanceBreakdown: { present: 15, late: 3, absent: 3, leave: 1 }, tasksDone: 4, tasksTotal: 10, assessmentsDone: 1, assessmentsTotal: 3, documents: 3,
  },
]

const directoryBaseExtras = {
  'TMS-PR-2026-0142': { email: 'aina.rahman@mail.com', phone: '012-338 9041', location: 'Kuala Lumpur', nationality: 'Malaysian', dateOfBirth: '01 Jan 1988', program: 'Leadership Development Track', position: 'Talent Development Intern', performance: 89, rating: 'Exceeds expectations', attendanceBreakdown: { present: 21, late: 1, absent: 0, leave: 0 }, tasksDone: 8, tasksTotal: 10, assessmentsDone: 2, assessmentsTotal: 3, documents: 7 },
  'TMS-IT-2026-0088': { email: 'daniel.jantan@mail.com', phone: '013-902 4477', location: 'Cyberjaya', nationality: 'Malaysian', dateOfBirth: '18 Mar 1999', program: 'Software Engineering Track', position: 'Application Development Intern', performance: 93, rating: 'Outstanding', attendanceBreakdown: { present: 22, late: 0, absent: 0, leave: 0 }, tasksDone: 9, tasksTotal: 10, assessmentsDone: 2, assessmentsTotal: 3, documents: 6 },
  'TMS-PR-2026-0138': { email: 'farah.nadia@mail.com', phone: '019-441 7720', location: 'Shah Alam', nationality: 'Malaysian', dateOfBirth: '22 Jun 1995', program: 'Finance & Records Track', position: 'Finance Intern', performance: 86, rating: 'Exceeds expectations', attendanceBreakdown: { present: 20, late: 1, absent: 1, leave: 0 }, tasksDone: 6, tasksTotal: 8, assessmentsDone: 1, assessmentsTotal: 3, documents: 5 },
  'TMS-IT-2026-0091': { email: 'jason.lee@mail.com', phone: '017-556 2234', location: 'Cyberjaya', nationality: 'Malaysian', dateOfBirth: '11 Sep 1997', program: 'Infrastructure Operations Track', position: 'Infrastructure Intern', performance: 84, rating: 'Meets expectations', attendanceBreakdown: { present: 21, late: 0, absent: 0, leave: 1 }, tasksDone: 5, tasksTotal: 9, assessmentsDone: 1, assessmentsTotal: 3, documents: 5 },
  'TMS-PR-2026-0145': { email: 'nur.izzati@mail.com', phone: '012-667 1188', location: 'Kuala Lumpur', nationality: 'Malaysian', dateOfBirth: '14 Feb 1996', program: 'Project Delivery Track', position: 'Project Delivery Intern', performance: 87, rating: 'Exceeds expectations', attendanceBreakdown: { present: 21, late: 1, absent: 0, leave: 0 }, tasksDone: 7, tasksTotal: 9, assessmentsDone: 1, assessmentsTotal: 3, documents: 6 },
  'TMS-IT-2026-0079': { email: 'adrian.ting@mail.com', phone: '018-224 6691', location: 'Shah Alam', nationality: 'Malaysian', dateOfBirth: '30 Apr 1998', program: 'Procurement Track', position: 'Procurement Intern', performance: 83, rating: 'Meets expectations', attendanceBreakdown: { present: 21, late: 0, absent: 0, leave: 1 }, tasksDone: 10, tasksTotal: 10, assessmentsDone: 2, assessmentsTotal: 2, documents: 7 },
}

export const traineeDirectory = [
  ...trainees.map(trainee => ({ ...trainee, ...directoryBaseExtras[trainee.id] })),
  ...directoryExtras,
]

export const trainingPrograms = [
  { id: 'PRG-01', code: 'TS-SE-26', name: 'Software Engineering Track', category: 'Industrial', department: 'Technology Services', duration: '6 months', seats: 20, enrolled: 14, startDate: '01 Nov 2026', endDate: '30 Apr 2027', coordinator: 'Amir Hakim', completionRate: 62, status: 'Active' },
  { id: 'PRG-02', code: 'TS-CS-26', name: 'Cyber Security Track', category: 'Industrial', department: 'Technology Services', duration: '6 months', seats: 12, enrolled: 9, startDate: '01 Dec 2026', endDate: '30 May 2027', coordinator: 'Nurul Farida', completionRate: 48, status: 'Active' },
  { id: 'PRG-03', code: 'TS-IN-26', name: 'Infrastructure Operations Track', category: 'Industrial', department: 'Technology Services', duration: '6 months', seats: 10, enrolled: 6, startDate: '01 Sep 2026', endDate: '28 Feb 2027', coordinator: 'Kelvin Tan', completionRate: 81, status: 'Active' },
  { id: 'PRG-04', code: 'BS-PC-26', name: 'Product & Client Track', category: 'PROTÉGÉ', department: 'Business Solutions', duration: '6 months', seats: 12, enrolled: 8, startDate: '15 Nov 2026', endDate: '14 Apr 2027', coordinator: 'Rohana Idris', completionRate: 55, status: 'Active' },
  { id: 'PRG-05', code: 'CTD-LD-26', name: 'Leadership Development Track', category: 'PROTÉGÉ', department: 'Corporate Transformation & Talent Development', duration: '6 months', seats: 10, enrolled: 9, startDate: '01 Jul 2026', endDate: '31 Dec 2026', coordinator: 'Zulkifli Ali', completionRate: 94, status: 'Active' },
  { id: 'PRG-06', code: 'GF-TR-26', name: 'Treasury & Controls Track', category: 'PROTÉGÉ', department: 'Group Finance & Treasury', duration: '6 months', seats: 8, enrolled: 5, startDate: '01 Mar 2026', endDate: '31 Aug 2026', coordinator: 'Priya Menon', completionRate: 100, status: 'Completed' },
]

export const taskRecords = [
  { id: 'TSK-4821', title: 'Complete monthly vendor reconciliation pack', trainee: 'Farah Nadia', traineeId: 'TMS-PR-2026-0138', supervisor: 'Hafiz Ramli', dueDate: '12 Oct 2026', priority: 'High', progress: 65, status: 'In Progress', module: 'Allowance' },
  { id: 'TSK-4818', title: 'Document REST API integration tests', trainee: 'Daniel Anak Jantan', traineeId: 'TMS-IT-2026-0088', supervisor: 'Nurul Farida', dueDate: '15 Oct 2026', priority: 'Medium', progress: 80, status: 'In Progress', module: 'Technical' },
  { id: 'TSK-4814', title: 'Prepare steering committee status report', trainee: 'Nur Izzati', traineeId: 'TMS-PR-2026-0145', supervisor: 'Rohana Idris', dueDate: '08 Oct 2026', priority: 'High', progress: 100, status: 'Under Review', module: 'Project Delivery' },
  { id: 'TSK-4809', title: 'Review data retention policy extract', trainee: 'Aina Binti Rahman', traineeId: 'TMS-PR-2026-0142', supervisor: 'Zulkifli Ali', dueDate: '20 Oct 2026', priority: 'Low', progress: 45, status: 'In Progress', module: 'Compliance' },
  { id: 'TSK-4802', title: 'Submit penetration test findings', trainee: 'Kevin Lau', traineeId: 'TMS-IT-2026-0095', supervisor: 'Amir Hakim', dueDate: '05 Oct 2026', priority: 'High', progress: 100, status: 'Under Review', module: 'Technical' },
  { id: 'TSK-4798', title: 'Update onboarding knowledge base article', trainee: 'Siti Hajar', traineeId: 'TMS-PR-2026-0156', supervisor: 'Nurul Farida', dueDate: '25 Oct 2026', priority: 'Medium', progress: 0, status: 'Not Started', module: 'Documentation' },
  { id: 'TSK-4790', title: 'Facilitate client discovery workshop', trainee: 'Marcus Wong', traineeId: 'TMS-PR-2026-0159', supervisor: 'Rohana Idris', dueDate: '18 Oct 2026', priority: 'Medium', progress: 90, status: 'In Progress', module: 'Soft Skills' },
  { id: 'TSK-4784', title: 'Complete month-end bank reconciliation', trainee: 'Amira Sofea', traineeId: 'TMS-PR-2026-0151', supervisor: 'Hafiz Ramli', dueDate: '30 Oct 2026', priority: 'Low', progress: 100, status: 'Completed', module: 'Allowance' },
  { id: 'TSK-4776', title: 'Document network topology handover', trainee: 'Jason Lee', traineeId: 'TMS-IT-2026-0091', supervisor: 'Kelvin Tan', dueDate: '10 Oct 2026', priority: 'Medium', progress: 100, status: 'Completed', module: 'Technical' },
  { id: 'TSK-4769', title: 'Prepare quarterly compliance self-assessment', trainee: 'Aina Binti Rahman', traineeId: 'TMS-PR-2026-0142', supervisor: 'Zulkifli Ali', dueDate: '02 Oct 2026', priority: 'Low', progress: 30, status: 'Overdue', module: 'Compliance' },
]

export const assessmentRecords = [
  { id: 'ASM-2201', name: 'Mid-training Supervisor Review', trainee: 'Daniel Anak Jantan', traineeId: 'TMS-IT-2026-0088', evaluator: 'Nurul Farida', date: '28 Sep 2026', score: 91, rating: 'Outstanding', status: 'Finalised', comments: 'Consistently delivers above scope. Ready for stretch assignment in API design.' },
  { id: 'ASM-2196', name: 'End-of-Programme Assessment', trainee: 'Melissa Chong', traineeId: 'TMS-IT-2026-0062', evaluator: 'Priya Menon', date: '22 Aug 2026', score: 90, rating: 'Outstanding', status: 'Finalised', comments: 'Strong control discipline and clear audit-ready documentation.' },
  { id: 'ASM-2189', name: 'Workplace Conduct Quiz', trainee: 'Nur Izzati', traineeId: 'TMS-PR-2026-0145', evaluator: 'Rohana Idris', date: '24 Sep 2026', score: 86, rating: 'Exceeds expectations', status: 'Finalised', comments: 'Clear understanding of conduct expectations; strong written responses.' },
  { id: 'ASM-2184', name: 'Information Security Basics', trainee: 'Daniel Anak Jantan', traineeId: 'TMS-IT-2026-0088', evaluator: 'Nurul Farida', date: '11 Oct 2026', score: null, rating: null, status: 'Under Review', comments: 'Awaiting supervisor marking of two scenario questions.' },
  { id: 'ASM-2178', name: 'End-of-Programme Assessment', trainee: 'Adrian Ting', traineeId: 'TMS-IT-2026-0079', evaluator: 'Hafiz Ramli', date: '01 Oct 2026', score: 84, rating: 'Meets expectations', status: 'Finalised', comments: 'Reliable procurement cycle ownership with minor documentation gaps.' },
  { id: 'ASM-2172', name: 'Self Assessment', trainee: 'Farah Nadia', traineeId: 'TMS-PR-2026-0138', evaluator: 'Farah Nadia', date: '15 Oct 2026', score: null, rating: null, status: 'Pending', comments: 'Awaiting supervisor confirmation before release.' },
  { id: 'ASM-2165', name: 'Technical Aptitude Test', trainee: 'Kevin Lau', traineeId: 'TMS-IT-2026-0095', evaluator: 'Amir Hakim', date: '06 Oct 2026', score: 78, rating: 'Meets expectations', status: 'Finalised', comments: 'Good lab discipline; needs further depth in network internals.' },
  { id: 'ASM-2159', name: 'Client Handling Assessment', trainee: 'Marcus Wong', traineeId: 'TMS-PR-2026-0159', evaluator: 'Rohana Idris', date: '02 Oct 2026', score: null, rating: null, status: 'Scheduled', comments: 'Scheduled after mid-programme checkpoint.' },
]

const ATTENDANCE_WEIGHTED = [
  ['TMS-PR-2026-0142', 96], ['TMS-IT-2026-0088', 98], ['TMS-PR-2026-0138', 94], ['TMS-IT-2026-0091', 97],
  ['TMS-PR-2026-0145', 95], ['TMS-IT-2026-0079', 96], ['TMS-PR-2026-0151', 95], ['TMS-IT-2026-0095', 91],
  ['TMS-PR-2026-0156', 97], ['TMS-PR-2026-0159', 94], ['TMS-IT-2026-0062', 98], ['TMS-IT-2026-0048', 76],
]

function hashSeed(value) {
  return String(value).split('').reduce((total, character) => ((total << 5) - total + character.charCodeAt(0)) | 0, 7)
}

function dayStatus(seed, dayIndex, rate) {
  const value = Math.abs((seed * 31 + dayIndex * 17) % 1000) / 10
  const absentLimit = 100 - rate
  if (value < rate - 6) return 'Late'
  if (value < rate) return 'Present'
  if (value < rate + Math.abs(100 - rate - 4)) return 'Leave'
  return 'Absent'
}

export function buildAttendanceMonth(traineeId, year = 2026, month = 9) {
  const rate = ATTENDANCE_WEIGHTED.find(entry => entry[0] === traineeId)?.[1] ?? 92
  const seed = hashSeed(traineeId)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const records = []
  for (let day = 1; day <= daysInMonth; day += 1) {
    const weekday = new Date(year, month, day).getDay()
    if (weekday === 0) { records.push({ day, date: `${day} ${monthLabel(month)} ${year}`, status: 'Rest Day', weekday }); continue }
    const status = dayStatus(seed, day, rate)
    records.push({ day, date: `${day} ${monthLabel(month)} ${year}`, status, weekday })
  }
  return records
}

export function monthLabel(monthIndex) {
  return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][monthIndex]
}

export const attendanceTrend = [
  { label: 'May', present: 92, absent: 3, late: 3, leave: 2 },
  { label: 'Jun', present: 93, absent: 2, late: 3, leave: 2 },
  { label: 'Jul', present: 94, absent: 3, late: 2, leave: 1 },
  { label: 'Aug', present: 92, absent: 4, late: 3, leave: 1 },
  { label: 'Sep', present: 95, absent: 2, late: 2, leave: 1 },
  { label: 'Oct', present: 96, absent: 2, late: 1, leave: 1 },
]

export const completionTrend = [
  { label: 'May', completed: 4, inProgress: 26 },
  { label: 'Jun', completed: 5, inProgress: 27 },
  { label: 'Jul', completed: 6, inProgress: 27 },
  { label: 'Aug', completed: 7, inProgress: 26 },
  { label: 'Sep', completed: 9, inProgress: 25 },
  { label: 'Oct', completed: 11, inProgress: 24 },
]

export const statusDistribution = [
  { label: 'Active', value: 24 },
  { label: 'On Leave', value: 4 },
  { label: 'Completed', value: 9 },
  { label: 'Inactive', value: 3 },
  { label: 'Terminated', value: 2 },
]

export const performanceDistribution = [
  { label: 'Below 60', value: 2 },
  { label: '60–69', value: 4 },
  { label: '70–79', value: 7 },
  { label: '80–89', value: 15 },
  { label: '90–100', value: 14 },
]

export const traineeActivity = [
  { date: '02 Oct 2026, 10:54 AM', title: 'Allowance list finalised', detail: 'September 2026 batch released for payment processing.', actor: 'Emily Lim', type: 'allowance' },
  { date: '01 Oct 2026, 04:12 PM', title: 'Profile updated', detail: 'Placement details amended by HR after supervisor confirmation.', actor: 'Emily Lim', type: 'profile' },
  { date: '29 Sep 2026, 11:05 AM', title: 'Assessment published', detail: 'Mid-training supervisor review released to the trainee.', actor: 'Nurul Farida', type: 'assessment' },
  { date: '26 Sep 2026, 09:30 AM', title: 'Task completed', detail: 'Documented REST API integration tests marked complete.', actor: 'Daniel Anak Jantan', type: 'task' },
  { date: '24 Sep 2026, 03:45 PM', title: 'Leave approved', detail: 'Annual leave for 09 Oct 2026 approved and synced to BSMS.', actor: 'M. Supervisor', type: 'leave' },
  { date: '21 Sep 2026, 10:20 AM', title: 'Document uploaded', detail: 'Updated medical fitness report attached to the trainee record.', actor: 'Trainee', type: 'document' },
  { date: '18 Sep 2026, 01:15 PM', title: 'Attendance verified', detail: 'September 2026 monthly attendance verified by supervisor.', actor: 'M. Supervisor', type: 'attendance' },
]

export const traineeDocuments = [
  { name: 'Industrial Training Offer Letter', type: 'Offer', version: 'Official v1', status: 'Official', updated: '28 Jul 2026' },
  { name: 'Personal Data Protection Consent', type: 'Consent', version: 'Official v1', status: 'Official', updated: '01 Jul 2026' },
  { name: 'Medical Fitness Report', type: 'Medical', version: 'Uploaded v2', status: 'Verified', updated: '14 Sep 2026' },
  { name: 'Mileage Claim Supporting Receipt', type: 'Claim', version: 'Uploaded v1', status: 'Submitted', updated: '01 Oct 2026' },
  { name: 'Training Agreement', type: 'Agreement', version: 'Signed v1', status: 'Official', updated: '01 Jul 2026' },
  { name: 'Mid-Training Supervisor Review', type: 'Assessment', version: 'Draft v2', status: 'Draft', updated: '29 Sep 2026' },
]
