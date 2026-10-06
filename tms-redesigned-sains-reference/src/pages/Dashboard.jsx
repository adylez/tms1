import React from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, ChartFrame, DonutChart, HorizontalBars, Legend, LineChart, RadialProgress, ScoreDistribution } from '../components/Charts'
import {
  ActionMenu, Badge, Card, CardHeader, DataTable, PageHeader, PrimaryButton, ProgressBar, SecondaryButton, StatCard, StatusBadge,
} from '../components/UI'
import {
  assessmentRecords, attendanceTrend, completionTrend, departments, divisionDistribution, intakeTrend, performanceDistribution,
  statusDistribution, taskRecords, trainingPrograms,
} from '../mockData'
import { useApp } from '../context/AppContext'

const ownership = [
  ['Onboarding', 'HR action', 'Review trainee information, assign placement, prepare offers, record responses and manage onboarding documents.'],
  ['Attendance', 'Monitor', 'TMS imports BSMS/eTagMe records and the Supervisor verifies the monthly summary.'],
  ['Leave', 'Monitor', 'Trainee submits and the Supervisor or Delegate approves or rejects.'],
  ['Claims', 'HR action', 'HR reviews only claims routed through HR before Supervisor and Director decisions.'],
  ['Allowance', 'HR action', 'Edit and finalise the list, request export, send to Director, then release the approved batch to Finance.'],
  ['Training Period', 'HR action', 'HR processes only Supervisor-approved training-period changes.'],
  ['Performance', 'Monitor', 'Supervisor owns the official assessment and confirmation.'],
  ['Quiz Assessment', 'Monitor', 'Supervisor creates, publishes, marks and authorises retakes.'],
  ['Offboarding', 'HR action', 'Access review, final allowance administration, certificate issuance and TMS/SUMS closure.'],
]

