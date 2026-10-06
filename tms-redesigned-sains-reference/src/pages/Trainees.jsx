import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  ActionMenu, Avatar, Badge, Button, Card, DataTable, DateInput, Field, Fieldset, FilterBar, Modal,
  Notice, PageHeader, Pagination, PrimaryButton, SearchInput, SelectInput, StatCard, StatusBadge, downloadFile, toCsv, toExcel,
} from '../components/UI'
import { HorizontalBars, ChartFrame } from '../components/Charts'
import { traineeDirectory as seedDirectory } from '../mockData'
import { useApp } from '../context/AppContext'
import { formatDateInput, nextPrefixedId, sortRecords } from '../utils'

const STATUS_OPTIONS = ['All', 'Active', 'On Leave', 'Completed', 'Inactive', 'Terminated']

const EMPTY_DRAFT = {
  firstName: '', lastName: '', email: '', phone: '', nric: '', nationality: 'Malaysian', dateOfBirth: '',
  department: '', section: '', program: '', position: '', supervisor: '', category: 'Industrial',
  startDate: '', duration: '6 months', allowance: 'RM 900.00', emergencyName: '', emergencyRelation: 'Parent', emergencyPhone: '',
}

function validate(draft) {
  const errors = {}
  if (!draft.firstName.trim()) errors.firstName = 'First name is required'
  if (!draft.lastName.trim()) errors.lastName = 'Last name is required'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(draft.email)) errors.email = 'Enter a valid email address'
  if (!draft.phone.trim()) errors.phone = 'Contact number is required'
  if (!draft.department) errors.department = 'Select a department'
  if (!draft.program) errors.program = 'Select a training programme'
  if (!draft.startDate) errors.startDate = 'Start date is required'
  if (!draft.emergencyName.trim()) errors.emergencyName = 'Emergency contact name is required'
  return errors
}

