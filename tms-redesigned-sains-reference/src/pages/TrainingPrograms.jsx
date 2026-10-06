import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChartFrame, DonutChart, HorizontalBars, Legend, StackedBar } from '../components/Charts'
import {
  ActionMenu, Avatar, Badge, Button, Card, CardHeader, DataTable, EmptyState, Field, FilterBar, Modal, Notice,
  PageHeader, PrimaryButton, ProgressBar, SearchInput, SegmentedControl, SelectInput, StatCard, StatusBadge,
} from '../components/UI'
import { departments, trainingPrograms, traineeDirectory } from '../mockData'
import { useApp } from '../context/AppContext'
import { formatDateInput, nextPrefixedId } from '../utils'

const EMPTY_PROGRAM = { name: '', code: '', category: 'Industrial', department: '', duration: '6 months', seats: '', startDate: '', endDate: '', coordinator: '' }

export default function TrainingPrograms() {
  const navigate = useNavigate()
  const { addAudit, notify } = useApp()
  const [rows, setRows] = useState(trainingPrograms)
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')
  const [status, setStatus] = useState('All')
  const [category, setCategory] = useState('All')
  const [view, setView] = useState('cards')
  const [selectedId, setSelectedId] = useState(trainingPrograms[0].id)
  const [showCreate, setShowCreate] = useState(false)
  const [draft, setDraft] = useState(EMPTY_PROGRAM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const departmentsList = useMemo(() => ['All', ...Array.from(new Set(trainingPrograms.map(row => row.department))).sort()], [])
  const selected = rows.find(row => row.id === selectedId) || rows[0]

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return rows.filter(row =>
      (department === 'All' || row.department === department) &&
      (status === 'All' || row.status === status) &&
      (category === 'All' || row.category === category) &&
      (!needle || `${row.name} ${row.code} ${row.coordinator} ${row.category}`.toLowerCase().includes(needle)))
  }, [rows, query, department, status, category])

  const totalEnrolled = rows.reduce((sum, row) => sum + row.enrolled, 0)
  const totalSeats = rows.reduce((sum, row) => sum + row.seats, 0)
  const averageCompletion = Math.round(rows.reduce((sum, row) => sum + (row.completionRate * row.enrolled), 0) / (totalEnrolled || 1))
  const activeCount = rows.filter(row => row.status === 'Active').length

  const reset = () => { setQuery(''); setDepartment('All'); setStatus('All'); setCategory('All') }

  const submit = event => {
    event.preventDefault()
    setSubmitted(true)
    const found = {}
    if (!draft.name.trim()) found.name = 'Programme name is required'
    if (!draft.code.trim()) found.code = 'Programme code is required'
    if (!draft.department) found.department = 'Select a department'
    if (!draft.startDate) found.startDate = 'Start date is required'
    if (!draft.seats) found.seats = 'Enter the seat capacity'
    setErrors(found)
    if (Object.keys(found).length) { notify('Correct the highlighted fields before saving.', { tone: 'error' }); return }

    const next = {
      id: nextPrefixedId(rows, 'PRG-', 2), ...draft,
      startDate: formatDateInput(draft.startDate),
      endDate: formatDateInput(draft.endDate),
      seats: Number(draft.seats),
      enrolled: 0,
      completionRate: 0,
      status: 'Active',
    }
    setRows(current => [next, ...current])
    setSelectedId(next.id)
    addAudit('Training Programs', 'Created training programme', next.id, `${next.name} (${next.code}) created for ${next.department} with ${next.seats} seats.`)
    notify(`${next.name} created`)
    setDraft(EMPTY_PROGRAM); setErrors({}); setSubmitted(false); setShowCreate(false)
  }

  return (
    <>
      <PageHeader
        eyebrow="Training Delivery"
        title="Training programs"
        description="Programme catalogue, seat capacity, enrolment and completion for every approved training track."
        actions={
          <>
            <SegmentedControl
              ariaLabel="View mode"
              value={view}
              onChange={setView}
              options={[{ value: 'cards', label: 'Cards', icon: 'grid' }, { value: 'table', label: 'Table', icon: 'list' }]}
            />
            <Button icon="download" onClick={() => notify('Programme register exported', { tone: 'info' })}>Export</Button>
            <PrimaryButton icon="plus" onClick={() => setShowCreate(true)}>Add program</PrimaryButton>
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Active programs" value={activeCount} icon="book" helper={`${rows.length} total tracks`} />
        <StatCard label="Total seats" value={totalSeats} icon="users" tone="info" helper="Approved capacity" />
        <StatCard label="Enrolled trainees" value={totalEnrolled} icon="user-check" tone="success" helper={`${Math.round((totalEnrolled / (totalSeats || 1)) * 100)}% utilisation`} trend="4.6%" />
        <StatCard label="Average completion" value={`${averageCompletion}%`} icon="target" tone="warning" helper="Weighted across programmes" />
      </div>

      <FilterBar summary={`${filtered.length} of ${rows.length} programmes`} actions={<Button size="sm" variant="ghost" icon="x" onClick={reset}>Clear filters</Button>}>
        <Field className="field-search" label="Search" htmlFor="prg-search">
          <SearchInput id="prg-search" placeholder="Programme, code or coordinator" value={query} onChange={event => setQuery(event.target.value)} />
        </Field>
        <Field label="Department" htmlFor="prg-department">
          <SelectInput id="prg-department" value={department} onChange={event => setDepartment(event.target.value)} style={{ width: 240 }}>
            {departmentsList.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Status" htmlFor="prg-status">
          <SelectInput id="prg-status" value={status} onChange={event => setStatus(event.target.value)} style={{ width: 160 }}>
            {['All', 'Active', 'Completed'].map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Category" htmlFor="prg-category">
          <SelectInput id="prg-category" value={category} onChange={event => setCategory(event.target.value)} style={{ width: 160 }}>
            {['All', 'Industrial', 'PROTÉGÉ'].map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
      </FilterBar>

      {view === 'cards' ? (
        <div className="task-board">
          {filtered.map(row => {
            const utilisation = Math.round((row.enrolled / (row.seats || 1)) * 100)
            return (
              <article className={`task-card ${selectedId === row.id ? 'selected-row' : ''}`} key={row.id} onClick={() => setSelectedId(row.id)} tabIndex={0} onKeyDown={event => event.key === 'Enter' && setSelectedId(row.id)}>
                <div className="task-card-head">
                  <span style={{ display: 'grid', gap: 2 }}>
                    <span className="task-card-title">{row.name}</span>
                    <small className="muted">{row.code} · {row.category}</small>
                  </span>
                  <StatusBadge status={row.status} />
                </div>
                <div className="task-card-meta">
                  <span>{row.department}</span>
                  <span>{row.duration}</span>
                </div>
                <div className="task-card-meta">
                  <span><Avatar name={row.coordinator} size={22} /> {row.coordinator}</span>
                  <span>{row.startDate}</span>
                </div>
                <div>
                  <div className="progress-head"><span>Enrolment</span><strong>{row.enrolled}/{row.seats} seats</strong></div>
                  <div className="progress-track"><span className="progress-fill tone-primary" style={{ width: `${utilisation}%` }} /></div>
                </div>
                <div>
                  <div className="progress-head"><span>Completion</span><strong>{row.completionRate}%</strong></div>
                  <div className="progress-track"><span className="progress-fill tone-success" style={{ width: `${row.completionRate}%` }} /></div>
                </div>
                <div className="task-card-meta" style={{ justifyContent: 'space-between' }}>
                  <span>{row.endDate}</span>
                  <ActionMenu
                    label={`Actions for ${row.name}`}
                    items={[
                      { label: 'View enrolled trainees', icon: 'users', onClick: () => navigate('/trainees') },
                      { label: 'Open report', icon: 'bar-chart', onClick: () => navigate('/reports') },
                      { label: 'Edit programme', icon: 'edit', onClick: () => notify('Programme editing is an administrator action', { tone: 'warning' }) },
                    ]}
                  />
                </div>
              </article>
            )
          })}
          {!filtered.length && (
            <Card><EmptyState icon="book" title="No programmes match" body="Adjust the search or clear the department and status filters." action={<Button icon="x" onClick={reset}>Clear filters</Button>} /></Card>
          )}
        </div>
      ) : (
        <Card cardFlush>
          <DataTable
            className="responsive"
            rowKey={row => row.id}
            selectedKey={selectedId}
            onRowClick={row => setSelectedId(row.id)}
            columns={[
              { key: 'name', header: 'Programme', sortable: true, render: row => <div className="table-cell-primary-copy"><strong>{row.name}</strong><small>{row.code} · {row.category}</small></div> },
              { key: 'department', header: 'Department', sortable: true },
              { key: 'coordinator', header: 'Coordinator', sortable: true },
              { key: 'duration', header: 'Duration', width: '120px' },
              { key: 'startDate', header: 'Start', sortable: true, width: '130px' },
              { key: 'endDate', header: 'End', sortable: true, width: '130px' },
              {
                key: 'enrolled', header: 'Enrolment', sortable: true, width: '180px',
                render: row => <div style={{ display: 'grid', gap: 4, minWidth: 110 }}><small className="muted">{row.enrolled}/{row.seats} seats</small><ProgressBar value={Math.round((row.enrolled / (row.seats || 1)) * 100)} size="sm" showLabel={false} /></div>,
              },
              { key: 'completionRate', header: 'Completion', sortable: true, width: '150px', render: row => <ProgressBar value={row.completionRate} size="sm" tone="success" /> },
              { key: 'status', header: 'Status', width: '130px', render: row => <StatusBadge status={row.status} /> },
            ]}
            rows={filtered}
            caption="Training programmes"
            empty={<EmptyState compact icon="search" title="No programmes found" body="Clear the filters to widen the result set." />}
          />
        </Card>
      )}

      <div className="grid-2-1">
        <Card>
          <CardHeader
            title={selected?.name || 'Programme detail'}
            description={`${selected?.code} · ${selected?.department}`}
            icon="book"
            actions={<StatusBadge status={selected?.status} />}
          />
          {selected && (
            <>
              <div style={{ display: 'grid', gap: 14 }}>
                <ProgressBar label="Enrolment utilisation" value={Math.round((selected.enrolled / (selected.seats || 1)) * 100)} tone="primary" />
                <ProgressBar label="Completion" value={selected.completionRate} tone="success" />
                <ProgressBar label="Seat capacity remaining" value={Math.max(0, 100 - Math.round((selected.enrolled / (selected.seats || 1)) * 100))} tone="warning" />
              </div>
              <div className="detail-list" style={{ marginTop: 16 }}>
                <div><dt>Coordinator</dt><dd>{selected.coordinator}</dd></div>
                <div><dt>Duration</dt><dd>{selected.duration}</dd></div>
                <div><dt>Training window</dt><dd>{selected.startDate} to {selected.endDate}</dd></div>
                <div><dt>Category</dt><dd>{selected.category}</dd></div>
                <div><dt>Enrolled trainees</dt><dd>{selected.enrolled} of {selected.seats} seats</dd></div>
              </div>
              <div className="footer-actions left">
                <Button size="sm" icon="users" onClick={() => navigate('/trainees')}>View enrolled trainees</Button>
                <Button size="sm" icon="bar-chart" onClick={() => navigate('/reports')}>Programme report</Button>
              </div>
            </>
          )}
        </Card>

        <div style={{ display: 'grid', gap: 18 }}>
          <ChartFrame title="Enrolment by programme" description="Seats filled against approved capacity.">
            <HorizontalBars data={rows.map(row => ({ label: row.code, value: row.enrolled, display: `${row.enrolled}/${row.seats}` }))} />
          </ChartFrame>
          <ChartFrame title="Programme mix" description="Active and completed tracks.">
            <div style={{ display: 'grid', justifyItems: 'center', gap: 14 }}>
              <DonutChart
                size={136}
                thickness={16}
                total={rows.length}
                data={[{ label: 'Active', value: activeCount, color: '#1F4E8C' }, { label: 'Completed', value: rows.length - activeCount, color: '#0E9BB0' }]}
                centerValue={rows.length}
                centerLabel="Tracks"
              />
              <Legend items={[{ label: 'Active', value: activeCount }, { label: 'Completed', value: rows.length - activeCount }]} />
            </div>
          </ChartFrame>
        </div>
      </div>

      <ChartFrame title="Capacity utilisation" description="Enrolment and completion across every track." legend={<Legend items={[{ label: 'Enrolled', tone: 'primary' }, { label: 'Remaining', tone: 'warning' }]} />}>
        {rows.map(row => (
          <div key={row.id} style={{ display: 'grid', gap: 6, marginBottom: 12 }}>
            <div className="hbar-head"><span className="hbar-label">{row.name}</span><strong className="hbar-value">{Math.round((row.enrolled / (row.seats || 1)) * 100)}%</strong></div>
            <StackedBar segments={[{ label: 'Enrolled', value: row.enrolled, color: '#1F4E8C' }, { label: 'Remaining', value: Math.max(row.seats - row.enrolled, 0), color: '#E6EBF2' }]} height={10} />
          </div>
        ))}
      </ChartFrame>

      <Notice tone="info" title="Programme governance">
        Training programmes are created by group administration. Supervisors enrol trainees through the onboarding workflow and confirm completion near the approved end date.
      </Notice>

      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Add training program"
        description="Register a new approved training track."
        icon="book"
        footer={
          <>
            <Button onClick={() => setShowCreate(false)}>Cancel</Button>
            <PrimaryButton icon="save" onClick={submit}>Save program</PrimaryButton>
          </>
        }
      >
        <form className="form-grid" onSubmit={submit} style={{ gap: 18 }} noValidate>
          <Field label="Programme name" required htmlFor="p-name" error={submitted ? errors.name : ''}>
            <input id="p-name" className={`control ${submitted && errors.name ? 'control-invalid' : ''}`} value={draft.name} onChange={event => setDraft({ ...draft, name: event.target.value })} placeholder="e.g. Software Engineering Track" />
          </Field>
          <Field label="Programme code" required htmlFor="p-code" error={submitted ? errors.code : ''} hint="e.g. TS-SE-26">
            <input id="p-code" className={`control ${submitted && errors.code ? 'control-invalid' : ''}`} value={draft.code} onChange={event => setDraft({ ...draft, code: event.target.value })} placeholder="TS-XX-26" />
          </Field>
          <Field label="Category" htmlFor="p-category">
            <SelectInput id="p-category" value={draft.category} onChange={event => setDraft({ ...draft, category: event.target.value })}>
              <option>Industrial</option><option>PROTÉGÉ</option>
            </SelectInput>
          </Field>
          <Field label="Department" required htmlFor="p-department" error={submitted ? errors.department : ''}>
            <SelectInput id="p-department" value={draft.department} onChange={event => setDraft({ ...draft, department: event.target.value })}>
              <option value="">Select department</option>
              {departments.map(value => <option key={value.name}>{value.name}</option>)}
            </SelectInput>
          </Field>
          <Field label="Duration" htmlFor="p-duration">
            <SelectInput id="p-duration" value={draft.duration} onChange={event => setDraft({ ...draft, duration: event.target.value })}>
              {['3 months', '6 months', '12 months'].map(value => <option key={value}>{value}</option>)}
            </SelectInput>
          </Field>
          <Field label="Seat capacity" required htmlFor="p-seats" error={submitted ? errors.seats : ''}>
            <input id="p-seats" type="number" min="1" className={`control ${submitted && errors.seats ? 'control-invalid' : ''}`} value={draft.seats} onChange={event => setDraft({ ...draft, seats: event.target.value })} placeholder="e.g. 12" />
          </Field>
          <Field label="Start date" required htmlFor="p-start" error={submitted ? errors.startDate : ''}>
            <input type="date" id="p-start" className={`control ${submitted && errors.startDate ? 'control-invalid' : ''}`} value={draft.startDate} onChange={event => setDraft({ ...draft, startDate: event.target.value })} />
          </Field>
          <Field label="End date" htmlFor="p-end">
            <input type="date" id="p-end" className="control" value={draft.endDate} onChange={event => setDraft({ ...draft, endDate: event.target.value })} />
          </Field>
          <Field label="Coordinator" htmlFor="p-coordinator">
            <input id="p-coordinator" className="control" value={draft.coordinator} onChange={event => setDraft({ ...draft, coordinator: event.target.value })} placeholder="Supervisor name" />
          </Field>
        </form>
      </Modal>
    </>
  )
}
