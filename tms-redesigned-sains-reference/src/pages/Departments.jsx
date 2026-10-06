import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, ChartFrame, DonutChart, HorizontalBars, Legend, RadialProgress } from '../components/Charts'
import {
  ActionMenu, Avatar, Badge, Button, Card, CardHeader, DataTable, EmptyState, Field, FilterBar, PageHeader, PrimaryButton,
  ProgressBar, SearchInput, SelectInput, StatCard, StatusBadge,
} from '../components/UI'
import { departments, traineeDirectory, trainingPrograms } from '../mockData'
import { useApp } from '../context/AppContext'

export default function Departments() {
  const navigate = useNavigate()
  const { notify } = useApp()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [selectedId, setSelectedId] = useState(departments[0].id)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return departments.filter(row =>
      (status === 'All' || row.status === status) &&
      (!needle || `${row.name} ${row.code} ${row.head}`.toLowerCase().includes(needle)))
  }, [query, status])

  const selected = departments.find(entry => entry.id === selectedId) || departments[0]
  const trainees = traineeDirectory.filter(entry => entry.division === selected.name)
  const totalTrainees = departments.reduce((sum, entry) => sum + entry.trainees, 0)
  const avgAttendance = Math.round(departments.reduce((sum, entry) => sum + (entry.attendance * entry.trainees), 0) / (totalTrainees || 1))
  const avgCompletion = Math.round(departments.reduce((sum, entry) => sum + entry.completion, 0) / departments.length)
  const totalBudget = departments.reduce((sum, entry) => sum + Number(entry.budget.replace(/[^0-9.]/g, '')), 0)

  return (
    <>
      <PageHeader
        eyebrow="Organisation"
        title="Departments"
        description="Training divisions hosting trainees, the programmes they run and the supervisors responsible for placement."
        actions={
          <>
            <Button icon="download" onClick={() => notify('Department register exported', { tone: 'info' })}>Export</Button>
            <PrimaryButton icon="plus" onClick={() => notify('Department creation is restricted to group administration', { tone: 'warning' })}>Add department</PrimaryButton>
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Training divisions" value={departments.length} icon="building" helper="All hosting trainees" />
        <StatCard label="Total trainees" value={totalTrainees} icon="users" tone="info" helper="Across five divisions" trend="6.2%" />
        <StatCard label="Average attendance" value={`${avgAttendance}%`} icon="calendar-check" tone="success" helper="Weighted by headcount" trend="1.4%" />
        <StatCard label="Average completion" value={`${avgCompletion}%`} icon="target" tone="warning" helper="Programme completion" />
      </div>

      <div className="grid-2-1">
        <Card cardFlush>
          <div style={{ padding: '20px 20px 14px' }}>
            <CardHeader title="Department directory" description="Headcount, supervisors and delivery performance by division." icon="building" />
            <FilterBar summary={`${filtered.length} departments`}>
              <Field className="field-search" label="Search" htmlFor="dep-search">
                <SearchInput id="dep-search" placeholder="Department, code or head" value={query} onChange={event => setQuery(event.target.value)} />
              </Field>
              <Field label="Status" htmlFor="dep-status">
                <SelectInput id="dep-status" value={status} onChange={event => setStatus(event.target.value)} style={{ width: 150 }}>
                  {['All', 'Active', 'Inactive'].map(value => <option key={value}>{value}</option>)}
                </SelectInput>
              </Field>
            </FilterBar>
          </div>
          <DataTable
            className="responsive"
            rowKey={row => row.id}
            selectedKey={selectedId}
            onRowClick={row => setSelectedId(row.id)}
            columns={[
              { key: 'name', header: 'Department', sortable: true, render: row => <div className="table-cell-primary"><span className="brand-mark" style={{ width: 30, height: 30, fontSize: 10, fontWeight: 700 }}>{row.code}</span><span className="table-cell-primary-copy"><strong>{row.name}</strong><small>{row.id}</small></span></div> },
              { key: 'head', header: 'Head of department', sortable: true },
              { key: 'trainees', header: 'Trainees', sortable: true, width: '110px', align: 'right' },
              { key: 'programs', header: 'Programmes', sortable: true, width: '120px', align: 'right' },
              { key: 'supervisors', header: 'Supervisors', sortable: true, width: '120px', align: 'right' },
              { key: 'attendance', header: 'Attendance', sortable: true, width: '150px', render: row => <Badge tone={row.attendance >= 95 ? 'success' : 'warning'} dot>{row.attendance}%</Badge> },
              { key: 'completion', header: 'Completion', sortable: true, width: '160px', render: row => <ProgressBar value={row.completion} size="sm" showLabel={false} tone={row.completion >= 88 ? 'success' : 'primary'} /> },
              { key: 'status', header: 'Status', width: '120px', render: row => <StatusBadge status={row.status} /> },
              {
                key: 'actions', header: '', width: '52px', render: row => (
                  <ActionMenu
                    label={`Actions for ${row.name}`}
                    items={[
                      { label: 'View trainees', icon: 'users', onClick: () => navigate(`/trainees?q=${encodeURIComponent(row.code)}`) },
                      { label: 'View programmes', icon: 'book', onClick: () => navigate('/programs') },
                      { label: 'Open report', icon: 'bar-chart', onClick: () => navigate('/reports') },
                    ]}
                  />
                ),
              },
            ]}
            rows={filtered}
            caption="Department directory"
            empty={<EmptyState compact icon="building" title="No departments match" body="Clear the search or status filter." />}
          />
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <Card>
            <CardHeader
              title={selected.code}
              description={selected.name}
              icon="building"
              actions={<StatusBadge status={selected.status} />}
            />
            <div style={{ display: 'grid', gap: 14 }}>
              <ProgressBar label="Programme completion" value={selected.completion} tone="success" />
              <ProgressBar label="Attendance compliance" value={selected.attendance} tone="primary" />
              <ProgressBar label="Performance index" value={selected.performance} tone="accent" />
            </div>
            <div className="metric-strip" style={{ marginTop: 16 }}>
              <div className="metric-tile"><span className="metric-label">Trainees</span><strong className="metric-value">{selected.trainees}</strong></div>
              <div className="metric-tile"><span className="metric-label">Supervisors</span><strong className="metric-value">{selected.supervisors}</strong></div>
              <div className="metric-tile"><span className="metric-label">Programmes</span><strong className="metric-value">{selected.programs}</strong></div>
            </div>
            <div className="footer-actions left">
              <Button size="sm" icon="users" onClick={() => navigate('/trainees')}>View trainees</Button>
              <Button size="sm" icon="external-link" onClick={() => navigate('/reports')}>Department report</Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="Trainees in this department" description="Current placement snapshot." icon="users" />
            {trainees.length ? (
              <ul className="list-stack">
                {trainees.map(trainee => (
                  <li key={trainee.id}>
                    <button type="button" className="action-row" onClick={() => navigate(`/trainees/${trainee.id}`)}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar name={trainee.name} size={32} />
                        <span style={{ display: 'grid' }}>
                          <strong>{trainee.name}</strong>
                          <small>{trainee.section} · {trainee.id}</small>
                        </span>
                      </span>
                      <Badge tone={trainee.attendance >= 95 ? 'success' : 'warning'}>{trainee.attendance}%</Badge>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <EmptyState compact icon="users" title="No trainees in scope" body="Register trainees to populate this department." />}
          </Card>
        </div>
      </div>

      <div className="two-col">
        <ChartFrame title="Headcount by division" description="Trainee distribution across all training departments." legend={<Legend items={departments.map(d => ({ label: d.code, value: d.trainees }))} />}>
          <BarChart height={210} data={departments.map(d => ({ label: d.code, value: d.trainees }))} />
        </ChartFrame>
        <ChartFrame title="Budget allocation" description="Approved training budget by department.">
          <div style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr)', gap: 18, alignItems: 'center' }}>
            <DonutChart
              size={148}
              thickness={17}
              total={totalBudget}
              data={departments.map((d, i) => ({ label: d.code, value: Number(d.budget.replace(/[^0-9.]/g, '')), color: ['#1F4E8C', '#0E9BB0', '#1D9A6C', '#C2860F', '#5B6B82'][i] }))}
              centerValue={`RM ${Math.round(totalBudget / 1000)}k`}
              centerLabel="Budget"
            />
            <Legend items={departments.map(d => ({ label: `${d.code} · ${d.name.split(' ')[0]}`, value: d.budget }))} />
          </div>
        </ChartFrame>
      </div>

      <ChartFrame title="Delivery performance" description="Attendance, completion and performance index by department.">
        <HorizontalBars data={departments.map(row => ({ label: row.code, value: row.completion, display: `${row.completion}% complete` }))} max={100} />
        <div style={{ marginTop: 18 }}>
          <RadialProgress value={avgCompletion} size={110} tone="success" sublabel="Average" label="Programme completion" />
        </div>
      </ChartFrame>
    </>
  )
}