export default function Trainees() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { addAudit, notify } = useApp()

  const [rows, setRows] = useState(seedDirectory)
  const [query, setQuery] = useState(params.get('q') || '')
  const [department, setDepartment] = useState('All')
  const [program, setProgram] = useState('All')
  const [status, setStatus] = useState('All')
  const [joinedFrom, setJoinedFrom] = useState('')
  const [joinedTo, setJoinedTo] = useState('')
  const [sort, setSort] = useState({ key: 'name', direction: 'asc' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)
  const [showCreate, setShowCreate] = useState(params.get('new') === '1')
  const [draft, setDraft] = useState(EMPTY_DRAFT)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setQuery(params.get('q') || '')
    setShowCreate(params.get('new') === '1')
  }, [params])

  const departments = useMemo(() => ['All', ...Array.from(new Set(seedDirectory.map(t => t.division))).sort()], [])
  const programs = useMemo(() => ['All', ...Array.from(new Set(seedDirectory.map(t => t.program).filter(Boolean))).sort()], [])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const from = joinedFrom ? new Date(joinedFrom).getTime() : null
    const to = joinedTo ? new Date(joinedTo).getTime() : null
    return rows.filter(row => {
      if (department !== 'All' && row.division !== department) return false
      if (program !== 'All' && row.program !== program) return false
      if (status !== 'All' && row.status !== status) return false
      if (from && new Date(row.start).getTime() < from) return false
      if (to && new Date(row.start).getTime() > to) return false
      if (!needle) return true
      return `${row.name} ${row.id} ${row.division} ${row.section} ${row.program} ${row.supervisor}`.toLowerCase().includes(needle)
    })
  }, [rows, query, department, program, status, joinedFrom, joinedTo])

  const sorted = useMemo(() => sortRecords(filtered, sort, ['start']), [filtered, sort])

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize
    return sorted.slice(start, start + pageSize)
  }, [sorted, page, pageSize])

  useEffect(() => { setPage(1) }, [query, department, program, status, joinedFrom, joinedTo, pageSize])

  const activeFilters = [department !== 'All', program !== 'All', status !== 'All', !!joinedFrom, !!joinedTo].filter(Boolean).length

  const resetFilters = () => {
    setQuery(''); setDepartment('All'); setProgram('All'); setStatus('All'); setJoinedFrom(''); setJoinedTo('')
    setParams({})
  }

  const exportRows = format => {
    const header = ['Trainee ID', 'Name', 'Department', 'Section', 'Programme', 'Supervisor', 'Category', 'Joined', 'End date', 'Attendance %', 'Performance %', 'Status']
    const body = filtered.map(row => [row.id, row.name, row.division, row.section, row.program, row.supervisor, row.category, row.start, row.end, row.attendance, row.performance, row.status])
    if (format === 'excel') toExcel(`tms-trainees-${new Date().toISOString().slice(0, 10)}.xls`, 'Trainee register', [header, ...body])
    else downloadFile('tms-trainees.csv', toCsv([header, ...body]))
    addAudit('Trainee Profile', 'Exported trainee register', 'EXPORT-TRAINEES', `Exported ${filtered.length} trainee records in the authorised scope.`)
    notify(`${filtered.length} trainee records exported as ${format === 'excel' ? 'Excel' : 'CSV'}`)
  }

  const submitDraft = event => {
    event.preventDefault()
    setSubmitted(true)
    const found = validate(draft)
    setErrors(found)
    if (Object.keys(found).length) {
      notify('Correct the highlighted fields before saving.', { tone: 'error' })
      return
    }
    const id = nextPrefixedId(rows, 'TMS-NT-2026-', 4, 156)
    const name = `${draft.firstName.trim()} ${draft.lastName.trim()}`
    const next = {
      id, name, category: draft.category, division: draft.department, section: draft.section, supervisor: draft.supervisor || 'Pending assignment',
      status: 'Active', attendance: 100, allowance: Number(String(draft.allowance).replace(/[^0-9.]/g, '')) || 0, performance: 0, rating: 'Not yet assessed',
      start: formatDateInput(draft.startDate), end: 'Pending', program: draft.program, position: draft.position, email: draft.email, phone: draft.phone,
      location: '—', nationality: draft.nationality, dateOfBirth: draft.dateOfBirth || '—',
      attendanceBreakdown: { present: 0, late: 0, absent: 0, leave: 0 }, tasksDone: 0, tasksTotal: 0, assessmentsDone: 0, assessmentsTotal: 0, documents: 0,
    }
    setRows(current => [next, ...current])
    addAudit('Trainee Profile', 'Created trainee record', id, `New trainee ${name} registered in ${draft.department} under ${draft.program}.`)
    notify(`${name} added to the trainee register`)
    setDraft(EMPTY_DRAFT); setErrors({}); setSubmitted(false); setShowCreate(false); setParams({})
  }

  const attendanceTone = value => (value >= 95 ? 'success' : value >= 85 ? 'warning' : 'danger')
  const performanceTone = value => (value >= 85 ? 'success' : value >= 70 ? 'info' : 'warning')

  const summary = useMemo(() => {
    const total = filtered.length || 1
    return {
      active: Math.round((filtered.filter(t => t.status === 'Active').length / total) * 100),
      avgAttendance: Math.round(filtered.reduce((sum, t) => sum + t.attendance, 0) / total),
      avgPerformance: Math.round(filtered.reduce((sum, t) => sum + t.performance, 0) / total),
    }
  }, [filtered])

  return (
    <>
      <PageHeader
        eyebrow="Trainee Management"
        title="Trainees"
        description="Search, filter and manage every trainee record inside the authorised HR scope. Changes to permitted fields are audit logged."
        actions={
          <>
            <Button icon="upload" onClick={() => exportRows('excel')}>Export Excel</Button>
            <Button icon="download" onClick={() => exportRows('csv')}>Export CSV</Button>
            <PrimaryButton icon="plus" onClick={() => setShowCreate(true)}>Add trainee</PrimaryButton>
          </>
        }
      />

      <div className="stats-grid four">
        <StatCard label="Total in scope" value={filtered.length} icon="users" helper={activeFilters ? `${activeFilters} filter${activeFilters > 1 ? 's' : ''} applied` : 'All filters cleared'} />
        <StatCard label="Active" value={filtered.filter(t => t.status === 'Active').length} icon="user-check" tone="success" helper={`${summary.active}% of the filtered set`} />
        <StatCard label="Average attendance" value={`${summary.avgAttendance}%`} icon="calendar-check" tone="info" helper="October 2026 verified records" />
        <StatCard label="Average performance" value={summary.avgPerformance} icon="award" tone="warning" helper="Out of 100 across finalised assessments" />
      </div>

      <FilterBar
        summary={`${filtered.length} of ${rows.length} records`}
        actions={activeFilters > 0 && <Button size="sm" variant="ghost" icon="x" onClick={resetFilters}>Clear filters</Button>}
      >
        <Field className="field-search" label="Search" htmlFor="trainee-search">
          <SearchInput id="trainee-search" placeholder="Name, trainee ID, supervisor or programme" value={query} onChange={event => setQuery(event.target.value)} />
        </Field>
        <Field label="Department" htmlFor="filter-department">
          <SelectInput id="filter-department" value={department} onChange={event => setDepartment(event.target.value)}>
            {departments.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Programme" htmlFor="filter-program">
          <SelectInput id="filter-program" value={program} onChange={event => setProgram(event.target.value)}>
            {programs.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Status" htmlFor="filter-status">
          <SelectInput id="filter-status" value={status} onChange={event => setStatus(event.target.value)}>
            {STATUS_OPTIONS.map(value => <option key={value}>{value}</option>)}
          </SelectInput>
        </Field>
        <Field label="Joined from" htmlFor="filter-from">
          <DateInput id="filter-from" value={joinedFrom} onChange={event => setJoinedFrom(event.target.value)} />
        </Field>
        <Field label="Joined to" htmlFor="filter-to">
          <DateInput id="filter-to" value={joinedTo} onChange={event => setJoinedTo(event.target.value)} />
        </Field>
      </FilterBar>

      <Card cardFlush>
        <DataTable
          className="responsive"
          columns={[
            {
              key: 'name',
              header: 'Trainee',
              sortable: true,
              render: row => (
                <button type="button" className="table-cell-primary" onClick={() => navigate(`/trainees/${row.id}`)}>
                  <Avatar name={row.name} size={34} />
                  <span className="table-cell-primary-copy">
                    <strong>{row.name}</strong>
                    <small>{row.id}</small>
                  </span>
                </button>
              ),
            },
            { key: 'division', header: 'Department', sortable: true, render: row => <div className="table-cell-primary-copy"><strong className="text-strong">{row.section}</strong><small>{row.division}</small></div> },
            { key: 'program', header: 'Programme', sortable: true },
            { key: 'supervisor', header: 'Supervisor', sortable: true },
            { key: 'start', header: 'Joined', sortable: true, sortValue: row => new Date(row.start).getTime(), width: '120px' },
            {
              key: 'attendance',
              header: 'Attendance',
              sortable: true,
              width: '150px',
              render: row => <Badge tone={attendanceTone(row.attendance)} dot>{row.attendance}%</Badge>,
            },
            {
              key: 'performance',
              header: 'Performance',
              sortable: true,
              width: '150px',
              render: row => <Badge tone={performanceTone(row.performance)}>{row.performance || '—'}{row.performance ? ' / 100' : ''}</Badge>,
            },
            { key: 'status', header: 'Status', sortable: true, width: '130px', render: row => <StatusBadge status={row.status} /> },
            {
              key: 'actions',
              header: '',
              width: '52px',
              render: row => (
                <ActionMenu
                  label={`Actions for ${row.name}`}
                  items={[
                    { label: 'View profile', icon: 'user', onClick: () => navigate(`/trainees/${row.id}`) },
                    { label: 'Attendance record', icon: 'calendar-check', onClick: () => navigate(`/trainees/${row.id}`) },
                    { label: 'Tasks & assignments', icon: 'tasks', onClick: () => navigate('/tasks') },
                    { label: 'Edit permitted fields', icon: 'edit', onClick: () => navigate(`/trainees/${row.id}`) },
                  ]}
                />
              ),
            },
          ]}
          rows={paged}
          sort={sort}
          onSortChange={setSort}
          rowKey={row => row.id}
          onRowClick={row => navigate(`/trainees/${row.id}`)}
          empty={
            <div className="empty-state">
              <span className="empty-illustration"><IconPlaceholder /></span>
              <h3>{rows.length ? 'No trainees match these filters' : 'No trainees yet'}</h3>
              <p className="muted">{rows.length ? 'Adjust or clear the filters to widen the result set.' : 'Register the first trainee to start building the training population.'}</p>
              <div className="empty-action">
                {rows.length
                  ? <Button icon="x" onClick={resetFilters}>Clear filters</Button>
                  : <PrimaryButton icon="plus" onClick={() => setShowCreate(true)}>Add trainee</PrimaryButton>}
              </div>
            </div>
          }
        />
        <div style={{ padding: '0 20px 18px' }}>
          <Pagination page={page} pageSize={pageSize} total={filtered.length} onPageChange={setPage} onPageSizeChange={setPageSize} />
        </div>
      </Card>

      <div className="two-col">
        <ChartFrame title="Attendance by trainee" description="Verified October 2026 attendance for the current filter.">
          <HorizontalBars data={filtered.slice(0, 8).map(row => ({ label: row.name, value: row.attendance, display: `${row.attendance}%` }))} max={100} />
        </ChartFrame>
        <ChartFrame title="Status breakdown" description="Distribution of the current filter.">
          <HorizontalBars
            data={STATUS_OPTIONS.slice(1).map(option => ({
              label: option,
              value: filtered.filter(row => row.status === option).length,
              display: String(filtered.filter(row => row.status === option).length),
            }))}
          />
        </ChartFrame>
      </div>

      <Modal
        open={showCreate}
        onClose={() => { setShowCreate(false); setParams({}) }}
        title="Add trainee"
        description="Register a new trainee and assign department, programme and supervision."
        icon="user-plus"
        size="lg"
        footer={
          <>
            <Button onClick={() => { setShowCreate(false); setParams({}) }}>Cancel</Button>
            <PrimaryButton icon="save" onClick={submitDraft}>Save trainee</PrimaryButton>
          </>
        }
      >
        <form className="form-grid" style={{ gap: 20 }} onSubmit={submitDraft} noValidate>
          <Notice tone="info" title="Required fields are marked with an asterisk">
            Identity data is validated against the SUMS identity service once the record is saved.
          </Notice>

          <Fieldset legend="Personal information" columns={3}>
            <Field label="First name" required htmlFor="f-first" error={submitted ? errors.firstName : ''}>
              <input id="f-first" className={`control ${submitted && errors.firstName ? 'control-invalid' : ''}`} value={draft.firstName} onChange={e => setDraft({ ...draft, firstName: e.target.value })} placeholder="e.g. Sarah" />
            </Field>
            <Field label="Last name" required htmlFor="f-last" error={submitted ? errors.lastName : ''}>
              <input id="f-last" className={`control ${submitted && errors.lastName ? 'control-invalid' : ''}`} value={draft.lastName} onChange={e => setDraft({ ...draft, lastName: e.target.value })} placeholder="e.g. Lee" />
            </Field>
            <Field label="NRIC / Pass" htmlFor="f-nric" hint="Format 900101-14-5512">
              <input id="f-nric" className="control" value={draft.nric} onChange={e => setDraft({ ...draft, nric: e.target.value })} placeholder="000000-00-0000" />
            </Field>
            <Field label="Email" required htmlFor="f-email" error={submitted ? errors.email : ''}>
              <input id="f-email" type="email" className={`control ${submitted && errors.email ? 'control-invalid' : ''}`} value={draft.email} onChange={e => setDraft({ ...draft, email: e.target.value })} placeholder="name@example.com" />
            </Field>
            <Field label="Contact number" required htmlFor="f-phone" error={submitted ? errors.phone : ''}>
              <input id="f-phone" className="control" value={draft.phone} onChange={e => setDraft({ ...draft, phone: e.target.value })} placeholder="012-345 6789" />
            </Field>
            <Field label="Date of birth" htmlFor="f-dob">
              <DateInput id="f-dob" value={draft.dateOfBirth} onChange={e => setDraft({ ...draft, dateOfBirth: e.target.value })} />
            </Field>
          </Fieldset>

          <Fieldset legend="Training information" columns={3}>
            <Field label="Training programme" required htmlFor="f-program" error={submitted ? errors.program : ''}>
              <SelectInput id="f-program" value={draft.program} onChange={e => setDraft({ ...draft, program: e.target.value })}>
                <option value="">Select programme</option>
                {programs.filter(p => p !== 'All').map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Position" htmlFor="f-position">
              <input id="f-position" className="control" value={draft.position} onChange={e => setDraft({ ...draft, position: e.target.value })} placeholder="e.g. Finance Intern" />
            </Field>
            <Field label="Category" htmlFor="f-category">
              <SelectInput id="f-category" value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}>
                <option>Industrial</option><option>PROTÉGÉ</option>
              </SelectInput>
            </Field>
            <Field label="Start date" required htmlFor="f-start" error={submitted ? errors.startDate : ''}>
              <DateInput id="f-start" value={draft.startDate} onChange={e => setDraft({ ...draft, startDate: e.target.value })} />
            </Field>
            <Field label="Duration" htmlFor="f-duration">
              <SelectInput id="f-duration" value={draft.duration} onChange={e => setDraft({ ...draft, duration: e.target.value })}>
                {['3 months', '6 months', '12 months'].map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Monthly allowance" htmlFor="f-allowance">
              <input id="f-allowance" className="control" value={draft.allowance} onChange={e => setDraft({ ...draft, allowance: e.target.value })} />
            </Field>
          </Fieldset>

          <Fieldset legend="Department information" columns={3}>
            <Field label="Department" required htmlFor="f-dept" error={submitted ? errors.department : ''}>
              <SelectInput id="f-dept" value={draft.department} onChange={e => setDraft({ ...draft, department: e.target.value })}>
                <option value="">Select department</option>
                {departments.filter(d => d !== 'All').map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Section" htmlFor="f-section">
              <input id="f-section" className="control" value={draft.section} onChange={e => setDraft({ ...draft, section: e.target.value })} placeholder="e.g. Finance" />
            </Field>
            <Field label="Supervisor" htmlFor="f-supervisor" hint="Leave blank to route to the department queue">
              <input id="f-supervisor" className="control" value={draft.supervisor} onChange={e => setDraft({ ...draft, supervisor: e.target.value })} placeholder="Pending assignment" />
            </Field>
          </Fieldset>

          <Fieldset legend="Emergency contact" columns={3}>
            <Field label="Contact name" required htmlFor="f-emname" error={submitted ? errors.emergencyName : ''}>
              <input id="f-emname" className={`control ${submitted && errors.emergencyName ? 'control-invalid' : ''}`} value={draft.emergencyName} onChange={e => setDraft({ ...draft, emergencyName: e.target.value })} placeholder="Full name" />
            </Field>
            <Field label="Relationship" htmlFor="f-emrel">
              <SelectInput id="f-emrel" value={draft.emergencyRelation} onChange={e => setDraft({ ...draft, emergencyRelation: e.target.value })}>
                {['Parent', 'Spouse', 'Sibling', 'Guardian'].map(value => <option key={value}>{value}</option>)}
              </SelectInput>
            </Field>
            <Field label="Contact number" htmlFor="f-emphone">
              <input id="f-emphone" className="control" value={draft.emergencyPhone} onChange={e => setDraft({ ...draft, emergencyPhone: e.target.value })} placeholder="012-345 6789" />
            </Field>
          </Fieldset>

          <Fieldset legend="Documents" columns={2} description="Documents can also be uploaded after the record is created.">
            <Field label="NRIC / IC copy" hint="Required before the offer is issued">
              <input type="file" className="control" style={{ paddingTop: 8 }} />
            </Field>
            <Field label="Academic certificate" hint="Verified by HR against the original">
              <input type="file" className="control" style={{ paddingTop: 8 }} />
            </Field>
          </Fieldset>
        </form>
      </Modal>
    </>
  )
}

function IconPlaceholder() {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" />
  </svg>
}
