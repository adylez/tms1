import React, { useMemo, useState } from 'react'
import { ChartFrame, HorizontalBars, LineChart } from '../components/Charts'
import {
  Avatar, Badge, Card, CardHeader, DataTable, EmptyState, FilterBar, FlowTracker, ProgressBar, SearchInput, SelectInput, StatCard, StatusBadge,
} from '../components/UI'
import { quizFlow } from '../flows'
import { quizRows } from '../mockData'

const scoreTrend = [
  { label: 'Q2 2025', score: 71 }, { label: 'Q3 2025', score: 74 }, { label: 'Q4 2025', score: 73 },
  { label: 'Q1 2026', score: 79 }, { label: 'Q2 2026', score: 82 }, { label: 'Q3 2026', score: 84 },
]

export function QuizPanel() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return quizRows.filter(row =>
      (status === 'All' || row.status === status) &&
      (!needle || `${row.quiz} ${row.trainee} ${row.supervisor} ${row.id}`.toLowerCase().includes(needle)))
  }, [query, status])

  const statuses = ['All', ...Array.from(new Set(quizRows.map(row => row.status)))]
  const scored = quizRows.filter(row => row.score !== '—').map(row => Number(row.score.replace('%', '')))
  const average = Math.round(scored.reduce((sum, value) => sum + value, 0) / (scored.length || 1))

  return (
    <>
      <div className="stats-grid four">
        <StatCard label="Scheduled" value={quizRows.filter(row => row.status === 'Scheduled').length} icon="calendar" tone="info" helper="Awaiting trainee attempt" />
        <StatCard label="Supervisor review" value={quizRows.filter(row => row.status === 'Supervisor Review').length} icon="eye" tone="warning" helper="Manual marking outstanding" />
        <StatCard label="Completed" value={quizRows.filter(row => row.status === 'Completed').length} icon="check-circle" tone="success" helper="Results released" />
        <StatCard label="Average score" value={`${average}%`} icon="trending-up" tone="accent" helper={`${scored.length} scored quizzes`} trend="3.1%" />
      </div>

      <Card>
        <CardHeader title="Quiz assessment flow" description="TMS validates, schedules and auto-scores objective questions; the supervisor handles manual marking and final confirmation." icon="activity" actions={<Badge tone="neutral">Monitor only</Badge>} />
        <FlowTracker steps={quizFlow} current={7} compact />
      </Card>

      <FilterBar summary={`${filtered.length} of ${quizRows.length} quizzes`}>
        <FieldLike label="Search">
          <SearchInput placeholder="Quiz, trainee or supervisor" value={query} onChange={event => setQuery(event.target.value)} aria-label="Search quizzes" />
        </FieldLike>
        <FieldLike label="Status">
          <SelectInput value={status} onChange={event => setStatus(event.target.value)} aria-label="Filter by status" style={{ width: 180 }}>
            {statuses.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </FieldLike>
      </FilterBar>

      <div className="grid-2-1">
        <Card cardFlush>
          <div style={{ padding: '20px 20px 0' }}>
            <CardHeader title="Quiz assignments" description="Availability window, attempt and score for each quiz." icon="help-circle" />
          </div>
          <DataTable
            className="responsive"
            rowKey={row => row.id}
            columns={[
              { key: 'quiz', header: 'Quiz', sortable: true, render: row => <div className="table-cell-primary-copy"><strong>{row.quiz}</strong><small>{row.id}</small></div> },
              { key: 'trainee', header: 'Trainee', sortable: true, render: row => <div className="table-cell-primary"><Avatar name={row.trainee} size={28} /><span className="table-cell-primary-copy"><strong>{row.trainee}</strong></span></div> },
              { key: 'supervisor', header: 'Supervisor', sortable: true },
              { key: 'window', header: 'Availability', sortable: true, width: '160px' },
              { key: 'attempt', header: 'Attempt', width: '100px' },
              {
                key: 'score', header: 'Score', sortable: true, width: '150px',
                render: row => row.score === '—'
                  ? <span className="muted">Awaiting</span>
                  : <div style={{ display: 'grid', gap: 4, minWidth: 96 }}><strong className="text-strong">{row.score}</strong><ProgressBar value={Number(row.score.replace('%', ''))} size="sm" showLabel={false} tone="success" /></div>,
              },
              { key: 'status', header: 'Status', width: '160px', render: row => <StatusBadge status={row.status} /> },
            ]}
            rows={filtered}
            caption="Quiz assignments"
            empty={<EmptyState compact icon="search" title="No quizzes match" body="Clear the search or status filter to see every assignment." />}
          />
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <ChartFrame title="Average quiz score" description="Six-quarter trend across released quizzes.">
            <LineChart data={scoreTrend} series={[{ key: 'score', label: 'Average score', color: '#12805c' }]} height={180} suffix="%" />
          </ChartFrame>
          <ChartFrame title="Attempts" description="Attempt usage across active quizzes.">
            <HorizontalBars
              data={quizRows.map(row => ({ label: row.quiz, value: Number(row.attempt.split('/')[0].trim()) || 1 }))}
            />
          </ChartFrame>
        </div>
      </div>
    </>
  )
}

function FieldLike({ label, children }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      {children}
    </div>
  )
}

export default function Quiz() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Updated BPMN · Quiz Assessment</span>
          <h1>Quiz assessment monitoring</h1>
          <p className="muted">Quiz creation, publication, marking, retake authorisation and result confirmation belong to the supervisor. HR receives a read-only operational view.</p>
        </div>
        <Badge tone="neutral">Monitor only</Badge>
      </div>
      <QuizPanel />
    </>
  )
}
