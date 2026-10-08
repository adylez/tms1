import React, { useState } from 'react'
import { Card, StatCard, SectionHeader, Badge } from '../components/UI'
import { attendanceByMonth } from '../mockData'

const monthOptions = ['October 2026', 'September 2026']
const toMinutes = (t) => t.split(':').reduce((acc, part) => acc * 60 + Number(part), 0)
const workMinutes = (r) => (r.out === '—' ? 0 : toMinutes(r.out) - toMinutes(r.in))
const formatHours = (mins) => `${Math.floor(mins / 60)}h ${mins % 60}m`

export default function Attendance({ persona }) {
  const [month, setMonth] = useState(monthOptions[0])
  const rows = attendanceByMonth[month]
  const presentDays = rows.filter(r => r.status !== 'Incomplete').length
  const incomplete = rows.filter(r => r.status === 'Incomplete').length
  const totalMinutes = rows.reduce((sum, r) => sum + workMinutes(r), 0)
  return (
    <div>
      <div className="stats-grid three">
        <StatCard label="Attendance Rate" value={`${persona.attendanceRate}%`} helper="Current month" />
        <StatCard label="Present" value={`${presentDays} days`} helper={month} />
        <StatCard label="Incomplete" value={incomplete ? `${incomplete} record` : '0 records'} helper={month} />
      </div>
      <Card className="mt-card">
        <SectionHeader title={month} description="Daily attendance record" action={<select className="compact-select" value={month} onChange={(e) => setMonth(e.target.value)}>{monthOptions.map(m => <option key={m}>{m}</option>)}</select>} />
        <div className="table-wrap">
          <table>
            <thead><tr><th>Date</th><th>Time In</th><th>Time Out</th><th>Work Hours</th><th>Status</th></tr></thead>
            <tbody>{rows.map(r => <tr key={r.date}><td>{r.date}</td><td>{r.in}</td><td>{r.out}</td><td>{r.out === '—' ? '—' : formatHours(workMinutes(r))}</td><td><Badge tone={r.status === 'Verified' ? 'success' : r.status === 'Incomplete' ? 'warning' : 'neutral'}>{r.status}</Badge></td></tr>)}</tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