const priorityQueue = [
  { to: '/onboarding', label: 'Onboarding', detail: 'Review candidate information, placement and offer preparation.', badge: '4 cases', tone: 'warning' },
  { to: '/claims', label: 'Claims', detail: 'Validate claims routed through HR and forward approved items.', badge: '2 items', tone: 'warning' },
  { to: '/allowance', label: 'Allowance', detail: 'October batch is ready for HR edit and finalisation.', badge: 'Process', tone: 'info' },
  { to: '/training-period', label: 'Training period changes', detail: 'Supervisor-approved changes need HR processing.', badge: '2 items', tone: 'info' },
  { to: '/offboarding', label: 'Offboarding', detail: 'Review access checklist and final administration.', badge: '2 cases', tone: 'warning' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { currentUser, notifications } = useApp()
  const unread = notifications.filter(entry => entry.status !== 'Read').length

  const total = statusDistribution.reduce((sum, item) => sum + item.value, 0)
  const active = statusDistribution.find(item => item.label === 'Active')?.value || 0
  const averageAttendance = Math.round(departments.reduce((sum, item) => sum + (item.attendance * item.trainees), 0) / (total || 1))
  const pendingAssessments = assessmentRecords.filter(a => ['Pending', 'Under Review', 'Scheduled'].includes(a.status)).length
  const activePrograms = trainingPrograms.filter(p => p.status === 'Active').length
  const overdueTasks = taskRecords.filter(t => t.status === 'Overdue').length

  const totalEnrolled = trainingPrograms.reduce((sum, program) => sum + program.enrolled, 0)
  const completionRate = Math.round(trainingPrograms.reduce((sum, program) => sum + (program.completionRate * program.enrolled), 0) / (totalEnrolled || 1))

  const recentTasks = taskRecords.slice(0, 6)

  return (
    <>
      <PageHeader
        eyebrow={`${currentUser.role} · ${currentUser.department.split(' & ')[0]}`}
        title="Trainee operations overview"
        description="Prototype view of trainee population, training delivery, attendance and outstanding HR-owned workflow steps."
        actions={
          <>
            <SecondaryButton icon="download" onClick={() => navigate('/reports')}>Download report</SecondaryButton>
            <PrimaryButton icon="plus" onClick={() => navigate('/trainees?new=1')}>Add trainee</PrimaryButton>
          </>
        }
        meta={
          <>
            <Badge tone="neutral" icon="clock">Mock snapshot · 02 Oct 2026, 08:45</Badge>
            {unread > 0 && <Badge tone="warning" icon="bell">{unread} notifications waiting</Badge>}
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Total trainees" value={total} icon="users" helper="Across authorised HR scope" trend="8.4%" />
        <StatCard label="Active trainees" value={active} icon="user-check" tone="success" helper={`${total - active} on leave, completed or inactive`} trend="3.1%" />
        <StatCard label="Attendance rate" value={`${averageAttendance}%`} icon="calendar-check" tone="info" helper="October 2026 verified records" trend="1.8%" />
        <StatCard label="Pending assessments" value={pendingAssessments} icon="award" tone="warning" helper={`${activePrograms} active training programmes`} trendDirection="down" trend="2 fewer" />
      </div>

      <div className="stats-grid four">
        <StatCard label="Training completion" value={`${completionRate}%`} icon="target" helper="Weighted by programme enrolment" trend="4.2%" />
        <StatCard label="Completed training" value={statusDistribution[2].value} icon="check-circle" tone="success" helper="Completed in the last 12 months" />
        <StatCard label="Overdue assignments" value={overdueTasks} icon="alert-triangle" tone="danger" helper={`${taskRecords.length} assignments in scope`} trendDirection="down" trend="1 fewer" />
        <StatCard label="Active programmes" value={activePrograms} icon="book" tone="accent" helper={`${departments.length} departments covered`} />
      </div>

      <div className="grid-2-1">
        <ChartFrame
          title="Monthly attendance trend"
          description="Verified attendance percentage against recorded exceptions, May to October 2026."
          actions={
            <div className="row-actions">
              <SecondaryButton size="sm" icon="external-link" onClick={() => navigate('/attendance')}>Open attendance</SecondaryButton>
            </div>
          }
          legend={
            <Legend items={[
              { label: 'Present %', tone: 'primary' },
              { label: 'Absent', color: '#b4322a' },
              { label: 'Late', color: '#c78b12' },
              { label: 'Leave', color: '#0e9bb0' },
            ]} />
          }
        >
          <LineChart
            data={attendanceTrend}
            series={[
              { key: 'present', label: 'Present' },
              { key: 'absent', label: 'Absent', color: '#b4322a' },
              { key: 'late', label: 'Late', color: '#c78b12' },
              { key: 'leave', label: 'Leave', color: '#0e9bb0' },
            ]}
            suffix="%"
          />
        </ChartFrame>

        <ChartFrame title="Trainee status" description="Current lifecycle status of the trainee population.">
          <div className="two-col" style={{ alignItems: 'center' }}>
            <DonutChart data={statusDistribution} centerValue={total} centerLabel="Total" />
            <Legend items={statusDistribution.map(item => ({ label: item.label, value: item.value }))} />
          </div>
        </ChartFrame>
      </div>

      <div className="grid-2-1">
        <ChartFrame title="Trainees by department" description="Headcount distribution across the five training divisions." legend={<Legend items={departments.map((d, i) => ({ label: d.code, value: d.trainees }))} />}>
          <BarChart data={departments.map(d => ({ label: d.code, value: d.trainees }))} height={210} />
        </ChartFrame>

        <ChartFrame title="Completion rate" description="Weighted average programme completion.">
          <div className="card" style={{ display: 'grid', gap: 16, justifyItems: 'center', boxShadow: 'none', border: 0, padding: 0, background: 'transparent' }}>
            <RadialProgress value={completionRate} size={140} tone="success" sublabel="Complete" label="Training completion" />
            <div className="metric-strip" style={{ width: '100%' }}>
              <div className="metric-tile tone-success"><span className="metric-label">Completed</span><strong className="metric-value">11</strong><span className="metric-sub">This year</span></div>
              <div className="metric-tile tone-info"><span className="metric-label">In progress</span><strong className="metric-value">24</strong><span className="metric-sub">Active</span></div>
            </div>
          </div>
        </ChartFrame>
      </div>

      <div className="two-col">
        <ChartFrame title="Performance distribution" description="Score bands across finalised assessments.">
          <ScoreDistribution data={performanceDistribution} />
        </ChartFrame>
        <ChartFrame title="Programme completion" description="Completed and in-progress trainees across the last six periods.">
          <LineChart
            data={completionTrend}
            series={[{ key: 'completed', label: 'Completed', color: '#12805c' }, { key: 'inProgress', label: 'In progress' }]}
            height={190}
          />
        </ChartFrame>
      </div>

      <div className="grid-2-1">
        <Card cardFlush>
          <div style={{ padding: '20px 20px 0' }}>
            <CardHeader
              title="Assignments requiring attention"
              description="Highest priority work items across every supervised trainee."
              actions={<SecondaryButton size="sm" icon="arrow-right" onClick={() => navigate('/tasks')}>View all</SecondaryButton>}
            />
          </div>
          <DataTable
            columns={[
              {
                key: 'title',
                header: 'Assignment',
                sortable: true,
                render: row => <div className="table-cell-primary-copy"><strong>{row.title}</strong><small>{row.module} · {row.id}</small></div>,
              },
              { key: 'trainee', header: 'Trainee', sortable: true },
              { key: 'dueDate', header: 'Due', sortable: true, width: '120px' },
              {
                key: 'progress',
                header: 'Progress',
                width: '160px',
                render: row => <ProgressBar value={row.progress} size="sm" showLabel={false} tone={row.status === 'Overdue' ? 'danger' : 'primary'} />,
              },
              { key: 'status', header: 'Status', width: '140px', render: row => <StatusBadge status={row.status} /> },
              {
                key: 'actions',
                header: '',
                width: '52px',
                render: row => (
                  <ActionMenu
                    label={`Actions for ${row.title}`}
                    items={[
                      { label: 'Open trainee profile', icon: 'user', onClick: () => navigate(`/trainees/${row.traineeId}`) },
                      { label: 'Mark in review', icon: 'eye', onClick: () => navigate('/tasks') },
                      { label: 'Reassign', icon: 'refresh', onClick: () => navigate('/tasks') },
                    ]}
                  />
                ),
              },
            ]}
            rows={recentTasks}
            dense
            stickyHeader={false}
            rowKey={row => row.id}
            caption="Priority assignments"
          />
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <Card cardFlush>
            <div style={{ padding: '20px 20px 0' }}>
              <CardHeader
                title="HR action queue"
                description="Workflow steps currently waiting on HR."
                icon="zap"
              />
            </div>
            <div style={{ padding: '0 12px 12px' }}>
              {priorityQueue.map(item => (
                <button type="button" className="action-row" key={item.to} onClick={() => navigate(item.to)}>
                  <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <Badge tone={item.tone}>{item.badge}</Badge>
                </button>
              ))}
            </div>
          </Card>

          <ChartFrame title="Division headcount" description="Full training division view.">
            <HorizontalBars data={divisionDistribution.map(([label, value]) => ({ label, value }))} />
          </ChartFrame>
        </div>
      </div>

      <Card>
        <CardHeader title="Workflow ownership" description="BPMN responsibility as seen from the HR perspective." actions={<Badge tone="neutral">{ownership.length} processes</Badge>} />
        <div className="ownership-list">
          {ownership.map(([name, type, desc]) => (
            <div className="ownership-item" key={name}>
              <div><strong>{name}</strong><p>{desc}</p></div>
              <Badge tone={type === 'Monitor' ? 'neutral' : 'info'} dot>{type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}
