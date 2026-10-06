import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChartFrame, HorizontalBars } from '../components/Charts'
import {
  ActionMenu, Avatar, Badge, Button, Card, CardHeader, DataTable, DateInput, EmptyState, Field, Fieldset, FilterBar, Modal, Notice,
  PageHeader, Pagination, PrimaryButton, ProgressBar, SearchInput, SegmentedControl, SelectInput, StatCard, StatusBadge, TextInput,
} from '../components/UI'
import { taskRecords as seedTasks, traineeDirectory } from '../mockData'
import { useApp } from '../context/AppContext'
import { formatDateInput, nextPrefixedId, sortRecords } from '../utils'

const STATUSES = ['Not Started', 'In Progress', 'Under Review', 'Completed', 'Overdue']
const STATUS_PROGRESSION = {
  'Not Started': 'In Progress',
  'In Progress': 'Under Review',
  'Under Review': 'Completed',
  Overdue: 'In Progress',
}
const PRIORITIES = ['High', 'Medium', 'Low']

const EMPTY_TASK = { title: '', trainee: '', supervisor: '', dueDate: '', priority: 'Medium', module: 'Technical' }

export default function Tasks() {
  const navigate = useNavigate()
  const { addAudit, notify } = useApp()
  const [rows, setRows] = useState(seedTasks)
  const [view, setView] = useState('board')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [priority, setPriority] = useState('All')
  const [assignee, setAssignee] = useState('All')
  const [dueFrom, setDueFrom] = useState('')
  const [dueTo, setDueTo] = useState('')
  const [sort, setSort] = useState({ key: 'dueDate', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [showCreate, setShowCreate] = useState(false)
  const [draft, setDraft] = useState(EMPTY_TASK)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const assignees = useMemo(() => ['All', ...Array.from(new Set(traineeDirectory.map(row => row.name))).sort()], [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const from = dueFrom ? new Date(dueFrom).getTime() : null
    const to = dueTo ? new Date(dueTo).getTime() : null
    return rows.filter(row => {
      if (status !== 'All' && row.status !== status) return false
      if (priority !== 'All' && row.priority !== priority) return false
      if (assignee !== 'All' && row.trainee !== assignee) return false
      if (from && new Date(row.dueDate).getTime() < from) return false
      if (to && new Date(row.dueDate).getTime() > to) return false
      if (!needle) return true
      return `${row.title} ${row.trainee} ${row.supervisor} ${row.module} ${row.id}`.toLowerCase().includes(needle)
    })
  }, [rows, query, status, priority, assignee, dueFrom, dueTo])

  const sorted = useMemo(() => sortRecords(filtered, sort, ['dueDate']), [filtered, sort])

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize
    return sorted.slice(start, start + pageSize)
  }, [sorted, page, pageSize])

  useEffect(() => { setPage(1) }, [query, status, priority, assignee, dueFrom, dueTo, pageSize])

  const grouped = useMemo(() => {
    const columnar = STATUSES.map(entry => ({ status: entry, items: filtered.filter(row => row.status === entry) }))
    return view === 'board' ? columnar : null
  }, [filtered, view])

  const reset = () => { setQuery(''); setStatus('All'); setPriority('All'); setAssignee('All'); setDueFrom(''); setDueTo('') }

  const advance = row => {
    const next = STATUS_PROGRESSION[row.status]
    if (!next) {
      notify(`${row.title} is already completed.`, { tone: 'info' })
      return
    }
    setRows(current => current.map(entry => (entry.id === row.id ? { ...entry, status: next, progress: next === 'Completed' ? 100 : entry.progress } : entry)))
    addAudit('Tasks', 'Updated assignment status', row.id, `${row.title} moved from ${row.status} to ${next}.`)
    notify(`${row.title} moved to ${next}`)
  }

  const submit = event => {
    event.preventDefault()
    setSubmitted(true)
    const found = {}
    if (!draft.title.trim()) found.title = 'Task title is required'
    if (!draft.trainee) found.trainee = 'Select the assigned trainee'
    if (!draft.dueDate) found.dueDate = 'Due date is required'
    setErrors(found)
    if (Object.keys(found).length) { notify('Correct the highlighted fields before saving.', { tone: 'error' }); return }

    const next = {
      id: nextPrefixedId(rows, 'TSK-', 4), title: draft.title, trainee: draft.trainee,
      traineeId: traineeDirectory.find(row => row.name === draft.trainee)?.id || '',
      supervisor: draft.supervisor || 'Pending assignment', dueDate: formatDateInput(draft.dueDate), priority: draft.priority,
      progress: 0, status: 'Not Started', module: draft.module,
    }
    setRows(current => [next, ...current])
    addAudit('Tasks', 'Created assignment', next.id, `${next.title} assigned to ${next.trainee} with a due date of ${next.dueDate}.`)
    notify(`Assignment created for ${next.trainee}`)
    setDraft(EMPTY_TASK); setErrors({}); setSubmitted(false); setShowCreate(false)
  }

  const completed = filtered.filter(row => row.status === 'Completed').length
  const overdue = filtered.filter(row => row.status === 'Overdue').length
  const avgProgress = filtered.length ? Math.round(filtered.reduce((sum, row) => sum + row.progress, 0) / filtered.length) : 0

  return (
    <>
      <PageHeader
        eyebrow="Work Management"
        title="Tasks & assignments"
        description="Plan, assign and track work owned by trainees across every supervised programme."
        actions={
          <>
            <SegmentedControl
              ariaLabel="View mode"
              value={view}
              onChange={setView}
              options={[{ value: 'board', label: 'Board', icon: 'grid' }, { value: 'table', label: 'Table', icon: 'list' }]}
            />
            <PrimaryButton icon="plus" onClick={() => setShowCreate(true)}>New assignment</PrimaryButton>
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Open assignments" value={filtered.filter(row => row.status !== 'Completed').length} icon="tasks" helper={`${filtered.length} in current filter`} />
        <StatCard label="Completed" value={completed} icon="check-circle" tone="success" helper={`${Math.round((completed / (filtered.length || 1)) * 100)}% of filtered work`} />
        <StatCard label="Overdue" value={overdue} icon="alert-triangle" tone="danger" helper="Requires supervisor follow-up" trendDirection="down" trend="1 fewer" />
        <StatCard label="Average progress" value={`${avgProgress}%`} icon="trending-up" tone="info" helper="Across filtered assignments" />
      </div>

      <FilterBar summary={`${filtered.length} of ${rows.length} assignments`} actions={<Button size="sm" variant="ghost" icon="x" onClick={reset}>Clear filters</Button>}>
        <Field className="field-search" label="Search" htmlFor="task-search">
          <SearchInput id="task-search" placeholder="Task, trainee, supervisor or module" value={query} onChange={event => setQuery(event.target.value)} />
        </Field>
        <Field label="Assignee" htmlFor="task-assignee">
          <SelectInput id="task-assignee" value={assignee} onChange={event => setAssignee(event.target.value)}>
            {assignees.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Status" htmlFor="task-status">
          <SelectInput id="task-status" value={status} onChange={event => setStatus(event.target.value)}>
            {['All', ...STATUSES].map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Priority" htmlFor="task-priority">
          <SelectInput id="task-priority" value={priority} onChange={event => setPriority(event.target.value)}>
            {['All', ...PRIORITIES].map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Due from" htmlFor="task-from">
          <DateInput id="task-from" value={dueFrom} onChange={event => setDueFrom(event.target.value)} />
        </Field>
        <Field label="Due to" htmlFor="task-to">
          <DateInput id="task-to" value={dueTo} onChange={event => setDueTo(event.target.value)} />
        </Field>
      </FilterBar>

      {view === 'board' ? (
        filtered.length ? (
          <div className="task-board">
            {grouped.map(column => (
              <div className="task-group" key={column.status}>
                <div className="task-group-head">
                  <strong>{column.status}</strong>
                  <Badge tone={column.status === 'Overdue' ? 'danger' : column.status === 'Completed' ? 'success' : 'neutral'}>{column.items.length}</Badge>
                </div>
                {column.items.map(task => (
                  <article className="task-card" key={task.id}>
                    <div className="task-card-head">
                      <span className="task-card-title">{task.title}</span>
                      <ActionMenu
                        label={`Actions for ${task.title}`}
                        items={[
                          task.status !== 'Completed' && { label: 'Advance status', icon: 'arrow-right', onClick: () => advance(task) },
                          { label: 'View trainee', icon: 'user', onClick: () => navigate(`/trainees/${task.traineeId}`) },
                          { label: 'Reassign', icon: 'refresh', onClick: () => notify('Reassignment workflow opened', { tone: 'info' }) },
                          { label: 'Cancel assignment', icon: 'trash', danger: true, onClick: () => notify('Cancellation requires supervisor approval', { tone: 'warning' }) },
                        ]}
                      />
                    </div>
                    <div className="task-card-meta">
                      <span><Avatar name={task.trainee} size={22} /> {task.trainee}</span>
                      <span>{task.supervisor}</span>
                    </div>
                    <div className="task-card-meta">
                      <span><Badge tone="neutral">{task.module}</Badge></span>
                      <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                      <span>Due {task.dueDate}</span>
                    </div>
                    <ProgressBar value={task.progress} size="sm" tone={task.status === 'Overdue' ? 'danger' : task.status === 'Completed' ? 'success' : 'primary'} label="Progress" />
                  </article>
                ))}
                {!column.items.length && <div className="empty-state compact"><p className="muted small">No assignments</p></div>}
              </div>
            ))}
          </div>
        ) : (
          <Card>
            <EmptyState icon="tasks" title="No assignments match these filters" body="Adjust the search or clear the filters to see the full workload." action={<Button icon="x" onClick={reset}>Clear filters</Button>} />
          </Card>
        )
      ) : (
        <Card cardFlush>
          <DataTable
            className="responsive"
            rowKey={row => row.id}
            sort={sort}
            onSortChange={setSort}
            columns={[
              { key: 'title', header: 'Task', sortable: true, render: row => <div className="table-cell-primary-copy"><strong>{row.title}</strong><small>{row.id} · {row.module}</small></div> },
              { key: 'trainee', header: 'Assigned trainee', sortable: true, render: row => <div className="table-cell-primary"><Avatar name={row.trainee} size={28} /><span className="table-cell-primary-copy"><strong>{row.trainee}</strong><small>{row.traineeId}</small></span></div> },
              { key: 'supervisor', header: 'Supervisor', sortable: true },
              { key: 'dueDate', header: 'Due date', sortable: true, sortValue: row => new Date(row.dueDate).getTime(), width: '130px' },
              { key: 'priority', header: 'Priority', width: '110px', render: row => <span className={`priority priority-${row.priority.toLowerCase()}`}>{row.priority}</span> },
              { key: 'progress', header: 'Progress', width: '170px', render: row => <ProgressBar value={row.progress} size="sm" showLabel={false} tone={row.status === 'Overdue' ? 'danger' : 'primary'} /> },
              { key: 'status', header: 'Status', width: '140px', render: row => <StatusBadge status={row.status} /> },
              {
                key: 'actions', header: '', width: '52px', render: row => (
                  <ActionMenu
                    label={`Actions for ${row.title}`}
                    items={[
                      row.status !== 'Completed' && { label: 'Advance status', icon: 'arrow-right', onClick: () => advance(row) },
                      { label: 'View trainee', icon: 'user', onClick: () => navigate(`/trainees/${row.traineeId}`) },
                    ]}
                  />
                ),
              },
            ]}
            rows={paged}
            caption="Assignments"
            empty={<EmptyState compact icon="search" title="No assignments found" body="Adjust the filters to widen the result set." />}
          />
          <div style={{ padding: '0 20px 18px' }}>
            <Pagination page={page} pageSize={pageSize} total={filtered.length} onPageChange={setPage} onPageSizeChange={setPageSize} />
          </div>
        </Card>
      )}

      <div className="two-col">
        <ChartFrame title="Workload by trainee" description="Open assignments per trainee in the current filter.">
          <HorizontalBars data={assignees.filter(a => a !== 'All').map(name => ({ label: name, value: filtered.filter(row => row.trainee === name && row.status !== 'Completed').length })).filter(entry => entry.value > 0).sort((a, b) => b.value - a.value).slice(0, 8)} suffix="" />
        </ChartFrame>
        <ChartFrame title="Status distribution" description="Assignments by workflow stage.">
          <HorizontalBars data={STATUSES.map(entry => ({ label: entry, value: filtered.filter(row => row.status === entry).length }))} />
        </ChartFrame>
      </div>

      <Notice tone="info" title="Supervisor ownership">
        Assignment progress is reported by the trainee and confirmed by the supervisor. HR maintains oversight and can reassign work where a supervisor change is recorded.
      </Notice>

      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="New assignment"
        description="Assign work to a trainee with a supervisor, priority and due date."
        icon="tasks"
        footer={
          <>
            <Button onClick={() => setShowCreate(false)}>Cancel</Button>
            <PrimaryButton icon="save" onClick={submit}>Create assignment</PrimaryButton>
          </>
        }
      >
        <form className="form-grid" onSubmit={submit} style={{ gap: 18 }} noValidate>
          <Fieldset legend="Assignment details" columns={2}>
            <Field label="Task title" required htmlFor="t-title" error={submitted ? errors.title : ''}>
              <TextInput id="t-title" value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. Complete monthly vendor reconciliation" />
            </Field>
            <Field label="Module" htmlFor="t-module">
              <SelectInput id="t-module" value={draft.module} onChange={e => setDraft({ ...draft, module: e.target.value })}>
                {['Technical', 'Project Delivery', 'Compliance', 'Allowance', 'Soft Skills', 'Documentation'].map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Assigned trainee" required htmlFor="t-trainee" error={submitted ? errors.trainee : ''}>
              <SelectInput id="t-trainee" value={draft.trainee} onChange={e => setDraft({ ...draft, trainee: e.target.value })}>
                <option value="">Select trainee</option>
                {assignees.filter(a => a !== 'All').map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Supervisor" htmlFor="t-supervisor">
              <TextInput id="t-supervisor" value={draft.supervisor} onChange={e => setDraft({ ...draft, supervisor: e.target.value })} placeholder="Pending assignment" />
            </Field>
            <Field label="Due date" required htmlFor="t-due" error={submitted ? errors.dueDate : ''}>
              <input type="date" id="t-due" className={`control ${submitted && errors.dueDate ? 'control-invalid' : ''}`} value={draft.dueDate} onChange={e => setDraft({ ...draft, dueDate: e.target.value })} />
            </Field>
            <Field label="Priority" htmlFor="t-prio">
              <SelectInput id="t-prio" value={draft.priority} onChange={e => setDraft({ ...draft, priority: e.target.value })}>
                {PRIORITIES.map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
          </Fieldset>
        </form>
      </Modal>
    </>
  )
}
