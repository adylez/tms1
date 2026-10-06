import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { BarChart, RadialProgress } from '../components/Charts'
import {
  Avatar, Badge, Button, Card, CardHeader, DataTable, DetailList, EmptyState, Field, KeyValue, MetricTile, Modal,
  Notice, PageHeader, PrimaryButton, ProgressBar, SecondaryButton, StatCard, StatusBadge, Tabs, TextInput, SelectInput,
} from '../components/UI'
import {
  assessmentRecords, buildAttendanceMonth, monthLabel, taskRecords, traineeActivity, traineeDirectory, traineeDocuments,
} from '../mockData'
import { useApp } from '../context/AppContext'

const STATUS_CLASS = {
  Present: 'calendar-present',
  Late: 'calendar-late',
  Absent: 'calendar-absent',
  Leave: 'calendar-leave',
  'Rest Day': 'calendar-rest',
}

const CALENDAR_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const trainingMilestones = [
  { label: 'Programme commencement', meta: 'Orientation, profile update and initial assignment' },
  { label: 'Mid-training checkpoint', meta: 'Supervisor review with objective discussion' },
  { label: 'End-of-programme assessment', meta: 'Self assessment then supervisor confirmation' },
  { label: 'Completion and clearance', meta: 'Handover, access review and final allowance' },
]

