import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChartFrame, HorizontalBars, RadialProgress } from '../components/Charts'
import {
  ActionMenu, Avatar, Badge, Button, Card, CardHeader, DataTable, DetailList, EmptyState, Field, FilterBar, Notice,
  PageHeader, PrimaryButton, ProgressBar, SearchInput, SelectInput, StatCard, StatusBadge,
} from '../components/UI'
import { supervisors, taskRecords } from '../mockData'
import { useApp } from '../context/AppContext'

export default function Supervisors() {
  const navigate = useNavigate()
  const { notify } = useApp()
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [selectedId, setSelectedId] = useState(supervisors[0].id)

  const departments = useMemo(() => ['All', ...Array.from(new Set(supervisors.map(row => row.department))).sort()], [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return supervisors.filter(row =>
      (department === 'All' || row.department === department) &&
      (!needle || `${row.name} ${row.department} ${row.role} ${row.email}`.toLowerCase().includes(needle)))
  }, [query, department])

  const selected = supervisors.find(entry => entry.id === selectedId) || supervisors[0]
  const openTasks = taskRecords.filter(task => task.supervisor === selected.name && task.status !== 'Completed')

  const totalAssigned = supervisors.reduce((sum, row) => sum + row.trainees, 0)
  const avgCompliance = Math.round(supervisors.reduce((sum, row) => sum + row.attendanceCompliance, 0) / supervisors.length)
  const avgPerformance = Math.round(supervisors.reduce((sum, row) => sum + row.avgPerformance, 0) / supervisors.length)

  return (
    <>
      <PageHeader
        eyebrow="Supervision"
        title="Supervisors"
        description="Supervisor caseloads, attendance verification compliance and average trainee performance within the authorised scope."
        actions={
          <>
            <Button icon="download" onClick={() => notify('Supervisor register exported', { tone: 'info' })}>Export</Button>
            <PrimaryButton icon="user-plus" onClick={() => navigate('/user-management')}>Assign supervisor</PrimaryButton>
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Supervisors" value={supervisors.length} icon="shield-check" helper="Across five departments" />
        <StatCard label="Assigned trainees" value={totalAssigned} icon="users" tone="info" helper={`${(totalAssigned / (supervisors.length || 1)).toFixed(1)} average caseload`} />
        <StatCard label="Attendance compliance" value={`${avgCompliance}%`} icon="calendar-check" tone="success" helper="Monthly verification timeliness" trend="1.1%" />
        <StatCard label="Average performance" value={avgPerformance} icon="trending-up" tone="warning" helper="Across supervised caseloads" />
      </div>

      <FilterBar summary={`${filtered.length} of ${supervisors.length} supervisors`}>
        <Field className="field-search" label="Search" htmlFor="sup-search">
          <SearchInput id="sup-search" placeholder="Supervisor, department or email" value={query} onChange={event => setQuery(event.target.value)} />
        </Field>
        <Field label="Department" htmlFor="sup-dep">
          <SelectInput id="sup-dep" value={department} onChange={event => setDepartment(event.target.value)} style={{ width: 220 }}>
            {departments.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
      </FilterBar>

      <div className="grid-2-1">
        <Card cardFlush>
          <div style={{ padding: '20px 20px 0' }}>
            <CardHeader title="Supervisor directory" description="Caseload, compliance and performance indicators." icon="shield-check" />
          </div>
          <DataTable
            className="responsive"
            rowKey={row => row.id}
            selectedKey={selectedId}
            onRowClick={row => setSelectedId(row.id)}
            columns={[
              { key: 'name', header: 'Supervisor', sortable: true, render: row => <div className="table-cell-primary"><Avatar name={row.name} size={34} status={row.status === 'Active' ? 'success' : 'warning'} /><span className="table-cell-primary-copy"><strong>{row.name}</strong><small>{row.id} · {row.role}</small></span></div> },
              { key: 'department', header: 'Department', sortable: true },
              { key: 'trainees', header: 'Trainees', sortable: true, width: '100px', align: 'right' },
              { key: 'attendanceCompliance', header: 'Compliance', sortable: true, width: '150px', render: row => <Badge tone={row.attendanceCompliance >= 95 ? 'success' : 'warning'} dot>{row.attendanceCompliance}%</Badge> },
              { key: 'avgPerformance', header: 'Avg performance', sortable: true, width: '160px', render: row => <ProgressBar value={row.avgPerformance} size="sm" showLabel={false} tone={row.avgPerformance >= 85 ? 'success' : 'primary'} /> },
              { key: 'lastReview', header: 'Last review', sortable: true, width: '130px' },
              { key: 'status', header: 'Status', width: '110px', render: row => <StatusBadge status={row.status} /> },
              {
                key: 'actions', header: '', width: '52px', render: row => (
                  <ActionMenu
                    label={`Actions for ${row.name}`}
                    items={[
                      { label: 'View caseload', icon: 'users', onClick: () => navigate('/trainees') },
                      { label: 'Open assignments', icon: 'tasks', onClick: () => navigate('/tasks') },
                      { label: 'Send reminder', icon: 'mail', onClick: () => notify(`Verification reminder sent to ${row.name}`, { tone: 'info' }) },
                    ]}
                  />
                ),
              },
            ]}
            rows={filtered}
            caption="Supervisor directory"
            empty={<EmptyState compact icon="search" title="No supervisors match" body="Clear the search or department filter." />}
          />
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <Card>
            <CardHeader title={selected.name} description={`${selected.role} · ${selected.department}`} icon="user" actions={<StatusBadge status={selected.status} />} />
            <div style={{ display: 'grid', justifyItems: 'center', gap: 14, marginBottom: 6 }}>
              <RadialProgress value={selected.attendanceCompliance} size={126} tone="success" sublabel="Verified" label="Attendance compliance" />
            </div>
            <DetailList
              items={[
                { label: 'Email', value: selected.email },
                { label: 'Contact', value: selected.phone },
                { label: 'Department', value: selected.department },
                { label: 'Caseload', value: `${selected.trainees} trainees` },
                { label: 'Average performance', value: `${selected.avgPerformance}%` },
                { label: 'Last access review', value: selected.lastReview },
              ]}
            />
            <div className="footer-actions left">
              <Button size="sm" icon="mail" onClick={() => notify(`Message composer opened for ${selected.name}`, { tone: 'info' })}>Message</Button>
              <Button size="sm" icon="tasks" onClick={() => navigate('/tasks')}>Assignments</Button>
            </div>
          </Card>

          <Card>
            <CardHeader title="Open assignments" description={`${openTasks.length} items awaiting completion`} icon="tasks" />
            {openTasks.length ? (
              <ul className="list-stack">
                {openTasks.map(task => (
                  <li className="action-row" key={task.id}>
                    <span><strong>{task.title}</strong><small>{task.trainee} · due {task.dueDate}</small></span>
                    <StatusBadge status={task.status} />
                  </li>
                ))}
              </ul>
            ) : <EmptyState compact icon="check-circle" title="Nothing outstanding" body="All assignments for this supervisor are complete." />}
          </Card>
        </div>
      </div>

      <div className="two-col">
        <ChartFrame title="Caseload by supervisor" description="Assigned trainees per supervisor.">
          <HorizontalBars data={supervisors.map(row => ({ label: row.name, value: row.trainees, display: `${row.trainees} trainees` }))} />
        </ChartFrame>
        <ChartFrame title="Performance by supervisor" description="Average supervised trainee score.">
          <HorizontalBars data={supervisors.map(row => ({ label: row.name, value: row.avgPerformance, display: `${row.avgPerformance}%` }))} max={100} />
        </ChartFrame>
      </div>

      <Notice tone="info" title="Role ownership">
        Supervisors approve training-period extensions, confirm monthly attendance and own performance assessments. TMS manages their access scope through user management.
      </Notice>
    </>
  )
}
