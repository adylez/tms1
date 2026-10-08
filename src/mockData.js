export const personas = {
  protege: {
    key: 'protege',
    label: 'PROTÉGÉ',
    name: 'Aina Binti Rahman',
    traineeId: 'TMS-PR-2026-0142',
    category: 'PROTÉGÉ',
    division: 'Corporate Transformation & Talent Development',
    section: 'Talent Development',
    supervisor: 'Lai Chee Kian',
    startDate: '1 Jul 2026',
    endDate: '31 Dec 2026',
    totalDays: 184,
    daysRemaining: 74,
    attendanceRate: 96,
    allowanceEstimate: 1420,
    leaveBalances: {
      annual: 8,
      expiringAnnual: 2,
      unrecorded: 5,
    },
  },
  industrial: {
    key: 'industrial',
    label: 'Industrial Trainee',
    name: 'Daniel Anak Jantan',
    traineeId: 'TMS-IT-2026-0088',
    category: 'Industrial',
    division: 'Technology Services',
    section: 'Application Development',
    supervisor: 'Lai Chee Kian',
    startDate: '07 Sept 2026',
    endDate: '06 Mar 2027',
    totalDays: 181,
    daysRemaining: 136,
    attendanceRate: 98,
    allowanceEstimate: 900,
    leaveBalances: null,
  },
}

export const protegeLeaveTypes = [
  'Annual Leave',
  'Compassionate - Death',
  'Compassionate - Serious Illness',
  'Examination Leave',
  'Leave Without Pay',
  'Paternity Leave',
  'Recall Leave',
  'Sick Leave - Hospitalization',
  'Sick Leave - Non-Hospitalization',
  'Special Leave - Marriage Leave',
  'Unrecorded Leave',
]

export const industrialLeaveTypes = ['Sick Leave']

export const protegeClaimTypes = [
  'Travel Expenses',
  'Mileage',
  'Sustenance',
  'Hotel Accommodation',
  'Lodging',
]

export const industrialClaimTypes = ['Mileage', 'Sustenance', 'Lodging', 'Laundry']

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = (n) => String(n).padStart(2, '0')

function buildMonthRows(year, monthIndex, statusForDay) {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const rows = []
  for (let day = daysInMonth; day >= 1; day--) {
    const weekday = new Date(year, monthIndex, day).getDay()
    if (weekday === 0 || weekday === 6) continue
    const status = statusForDay(day)
    const inMin = 8 * 60 + ((day * 7) % 25)
    const outMin = 17 * 60 + 30 + ((day * 11) % 25)
    rows.push({
      date: `${pad(day)} ${monthNames[monthIndex]} ${year}`,
      in: `${pad(Math.floor(inMin / 60))}:${pad(inMin % 60)}`,
      out: status === 'Incomplete' ? '—' : `${pad(Math.floor(outMin / 60))}:${pad(outMin % 60)}`,
      status,
    })
  }
  return rows
}

export const attendanceByMonth = {
  'October 2026': buildMonthRows(2026, 9, (day) => (day <= 2 ? 'Verified' : 'Present')),
  'September 2026': buildMonthRows(2026, 8, (day) => (day === 15 ? 'Incomplete' : day <= 12 ? 'Verified' : 'Present')),
}

export const allowanceDetails = {
  protege: {
    base: 1500,
    currentMonth: 'October 2026',
    workingDays: 22,
    daysPresent: 18,
    deductions: [
      { label: 'Statutory contributions', amount: 60 },
      { label: 'Other deductions / adjustments', amount: 20 },
    ],
    history: [
      { month: 'September 2026', gross: 1500, deductions: 20, net: 1480 },
      { month: 'August 2026', gross: 1500, deductions: 80, net: 1420 },
    ],
  },
  industrial: {
    base: 900,
    currentMonth: 'October 2026',
    flat: true,
    deductions: [],
    history: [
      { month: 'September 2026', gross: 900, deductions: 0, net: 900 },
      { month: 'August 2026', gross: 900, deductions: 0, net: 900 },
    ],
  },
}

export const performanceCriteria = [
  { name: 'Job Knowledge & Learning', hint: 'Application of job knowledge and progress in new learning.' },
  { name: 'Quality of Work', hint: 'Accuracy, completeness and consistency of delivered work.' },
  { name: 'Learning & Adaptability', hint: 'How quickly you pick up new tasks and adapt to change.' },
  { name: 'Initiative & Problem Solving', hint: 'Taking ownership and proposing solutions without being asked.' },
  { name: 'Communication Skills', hint: 'Clarity and effectiveness of verbal and written communication.' },
  { name: 'Teamwork & Cooperation', hint: 'Working effectively with colleagues and supporting the team.' },
  { name: 'Discipline & Responsibility', hint: 'Punctuality, reliability and following through on commitments.' },
  { name: 'Work Attitude & Professionalism', hint: 'Conduct, etiquette and alignment with company values.' },
  { name: 'Achievement of Training Objectives', hint: 'Progress against the objectives of your training programme.' },
]

export const notificationRows = [
  { title: 'Leave application submitted', meta: 'Today · 09:20', status: 'New', module: '/leave' },
  { title: 'Monthly attendance ready', meta: 'Yesterday', status: 'New', module: '/attendance' },
  { title: 'Quiz available', meta: 'Due 20 Oct', status: 'New', module: '/quiz' },
  { title: 'September payslip published', meta: '30 Sep', status: 'Read', module: '/allowance' },
]