export default function TraineeProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addAudit, notify } = useApp()
  const [tab, setTab] = useState('overview')
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(null)

  const sourceTrainee = useMemo(() => traineeDirectory.find(entry => entry.id === id), [id])
  const [profileOverride, setProfileOverride] = useState(null)
  const trainee = profileOverride || sourceTrainee

  useEffect(() => {
    setProfileOverride(null)
  }, [id])

  const attendance = useMemo(() => (trainee ? buildAttendanceMonth(trainee.id) : []), [trainee])
  const tasks = useMemo(() => taskRecords.filter(task => task.traineeId === id), [id])
  const assessments = useMemo(() => assessmentRecords.filter(entry => entry.traineeId === id), [id])

  if (!trainee) {
    return (
      <>
        <PageHeader eyebrow="Trainee Management" title="Trainee not found" description="The record is outside the authorised scope or no longer exists." />
        <Card>
          <EmptyState
            icon="user"
            title="We could not find this trainee"
            body="Check the trainee identifier, or return to the register to search the authorised population."
            action={<PrimaryButton icon="arrow-left" onClick={() => navigate('/trainees')}>Back to trainees</PrimaryButton>}
          />
        </Card>
      </>
    )
  }

  const breakdown = trainee.attendanceBreakdown || { present: 0, late: 0, absent: 0, leave: 0 }
  const taskProgress = trainee.tasksTotal ? Math.round((trainee.tasksDone / trainee.tasksTotal) * 100) : 0
  const assessmentProgress = trainee.assessmentsTotal ? Math.round((trainee.assessmentsDone / trainee.assessmentsTotal) * 100) : 0
  const overallProgress = Math.round((taskProgress + assessmentProgress + trainee.attendance) / 3)
  const completedTasks = tasks.filter(task => task.status === 'Completed').length

  const openEdit = () => {
    setDraft({ division: trainee.division, section: trainee.section, supervisor: trainee.supervisor, program: trainee.program })
    setEditing(true)
  }

  const saveEdit = () => {
    if (!draft) return
    setProfileOverride(current => ({ ...(current || trainee), ...draft }))
    addAudit('Trainee Profile', 'Updated permitted trainee profile', trainee.id, `HR saved permitted profile / placement changes for ${trainee.name}.`)
    notify(`${trainee.name} profile changes saved`)
    setEditing(false)
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'dashboard' },
    { id: 'attendance', label: 'Attendance', icon: 'calendar-check', count: attendance.length },
    { id: 'tasks', label: 'Tasks', icon: 'tasks', count: tasks.length },
    { id: 'assessments', label: 'Assessments', icon: 'award', count: assessments.length },
    { id: 'training', label: 'Training', icon: 'book' },
    { id: 'documents', label: 'Documents', icon: 'folder', count: traineeDocuments.length },
    { id: 'activity', label: 'Activity', icon: 'activity', count: traineeActivity.length },
  ]

  return (
    <>
      <section className="profile-hero">
        <div className="profile-hero-main">
          <Avatar name={trainee.name} size={96} />
          <div style={{ minWidth: 0 }}>
            <div className="profile-hero-sub" style={{ marginBottom: 6 }}>
              <StatusBadge status={trainee.status} size="lg" />
              <Badge tone="neutral">{trainee.category}</Badge>
              <Badge tone="neutral">{trainee.id}</Badge>
            </div>
            <h1>{trainee.name}</h1>
            <p className="profile-hero-sub">
              <span>{trainee.position || trainee.program}</span>
              <span aria-hidden="true">·</span>
              <span>{trainee.division}</span>
              <span aria-hidden="true">·</span>
              <span>{trainee.section}</span>
            </p>
            <p className="profile-hero-sub">
              <span>Supervisor: {trainee.supervisor}</span>
              <span aria-hidden="true">·</span>
              <span>{trainee.start} to {trainee.end}</span>
            </p>
          </div>
        </div>
        <div className="profile-hero-actions">
          <Button icon="edit" onClick={openEdit}>Edit profile</Button>
          <Button icon="folder" onClick={() => setTab('documents')}>Documents</Button>
          <PrimaryButton icon="download" onClick={() => { addAudit('Trainee Profile', 'Exported trainee record', trainee.id, `Trainee record package generated for ${trainee.name}.`); notify('Trainee record package generated', { tone: 'info' }) }}>Export record</PrimaryButton>
        </div>
        <div className="profile-hero-metrics">
          <div className="profile-hero-metric"><span>Attendance</span><strong>{trainee.attendance}%</strong><small>October 2026</small></div>
          <div className="profile-hero-metric"><span>Performance</span><strong>{trainee.performance || '—'}</strong><small>{trainee.rating || 'Not yet assessed'}</small></div>
          <div className="profile-hero-metric"><span>Assignments</span><strong>{trainee.tasksDone}/{trainee.tasksTotal}</strong><small>{completedTasks} completed</small></div>
          <div className="profile-hero-metric"><span>Assessments</span><strong>{trainee.assessmentsDone}/{trainee.assessmentsTotal}</strong><small>Finalised</small></div>
          <div className="profile-hero-metric"><span>Overall progress</span><strong>{overallProgress}%</strong><small>Weighted</small></div>
        </div>
      </section>

      <Card cardFlush>
        <div style={{ padding: '0 20px' }}>
          <Tabs tabs={tabs} value={tab} onChange={setTab} />
        </div>
        <div className="tab-panel" style={{ padding: 20 }} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {tab === 'overview' && (
            <>
              <div className="stats-grid four">
                <StatCard label="Training progress" value={`${overallProgress}%`} icon="target" helper={`${trainee.start} to ${trainee.end}`} />
                <StatCard label="Attendance rate" value={`${trainee.attendance}%`} icon="calendar-check" tone="success" helper={`${breakdown.present} days present in October`} />
                <StatCard label="Performance score" value={trainee.performance || '—'} icon="award" tone="info" helper={trainee.rating || 'Not yet assessed'} />
                <StatCard label="Monthly allowance" value={trainee.allowance ? `RM ${trainee.allowance.toLocaleString()}` : '—'} icon="credit" tone="warning" helper="Effective-dated rate" />
              </div>

              <div className="grid-2-1">
                <div style={{ display: 'grid', gap: 18 }}>
                  <Card>
                    <CardHeader title="Contact information" description="Identity and communication details held for this trainee." icon="user" />
                    <DetailList
                      columns={2}
                      items={[
                        { label: 'Email', value: trainee.email },
                        { label: 'Contact number', value: trainee.phone },
                        { label: 'Location', value: trainee.location },
                        { label: 'Nationality', value: trainee.nationality },
                        { label: 'Date of birth', value: trainee.dateOfBirth },
                        { label: 'Emergency contact', value: `${trainee.supervisor} · Supervisor` },
                      ]}
                    />
                  </Card>

                  <Card>
                    <CardHeader
                      title="Current assignments"
                      description="Tasks owned by the trainee right now."
                      icon="tasks"
                      actions={<SecondaryButton size="sm" icon="arrow-right" onClick={() => setTab('tasks')}>View all</SecondaryButton>}
                    />
                    {tasks.length ? (
                      <DataTable
                        dense
                        stickyHeader={false}
                        rowKey={row => row.id}
                        columns={[
                          { key: 'title', header: 'Assignment', render: row => <div className="table-cell-primary-copy"><strong>{row.title}</strong><small>{row.module}</small></div> },
                          { key: 'dueDate', header: 'Due', width: '120px' },
                          { key: 'progress', header: 'Progress', width: '150px', render: row => <ProgressBar value={row.progress} size="sm" showLabel={false} tone={row.status === 'Overdue' ? 'danger' : 'primary'} /> },
                          { key: 'status', header: 'Status', width: '130px', render: row => <StatusBadge status={row.status} /> },
                        ]}
                        rows={tasks.slice(0, 4)}
                      />
                    ) : (
                      <EmptyState compact icon="tasks" title="No assignments yet" body="Tasks assigned to this trainee will appear here." />
                    )}
                  </Card>
                </div>

                <div style={{ display: 'grid', gap: 18 }}>
                  <Card>
                    <CardHeader title="Training period" description="Approved placement window." icon="calendar" />
                    <div className="training-dates vertical">
                      <KeyValue label="Start date" value={trainee.start} />
                      <KeyValue label="Approved end" value={trainee.end} />
                      <KeyValue label="Programme" value={trainee.program} />
                      <KeyValue label="Supervisor" value={trainee.supervisor} />
                      <KeyValue label="Monthly allowance" value={trainee.allowance ? `RM ${trainee.allowance.toLocaleString()}` : '—'} />
                    </div>
                    <div style={{ marginTop: 16, display: 'grid', gap: 12 }}>
                      <ProgressBar label="Programme completion" value={overallProgress} tone="primary" />
                      <ProgressBar label="Attendance" value={trainee.attendance} tone="success" />
                      <ProgressBar label="Assignments" value={taskProgress} tone="accent" />
                      <ProgressBar label="Assessments" value={assessmentProgress} tone="info" />
                    </div>
                  </Card>

                  <Card>
                    <CardHeader title="Attendance summary" description="October 2026 record." icon="calendar-check" />
                    <div className="metric-strip">
                      <MetricTile label="Present" value={breakdown.present} tone="success" />
                      <MetricTile label="Late" value={breakdown.late} tone="warning" />
                      <MetricTile label="Absent" value={breakdown.absent} tone="danger" />
                      <MetricTile label="Leave" value={breakdown.leave} tone="info" />
                    </div>
                  </Card>
                </div>
              </div>
            </>
          )}

          {tab === 'attendance' && (
            <>
              <div className="stats-grid four">
                <StatCard label="Attendance rate" value={`${trainee.attendance}%`} icon="calendar-check" tone="success" helper="Verified monthly summary" />
                <StatCard label="Days present" value={breakdown.present} icon="check-circle" helper="October 2026" />
                <StatCard label="Late arrivals" value={breakdown.late} icon="clock" tone="warning" helper="Reviewed by supervisor" />
                <StatCard label="Absent days" value={breakdown.absent} icon="alert-triangle" tone="danger" helper="Excluded from allowance" />
              </div>

              <Card>
                <CardHeader
                  title={`${monthLabel(9)} 2026`}
                  description="Daily attendance imported from BSMS / eTagMe and verified by the supervisor."
                  icon="calendar"
                  actions={<Badge tone="success" dot>Verified</Badge>}
                />
                <Calendar records={attendance} />
              </Card>

              <Card>
                <CardHeader title="Attendance history" description="Six-period verification trend." icon="activity" />
                <BarChart
                  height={190}
                  data={[
                    { label: 'May', value: 93 }, { label: 'Jun', value: 95 }, { label: 'Jul', value: 94 },
                    { label: 'Aug', value: 96 }, { label: 'Sep', value: 95 }, { label: 'Oct', value: trainee.attendance },
                  ]}
                  suffix="%"
                />
              </Card>
            </>
          )}

          {tab === 'tasks' && (
            tasks.length ? (
              <DataTable
                rowKey={row => row.id}
                columns={[
                  { key: 'title', header: 'Task', sortable: true, render: row => <div className="table-cell-primary-copy"><strong>{row.title}</strong><small>{row.id} · {row.module}</small></div> },
                  { key: 'supervisor', header: 'Supervisor', sortable: true },
                  { key: 'dueDate', header: 'Due date', sortable: true, width: '130px' },
                  { key: 'priority', header: 'Priority', width: '110px', render: row => <span className={`priority priority-${row.priority.toLowerCase()}`}>{row.priority}</span> },
                  { key: 'progress', header: 'Progress', width: '170px', render: row => <ProgressBar value={row.progress} size="sm" showLabel={false} tone={row.status === 'Overdue' ? 'danger' : 'primary'} /> },
                  { key: 'status', header: 'Status', width: '140px', render: row => <StatusBadge status={row.status} /> },
                ]}
                rows={tasks}
                caption="Trainee assignments"
              />
            ) : (
              <EmptyState icon="tasks" title="No assignments recorded" body="Tasks and assignments issued to this trainee will appear here." action={<PrimaryButton icon="plus" onClick={() => navigate('/tasks')}>Create assignment</PrimaryButton>} />
            )
          )}

          {tab === 'assessments' && (
            <>
              <div className="grid-2-1">
                <Card cardFlush>
                  <div style={{ padding: '20px 20px 0' }}>
                    <CardHeader title="Assessment history" description="Supervisor, self and quiz assessments for this trainee." icon="award" />
                  </div>
                  {assessments.length ? (
                    <DataTable
                      rowKey={row => row.id}
                      columns={[
                        { key: 'name', header: 'Assessment', sortable: true, render: row => <div className="table-cell-primary-copy"><strong>{row.name}</strong><small>{row.id}</small></div> },
                        { key: 'evaluator', header: 'Evaluator', sortable: true },
                        { key: 'date', header: 'Date', sortable: true, width: '130px' },
                        { key: 'score', header: 'Score', width: '110px', render: row => row.score == null ? <span className="muted">—</span> : <strong className="text-strong">{row.score}</strong> },
                        { key: 'rating', header: 'Rating', render: row => row.rating || <span className="muted">Awaiting</span> },
                        { key: 'status', header: 'Status', width: '140px', render: row => <StatusBadge status={row.status} /> },
                      ]}
                      rows={assessments}
                      caption="Assessment history"
                    />
                  ) : (
                    <EmptyState compact icon="award" title="No assessments yet" body="Assessments are created near the end of the approved training period." />
                  )}
                </Card>

                <div style={{ display: 'grid', gap: 18 }}>
                  <Card>
                    <CardHeader title="Overall performance" description="Weighted supervisor score." icon="target" />
                    <div style={{ display: 'grid', justifyItems: 'center', gap: 14 }}>
                      <RadialProgress value={trainee.performance || 0} size={140} tone={trainee.performance >= 85 ? 'success' : 'primary'} sublabel="Score" label={trainee.rating || 'Not assessed'} />
                      <p className="muted small" style={{ textAlign: 'center' }}>
                        {assessments.find(entry => entry.comments)?.comments || 'Supervisor feedback will appear here once an assessment is finalised.'}
                      </p>
                    </div>
                  </Card>
                  <Card>
                    <CardHeader title="Supervisor commentary" description="Latest recorded feedback." icon="file-text" />
                    {assessments.length ? (
                      <ul className="list-stack">
                        {assessments.map(entry => (
                          <li className="action-row" key={entry.id}>
                            <span><strong>{entry.name}</strong><small>{entry.comments}</small></span>
                            <Badge tone={entry.score ? 'success' : 'neutral'}>{entry.score ? `${entry.score}` : 'Pending'}</Badge>
                          </li>
                        ))}
                      </ul>
                    ) : <EmptyState compact icon="file-text" title="No commentary recorded" body="Finalised assessment comments are shown here." />}
                  </Card>
                </div>
              </div>
            </>
          )}

          {tab === 'training' && (
            <>
              <div className="grid-2-1">
                <Card>
                  <CardHeader title="Programme journey" description="Standard milestones for this training programme." icon="book" />
                  <ol className="timeline">
                    {trainingMilestones.map((milestone, index) => {
                      const state = index < 1 ? 'done' : index === 1 ? 'active' : ''
                      return (
                        <li className={`timeline-item ${state}`} key={milestone.label}>
                          <span className="timeline-marker">{state === 'done' ? '✓' : index + 1}</span>
                          <div className="timeline-body"><span className="timeline-title">{milestone.label}</span><span className="timeline-meta">{milestone.meta}</span></div>
                        </li>
                      )
                    })}
                  </ol>
                </Card>
                <div style={{ display: 'grid', gap: 18 }}>
                  <Card>
                    <CardHeader title="Training details" icon="target" />
                    <DetailList
                      items={[
                        { label: 'Programme', value: trainee.program },
                        { label: 'Category', value: trainee.category },
                        { label: 'Position', value: trainee.position },
                        { label: 'Department', value: trainee.division },
                        { label: 'Section', value: trainee.section },
                        { label: 'Supervisor', value: trainee.supervisor },
                        { label: 'Start date', value: trainee.start },
                        { label: 'Approved end', value: trainee.end },
                      ]}
                    />
                  </Card>
                  <Card>
                    <CardHeader title="Competency progress" description="Weighted development indicators." icon="trending-up" />
                    <div style={{ display: 'grid', gap: 14 }}>
                      <ProgressBar label="Knowledge" value={Math.min(100, trainee.performance + 4)} tone="primary" />
                      <ProgressBar label="Practical skills" value={Math.max(0, trainee.performance - 6)} tone="accent" />
                      <ProgressBar label="Collaboration" value={Math.min(100, trainee.attendance - 1)} tone="success" />
                      <ProgressBar label="Compliance" value={Math.max(0, trainee.attendance - 4)} tone="info" />
                    </div>
                  </Card>
                </div>
              </div>
            </>
          )}

          {tab === 'documents' && (
            <Card cardFlush>
              <div style={{ padding: '20px 20px 0' }}>
                <CardHeader
                  title="Trainee documents"
                  description="Documents attached to this record. Access is audit logged."
                  icon="folder"
                  actions={<PrimaryButton size="sm" icon="upload">Upload document</PrimaryButton>}
                />
              </div>
              <DataTable
                rowKey={row => row.name}
                columns={[
                  { key: 'name', header: 'Document', sortable: true, render: row => <div className="table-cell-primary"><span className="document-list-icon" style={{ width: 32, height: 38 }}>PDF</span><span className="table-cell-primary-copy"><strong>{row.name}</strong><small>{row.type}</small></span></div> },
                  { key: 'version', header: 'Version' },
                  { key: 'status', header: 'Status', render: row => <StatusBadge status={row.status} /> },
                  { key: 'updated', header: 'Last updated', sortable: true },
                  { key: 'actions', header: '', width: '140px', render: row => (
                    <div className="row-actions">
                      <Button size="sm" icon="eye" onClick={() => { addAudit('Documents', 'Viewed trainee document', row.name, `${row.name} for ${trainee.name} opened from the trainee profile.`); notify(`${row.name} opened`, { tone: 'info' }) }}>View</Button>
                      <Button size="sm" icon="download" variant="ghost">Download</Button>
                    </div>
                  ) },
                ]}
                rows={traineeDocuments}
                caption="Trainee documents"
              />
            </Card>
          )}

          {tab === 'activity' && (
            <Card>
              <CardHeader title="Activity history" description="Chronological record of actions affecting this trainee." icon="activity" actions={<Badge tone="neutral">{traineeActivity.length} events</Badge>} />
              <ol className="timeline">
                {traineeActivity.map((entry, index) => (
                  <li className={`timeline-item ${index === 0 ? 'active' : 'done'}`} key={entry.title}>
                    <span className="timeline-marker">{index === 0 ? index + 1 : <span aria-hidden="true">✓</span>}</span>
                    <div className="timeline-body">
                      <span className="timeline-title">{entry.title}</span>
                      <span className="timeline-meta">{entry.detail}</span>
                      <span className="timeline-meta">{entry.date} · {entry.actor}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          )}
        </div>
      </Card>

      <Modal
        open={editing}
        onClose={() => setEditing(false)}
        title="Edit permitted fields"
        description={`Changes to ${trainee.name} are audit logged.`}
        icon="edit"
        size="md"
        footer={
          <>
            <Button onClick={() => setEditing(false)}>Cancel</Button>
            <PrimaryButton icon="save" onClick={saveEdit}>Save changes</PrimaryButton>
          </>
        }
      >
        {draft && (
          <div className="form-grid cols-2">
            <Field label="Department">
              <TextInput value={draft.division} onChange={event => setDraft({ ...draft, division: event.target.value })} />
            </Field>
            <Field label="Section">
              <TextInput value={draft.section} onChange={event => setDraft({ ...draft, section: event.target.value })} />
            </Field>
            <Field label="Training programme">
              <SelectInput value={draft.program} onChange={event => setDraft({ ...draft, program: event.target.value })}>
                {[trainee.program, 'Software Engineering Track', 'Cyber Security Track', 'Finance & Records Track', 'Leadership Development Track'].filter(Boolean).map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Supervisor" hint="Assignment changes require a placement decision record.">
              <TextInput value={draft.supervisor} onChange={event => setDraft({ ...draft, supervisor: event.target.value })} />
            </Field>
            <div style={{ gridColumn: '1 / -1' }}>
              <Notice tone="warning" title="Audited change">Category, training dates and allowance are controlled by the onboarding and allowance workflows and cannot be edited here.</Notice>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

function Calendar({ records }) {
  if (!records.length) return <EmptyState compact icon="calendar" title="No attendance records" body="Attendance records appear once the monthly import completes." />

  const first = records[0]
  const leading = (first.weekday + 6) % 7
  const cells = [...Array.from({ length: leading }, () => null), ...records]

  return (
    <div>
      <ul className="legend-inline" style={{ marginBottom: 12 }}>
        <li><span className="calendar-day-status calendar-present">Present</span></li>
        <li><span className="calendar-day-status calendar-late">Late</span></li>
        <li><span className="calendar-day-status calendar-leave">Leave</span></li>
        <li><span className="calendar-day-status calendar-absent">Absent</span></li>
        <li><span className="calendar-day-status calendar-rest">Rest day</span></li>
      </ul>
      <div className="calendar">
        <div className="calendar-head">{CALENDAR_DAYS.map(day => <span key={day}>{day}</span>)}</div>
        <div className="calendar-grid">
          {cells.map((record, index) => {
            if (!record) return <div className="calendar-day blank" key={`blank-${index}`} />
            const isToday = record.day === 5 && record.date.includes('October')
            return (
              <div className={`calendar-day ${isToday ? 'today' : ''} ${record.status === 'Rest Day' ? 'rest' : ''}`} key={record.day}>
                <span className="calendar-day-number">{record.day}</span>
                <span className={`calendar-day-status ${STATUS_CLASS[record.status]}`}>{record.status}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
