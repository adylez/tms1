import React, { useMemo, useState } from 'react'
import { ChartFrame, DonutChart, Legend, RadialProgress, ScoreDistribution } from '../components/Charts'
import {
  Avatar, Badge, Card, CardHeader, DataTable, EmptyState, FlowTracker, ProgressBar, SelectInput, StatCard, StatusBadge,
} from '../components/UI'
import { performanceFlow } from '../flows'
import { assessmentRecords, performanceDistribution, traineeDirectory } from '../mockData'

const RATING_TONE = { Outstanding: 'success', 'Exceeds expectations': 'success', 'Meets expectations': 'info', 'Needs improvement': 'warning' }

export function PerformancePanel({ compact = false }) {
  const [filter, setFilter] = useState('All')
  const rows = useMemo(() => filter === 'All' ? performanceRows : performanceRows.filter(row => row.status === filter), [filter])

  const finalised = assessmentRecords.filter(entry => entry.status === 'Finalised')
  const averageScore = Math.round(finalised.reduce((sum, entry) => sum + (entry.score || 0), 0) / (finalised.length || 1))

  return (
    <>
      <div className="stats-grid four">
        <StatCard label="Open assessments" value={performanceRows.filter(row => row.status === 'Open').length} icon="award" tone="warning" helper="Supervisor action pending" />
        <StatCard label="Scheduled" value={performanceRows.filter(row => row.status === 'Scheduled').length} icon="calendar" tone="info" helper="Tied to approved end date" />
        <StatCard label="Finalised" value={performanceRows.filter(row => row.status === 'Finalised').length} icon="check-circle" tone="success" helper="Released to trainee" />
        <StatCard label="Average score" value={`${averageScore}%`} icon="trending-up" tone="accent" helper={`${finalised.length} finalised assessments`} trend="2.4%" />
      </div>

      <Card>
        <CardHeader title="Performance assessment flow" description="No HR rating or confirmation action is exposed in this module." icon="activity" actions={<Badge tone="neutral">Monitor only</Badge>} />
        <FlowTracker steps={performanceFlow} current={4} compact />
      </Card>

      <div className="grid-2-1">
        <Card cardFlush>
          <div style={{ padding: '20px 20px 0' }}>
            <CardHeader
              title="Performance assessment status"
              description="Assessment timing is tied to the approved training end date."
              icon="users"
              actions={
                <SelectInput aria-label="Filter by assessment status" value={filter} onChange={event => setFilter(event.target.value)} style={{ width: 160 }}>
                  {['All', 'Open', 'Scheduled', 'Finalised'].map(value => <option key={value}>{value}</option>)}
                </SelectInput>
              }
            />
          </div>
          <DataTable
            rowKey={row => row.trainee}
            columns={[
              {
                key: 'trainee', header: 'Trainee', sortable: true,
                render: row => {
                  const entry = traineeDirectory.find(item => item.name === row.trainee)
                  return (
                    <div className="table-cell-primary">
                      <Avatar name={row.trainee} size={32} />
                      <span className="table-cell-primary-copy"><strong>{row.trainee}</strong><small>{entry?.id || 'TMS record'}</small></span>
                    </div>
                  )
                },
              },
              { key: 'end', header: 'Approved end', sortable: true, width: '140px' },
              { key: 'self', header: 'Self assessment', width: '160px', render: row => <Badge tone={row.self === 'Completed' ? 'success' : 'neutral'}>{row.self}</Badge> },
              { key: 'supervisor', header: 'Supervisor assessment', width: '180px', render: row => <Badge tone={row.supervisor === 'Completed' ? 'success' : row.supervisor === 'In Progress' ? 'info' : 'neutral'}>{row.supervisor}</Badge> },
              { key: 'score', header: 'Final score', width: '110px', render: row => row.score === '—' ? <span className="muted">—</span> : <strong className="text-strong">{row.score}</strong> },
              { key: 'status', header: 'Status', width: '130px', render: row => <StatusBadge status={row.status} /> },
            ]}
            rows={rows}
            caption="Performance assessment status"
            empty={<EmptyState compact icon="award" title="No assessments in this state" body="Change the filter to see other assessment stages." />}
          />
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <Card>
            <CardHeader title="Performance distribution" description="Finalised score bands." icon="bar-chart" />
            <ScoreDistribution data={performanceDistribution} height={160} />
          </Card>
          <Card>
            <CardHeader title="Rating mix" description="Supervisor ratings across the population." icon="award" />
            <div style={{ display: 'grid', justifyItems: 'center', gap: 14 }}>
              <RadialProgress value={averageScore} size={124} tone="success" sublabel="Average" label="Supervisor score" />
              <div style={{ display: 'grid', gap: 8, width: '100%' }}>
                {Object.entries(RATING_TONE).map(([label, tone]) => (
                  <div key={label} className="key-value">
                    <span className="key-value-label">{label}</span>
                    <Badge tone={tone}>{finalised.filter(entry => entry.rating === label).length}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card cardFlush>
        <div style={{ padding: '20px 20px 0' }}>
          <CardHeader title="Assessment records" description="Score, rating, evaluator and commentary for each assessment." icon="file-text" />
        </div>
        <DataTable
          className="responsive"
          rowKey={row => row.id}
          columns={[
            { key: 'name', header: 'Assessment', sortable: true, render: row => <div className="table-cell-primary-copy"><strong>{row.name}</strong><small>{row.id} · {row.trainee}</small></div> },
            { key: 'evaluator', header: 'Evaluator', sortable: true },
            { key: 'date', header: 'Date', sortable: true, width: '130px' },
            {
              key: 'score', header: 'Score', sortable: true, width: '120px',
              render: row => row.score == null ? <span className="muted">Awaiting</span> : <div style={{ display: 'grid', gap: 4, minWidth: 84 }}><strong className="text-strong">{row.score}</strong><ProgressBar value={row.score} size="sm" showLabel={false} tone={row.score >= 85 ? 'success' : 'info'} /></div>,
            },
            { key: 'rating', header: 'Rating', width: '170px', render: row => row.rating ? <Badge tone={RATING_TONE[row.rating]}>{row.rating}</Badge> : <span className="muted">—</span> },
            { key: 'comments', header: 'Comments', render: row => <span className="muted">{row.comments}</span> },
            { key: 'status', header: 'Status', width: '140px', render: row => <StatusBadge status={row.status} /> },
          ]}
          rows={assessmentRecords}
          caption="Assessment records"
        />
      </Card>
    </>
  )
}

const performanceRows = [
  { trainee: 'Farah Nadia', end: '30 Nov 2026', self: 'Completed', supervisor: 'In Progress', score: '—', status: 'Open' },
  { trainee: 'Adrian Ting', end: '31 Oct 2026', self: 'Completed', supervisor: 'Completed', score: '84%', status: 'Finalised' },
  { trainee: 'Aina Binti Rahman', end: '31 Dec 2026', self: 'Not Started', supervisor: 'Not Started', score: '—', status: 'Scheduled' },
  { trainee: 'Nur Izzati', end: '14 Jan 2027', self: 'Not Started', supervisor: 'Not Started', score: '—', status: 'Scheduled' },
]

export default function Performance() {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">Updated BPMN · Performance Management</span>
          <h1>Assessment monitoring</h1>
          <p className="muted">The Supervisor remains responsible for the official performance assessment and confirmation. HR monitors assessment progress within the authorised scope.</p>
        </div>
        <Badge tone="neutral">Monitor only</Badge>
      </div>
      <PerformancePanel compact />
    </>
  )
}
