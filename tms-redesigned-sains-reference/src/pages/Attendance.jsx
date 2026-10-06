import React, { useMemo, useState } from 'react'
import { BarChart, ChartFrame, DonutChart, Legend } from '../components/Charts'
import {
  Avatar, Badge, Button, Card, CardHeader, DataTable, EmptyState, Field, FlowTracker, Notice, PageHeader, PrimaryButton,
  SearchInput, SelectInput, StatCard, StatusBadge,
} from '../components/UI'
import { attendanceFlow } from '../flows'
import { attendanceSummaries, attendanceTrend, buildAttendanceMonth, monthLabel, traineeDirectory } from '../mockData'
import { useApp } from '../context/AppContext'

const MONTHS = ['September 2026', 'October 2026', 'November 2026']
const MONTH_INDEX = { 'September 2026': 8, 'October 2026': 9, 'November 2026': 10 }

const STATUS_CLASS = {
  Present: 'calendar-present',
  Late: 'calendar-late',
  Absent: 'calendar-absent',
  Leave: 'calendar-leave',
  'Rest Day': 'calendar-rest',
}
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function AttendanceCalendar({ records, month }) {
  if (!records.length) {
    return <EmptyState compact icon="calendar" title="No records for this month" body="Attendance is imported monthly from BSMS / eTagMe." />
  }
  const leading = (records[0].weekday + 6) % 7
  const cells = [...Array.from({ length: leading }, () => null), ...records]
  const today = new Date()
  const selectedMonthIndex = MONTH_INDEX[month]
  const todayDay = today.getFullYear() === 2026 && today.getMonth() === selectedMonthIndex ? today.getDate() : null

  return (
    <div>
      <ul className="legend-inline" style={{ marginBottom: 14 }}>
        <li><span className="calendar-day-status calendar-present">Present</span></li>
        <li><span className="calendar-day-status calendar-late">Late</span></li>
        <li><span className="calendar-day-status calendar-leave">Leave</span></li>
        <li><span className="calendar-day-status calendar-absent">Absent</span></li>
        <li><span className="calendar-day-status calendar-rest">Rest day</span></li>
      </ul>
      <div className="calendar">
        <div className="calendar-head">{WEEKDAYS.map(day => <span key={day}>{day}</span>)}</div>
        <div className="calendar-grid">
          {cells.map((record, index) => {
            if (!record) return <div className="calendar-day blank" key={`blank-${index}`} />
            return (
              <div className={`calendar-day ${record.day === todayDay ? 'today' : ''} ${record.status === 'Rest Day' ? 'rest' : ''}`} key={record.day}>
                <span className="calendar-day-number">{record.day}</span>
                <span className={`calendar-day-status ${STATUS_CLASS[record.status]}`}>{record.status}</span>
                {record.status !== 'Rest Day' && record.status !== 'Present' && <span className="calendar-day-note">{record.status === 'Late' ? '09:12' : record.status === 'Leave' ? 'Approved' : 'No record'}</span>}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Attendance() {
  const { notify } = useApp()
  const [month, setMonth] = useState('October 2026')
  const [traineeId, setTraineeId] = useState(attendanceSummaries[0].id)
  const [query, setQuery] = useState('')

  const monthIndex = MONTH_INDEX[month]
  const records = useMemo(() => buildAttendanceMonth(traineeId, 2026, monthIndex), [traineeId, monthIndex])
  const summaryRow = attendanceSummaries.find(entry => entry.id === traineeId)
  const trainee = traineeDirectory.find(entry => entry.id === traineeId)

  const tally = useMemo(() => records.reduce((acc, record) => {
    if (acc[record.status] != null) acc[record.status] += 1
    return acc
  }, { Present: 0, Late: 0, Absent: 0, Leave: 0, 'Rest Day': 0 }), [records])

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return attendanceSummaries.filter(row => !needle || `${row.trainee} ${row.id} ${row.division}`.toLowerCase().includes(needle))
  }, [query])

  const verified = attendanceSummaries.filter(row => row.supervisor === 'Verified').length
  const rate = summaryRow?.rate ?? trainee?.attendance ?? 0

  return (
    <>
      <PageHeader
        eyebrow="Updated BPMN · Attendance"
        title="Monthly attendance"
        description="TMS requests attendance from BSMS / eTagMe, checks completeness and issues the monthly summary for supervisor verification. HR monitors the flow."
        actions={
          <>
            <SelectInput aria-label="Select month" value={month} onChange={event => setMonth(event.target.value)} style={{ width: 190 }}>
              {MONTHS.map(value => <option key={value}>{value}</option>)}
            </SelectInput>
            <Button icon="download" onClick={() => notify(`${month} attendance exported`, { tone: 'info' })}>Export</Button>
            <PrimaryButton icon="refresh" onClick={() => notify('Attendance import requested from BSMS / eTagMe')}>Request import</PrimaryButton>
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Attendance rate" value={`${rate}%`} icon="calendar-check" tone="success" helper={month} trend="1.8%" />
        <StatCard label="Verified by supervisor" value={`${verified}/${attendanceSummaries.length}`} icon="check-circle" tone="info" helper="Eligible for allowance batch" />
        <StatCard label="Pending verification" value={attendanceSummaries.length - verified} icon="clock" tone="warning" helper="Excluded until verified" />
        <StatCard label="Source system" value="BSMS" icon="database" helper="eTagMe monthly integration" />
      </div>

      <Card>
        <CardHeader title="Attendance process" description="HR has no approval action in the updated attendance BPMN." icon="activity" actions={<Badge tone="neutral">Monitor only</Badge>} />
        <FlowTracker steps={attendanceFlow} current={5} compact />
      </Card>

      <div className="grid-1-2">
        <Card cardFlush>
          <div style={{ padding: '18px 18px 0' }}>
            <CardHeader title="Trainees" description="Select a trainee to view the monthly record." icon="users" />
            <div style={{ marginBottom: 12 }}>
              <SearchInput placeholder="Search trainee or ID" value={query} onChange={event => setQuery(event.target.value)} aria-label="Search trainee" />
            </div>
          </div>
          <div style={{ maxHeight: 460, overflow: 'auto' }}>
            {list.map(row => (
              <button
                type="button"
                key={row.id}
                className={`document-list-item ${row.id === traineeId ? 'active' : ''}`}
                onClick={() => setTraineeId(row.id)}
                aria-pressed={row.id === traineeId}
              >
                <Avatar name={row.trainee} size={34} />
                <span className="document-list-copy">
                  <strong>{row.trainee}</strong>
                  <small>{row.id}</small>
                  <small>{row.division}</small>
                </span>
                <span className="document-list-meta">
                  <Badge tone={row.rate >= 95 ? 'success' : row.rate >= 88 ? 'warning' : 'danger'}>{row.rate}%</Badge>
                  <small>{row.present} days</small>
                </span>
              </button>
            ))}
            {!list.length && <EmptyState compact icon="search" title="No trainees match" body="Clear the search to see the full attendance list." />}
          </div>
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <Card>
            <CardHeader
              title={`${monthLabel(monthIndex)} 2026 — ${summaryRow?.trainee || 'Trainee'}`}
              description={`${summaryRow?.division || ''} · supervisor verification ${(summaryRow?.supervisor || '').toLowerCase()}`}
              icon="calendar"
              actions={<StatusBadge status={summaryRow?.supervisor || 'Pending verification'} />}
            />
            <AttendanceCalendar records={records} month={month} />
          </Card>

          <div className="two-col">
            <ChartFrame title="Day breakdown" description={`${month} record for the selected trainee.`}>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', gap: 18, alignItems: 'center' }}>
                <DonutChart
                  size={140}
                  thickness={16}
                  total={tally.Present + tally.Late + tally.Absent + tally.Leave}
                  data={[
                    { label: 'Present', value: tally.Present, color: '#12805c' },
                    { label: 'Late', value: tally.Late, color: '#c78b12' },
                    { label: 'Leave', value: tally.Leave, color: '#0e9bb0' },
                    { label: 'Absent', value: tally.Absent, color: '#b4322a' },
                  ]}
                  centerValue={`${rate}%`}
                  centerLabel="Rate"
                />
                <Legend
                  items={[
                    { label: 'Present', value: tally.Present, color: '#12805c' },
                    { label: 'Late', value: tally.Late, color: '#c78b12' },
                    { label: 'Leave', value: tally.Leave, color: '#0e9bb0' },
                    { label: 'Absent', value: tally.Absent, color: '#b4322a' },
                  ]}
                />
              </div>
            </ChartFrame>

            <ChartFrame title="Attendance history" description="Verified rate across the last six periods.">
              <BarChart height={180} suffix="%" data={attendanceTrend.map(entry => ({ label: entry.label, value: entry.present }))} />
            </ChartFrame>
          </div>
        </div>
      </div>

      <Card cardFlush>
        <div style={{ padding: '20px 20px 0' }}>
          <CardHeader title="Attendance history" description="Monthly verification status within the authorised HR scope." icon="activity" />
        </div>
        <DataTable
          rowKey={row => row.id}
          onRowClick={row => setTraineeId(row.id)}
          selectedKey={traineeId}
          columns={[
            { key: 'trainee', header: 'Trainee', sortable: true, render: row => <div className="table-cell-primary"><Avatar name={row.trainee} size={32} /><span className="table-cell-primary-copy"><strong>{row.trainee}</strong><small>{row.id}</small></span></div> },
            { key: 'division', header: 'Division', sortable: true },
            { key: 'present', header: 'Present', sortable: true, width: '100px', align: 'right', render: row => `${row.present} days` },
            { key: 'incomplete', header: 'Incomplete', width: '110px', align: 'right', render: row => row.incomplete || <span className="tone-success">0</span> },
            { key: 'rate', header: 'Rate', sortable: true, width: '110px', render: row => <Badge tone={row.rate >= 95 ? 'success' : row.rate >= 88 ? 'warning' : 'danger'}>{row.rate}%</Badge> },
            { key: 'supervisor', header: 'Supervisor', width: '170px', render: row => <StatusBadge status={row.supervisor} /> },
            { key: 'allowance', header: 'Allowance eligibility', width: '190px', render: row => <StatusBadge status={row.allowance} /> },
          ]}
          rows={attendanceSummaries}
          caption="Attendance history"
        />
      </Card>

      <Notice tone="info" title="Downstream dependency">
        Attendance eligibility determines inclusion in the monthly allowance batch. Records that are not verified are excluded without blocking the eligible payment run.
      </Notice>
    </>
  )
}
