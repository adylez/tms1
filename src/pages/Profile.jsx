import React, { useState } from 'react'
import {
  Card,
  SectionHeader,
  Field,
  SelectInput,
  TextInput,
  TextArea,
  PrimaryButton,
  SecondaryButton,
  Timeline,
  Badge
} from '../components/UI'


export default function Profile({ persona }) {
  const [edit, setEdit] = useState(false)
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [showStaggeredForm, setShowStaggeredForm] = useState(false)
  const [requestType, setRequestType] = useState('Extension')
  const showProfileOverview = !showRequestForm && !showStaggeredForm
  const totalDays = persona.totalDays || 1
  const progress = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        ((totalDays - persona.daysRemaining) / totalDays) * 100
      )
    )
  )
  const initials =
    persona.name
      ?.split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase() || 'TR'
  const timelineSteps = [
    { label: 'Request Submitted', state: 'done' },
    { label: 'Supervisor Review', state: 'active' },
    { label: 'HR Processing' },
    { label: 'Training Period Updated' }
  ]
  const handleRequestChange = (type = 'Extension') => {
    setShowStaggeredForm(false)
    setRequestType(type)
    setShowRequestForm(true)
  }
  const handleStaggeredHoursRequest = () => {
    setShowRequestForm(false)
    setShowStaggeredForm(true)
  }
  return (
    <div className="profile-page">
      {/* =====================================================
          PROFILE OVERVIEW
      ====================================================== */}
      {/* =====================================================
          PERSONAL INFORMATION + PLACEMENT
      ====================================================== */}
      {showProfileOverview && (
      <div className="profile-info-grid">
        <Card className="profile-info-card">
          <SectionHeader
            title="Personal information"
            subtitle="Your personal and contact details"
            action={
              <SecondaryButton
                onClick={() => setEdit(!edit)}
              >
                {edit ? 'Cancel' : 'Edit'}
              </SecondaryButton>
            }
          />
          <div className="form-grid two profile-form-grid">
            <Field label="Full name">
              <TextInput
                defaultValue={persona.name}
                disabled={!edit}
              />
            </Field>
            <Field label="Trainee ID">
              <TextInput
                value={persona.traineeId}
                disabled
              />
            </Field>
            <Field label="Email">
              <TextInput
                defaultValue="trainee@sains.com.my"
                disabled={!edit}
              />
            </Field>
            <Field label="Mobile">
              <TextInput
                defaultValue="+60 12-345 6789"
                disabled={!edit}
              />
            </Field>
          </div>
          {edit && (
            <div className="profile-edit-footer">
              <span className="muted">
                Only permitted fields can be changed.
              </span>
              <div className="profile-edit-actions">
                <SecondaryButton
                  onClick={() => setEdit(false)}
                >
                  Cancel
                </SecondaryButton>
                <button
                  className="btn btn-primary"
                  onClick={() => setEdit(false)}
                >
                  Save changes
                </button>
              </div>
            </div>
          )}
        </Card>
        <Card className="placement-card">
          <SectionHeader
            title="Placement"
            subtitle="Current organisational assignment"
          />
          <div className="placement-list">
            <PlacementItem
              label="Category"
              value={persona.category}
            />
            <PlacementItem
              label="Division"
              value={persona.division}
            />
            <PlacementItem
              label="Section"
              value={persona.section}
            />
            <PlacementItem
              label="Supervisor"
              value={persona.supervisor}
              emphasis
            />
          </div>
        </Card>
      </div>
      )}
      {/* =====================================================
          TRAINING PERIOD
      ====================================================== */}
      <div className="profile-training-section">
        {showStaggeredForm ? (
          <StaggeredHoursForm
            persona={persona}
            onBack={() => setShowStaggeredForm(false)}
          />
        ) : showRequestForm ? (
          <RequestForm
            persona={persona}
            requestType={requestType}
            setRequestType={setRequestType}
            onCancel={() => setShowRequestForm(false)}
            onSubmit={() => setShowRequestForm(false)}
          />
        ) : (
          <>
            <Card className="training-overview-card">
              <div className="training-card-header">
                <div>
                  <div className="training-heading-row">
                    <h2>Approved training period</h2>
                  </div>
                  <p className="muted">
                    {persona.category} programme · Approved by HR
                  </p>
                </div>
                <SecondaryButton
                  onClick={() =>
                    handleRequestChange('Extension')
                  }
                >
                  Request Change
                </SecondaryButton>
              </div>
              {/* Statistics */}
              <div className="training-stat-grid">
                <TrainingStat
                  label="Start date"
                  value={persona.startDate}
                />
                <TrainingStat
                  label="Approved end date"
                  value={persona.endDate}
                />
                <TrainingStat
                  label="Completed"
                  value={`${progress}%`}
                />
                <TrainingStat
                  label="Days remaining"
                  value={persona.daysRemaining}
                  suffix="days"
                  highlight
                />
              </div>
              {/* Progress */}
              <div className="training-progress">
                <div className="training-progress-heading">
                  <span>Programme progress</span>
                  <strong>{progress}%</strong>
                </div>
                <div className="progress-track">
                  <span
                    style={{
                      width: `${progress}%`
                    }}
                  />
                </div>
                <div className="training-progress-labels">
                  <div>
                    <span className="progress-caption">
                      START
                    </span>
                    <strong>
                      {persona.startDate}
                    </strong>
                  </div>
                  <div className="progress-today">
                    <span className="progress-caption">
                      CURRENT
                    </span>
                    <strong>Today</strong>
                  </div>
                  <div className="progress-end">
                    <span className="progress-caption">
                      END
                    </span>
                    <strong>
                      {persona.endDate}
                    </strong>
                  </div>
                </div>
              </div>
              {/* Notice */}
              <div className="training-notice">
                <span className="training-notice-icon">
                  i
                </span>
                <div>
                  <strong>
                    Training period changes require approval
                  </strong>
                  <p>
                    Any extension or early completion request
                    will be reviewed by your supervisor before
                    HR processes the change.
                  </p>
                </div>
              </div>
            </Card>
            {/* =================================================
                REQUEST PROCESS + AVAILABLE CHANGES
            ================================================== */}
            <div className="training-support-grid">
              <Card className="request-process-card">
                <SectionHeader
                  title="Request process"
                  subtitle="Approval flow for a training period change"
                />
                <Timeline steps={timelineSteps} />
              </Card>
              <Card className="available-changes-card">
                <SectionHeader
                  title="Available changes"
                  subtitle="Select the type of change you need"
                />
                <div className="change-options">
                  <ChangeOption
                    symbol="+"
                    title="Training Extension"
                    description="Request additional time beyond your currently approved training end date."
                    onClick={() =>
                      handleRequestChange('Extension')
                    }
                  />
                  <ChangeOption
                    symbol="✓"
                    title="Early Completion"
                    description="Request to complete your training earlier than the currently approved end date."
                    onClick={() =>
                      handleRequestChange(
                        'Early Completion'
                      )
                    }
                  />

                  <ChangeOption
                    symbol="↔"
                    title="Staggered Hour Form"
                    description="Apply for one of the three approved staggered working-hour schedules."
                    onClick={handleStaggeredHoursRequest}
                  />
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
/* =========================================================
   REQUEST FORM
\========================================================= */
function RequestForm({
  persona,
  requestType,
  setRequestType,
  onCancel,
  onSubmit
}) {
  return (
    <Card className="training-request-card">
      <div className="request-form-header">
        <div>
          <button
            type="button"
            className="request-back"
            onClick={onCancel}
          >
            ← Back to training period
          </button>
          <h2>Request training period change</h2>
          <p className="muted">
            Provide the revised date and supporting information
            for supervisor and HR review.
          </p>
        </div>
      </div>
      {/* Current period */}
      <div className="request-current-period">
        <div className="request-current-content">
          <div>
            <span className="eyebrow">
              CURRENT APPROVED PERIOD
            </span>
            <div className="request-current-dates">
              <strong>
                {persona.startDate}
              </strong>
              <span className="request-date-arrow">
                →
              </span>
              <strong>
                {persona.endDate}
              </strong>
            </div>
          </div>
          <Badge tone="success">
            Active
          </Badge>
        </div>
      </div>
      {/* =====================================================
          STEP 1
      ====================================================== */}
      <RequestSection
        number="1"
        title="Change details"
        description="Specify the type of change and your proposed revised end date."
      >
        <div className="form-grid two">
          <Field
            label="Request Type"
            required
          >
            <SelectInput
              value={requestType}
              onChange={(e) =>
                setRequestType(e.target.value)
              }
            >
              <option value="Extension">
                Extension
              </option>
              <option value="Early Completion">
                Early Completion
              </option>
            </SelectInput>
          </Field>
          <Field label="Current End Date">
            <TextInput
              value={persona.endDate}
              disabled
            />
          </Field>
          <Field
            label="Proposed Revised End Date"
            required
          >
            <TextInput type="date" />
          </Field>
        </div>
      </RequestSection>
      <div className="form-divider" />
      {/* =====================================================
          STEP 2
      ====================================================== */}
      <RequestSection
        number="2"
        title="Reason and supporting information"
        description="Explain why the approved training period needs to be changed."
      >
        <Field
          label="Reason for Change"
          required
        >
          <TextArea
            rows="5"
            placeholder={
              requestType === 'Extension'
                ? 'Explain why additional training time is required...'
                : 'Explain why the training can be completed earlier...'
            }
          />
        </Field>
        <Field
          label="Supporting Document"
          hint="Optional. PDF, DOCX, JPG or PNG."
        >
          <label className="upload-field">
            <div className="upload-icon">
              ↑
            </div>
            <div className="upload-copy">
              <strong>
                Upload supporting document
              </strong>
              <p className="muted">
                Choose a file from your computer.
              </p>
            </div>
            <TextInput type="file" />
          </label>
        </Field>
      </RequestSection>
      {/* Notice */}
      <div className="request-notice">
        <span className="request-notice-icon">
          i
        </span>
        <div>
          <strong>
            Approval required
          </strong>
          <p>
            Your request will first be sent to your
            supervisor. Once approved, HR will process
            the training period update.
          </p>
        </div>
      </div>
      {/* Actions */}
      <div className="request-footer">
        <SecondaryButton>
          Save Draft
        </SecondaryButton>
        <PrimaryButton onClick={onSubmit}>
          Review &amp; Submit
        </PrimaryButton>
      </div>
    </Card>
  )
}
/* =========================================================
   SMALL COMPONENTS
\========================================================= */
function PlacementItem({
  label,
  value,
  emphasis = false
}) {
  return (
    <div className="placement-item">
      <span className="eyebrow">
        {label}
      </span>
      <strong
        className={
          emphasis
            ? 'placement-value emphasis'
            : 'placement-value'
        }
      >
        {value || '—'}
      </strong>
    </div>
  )
}
function TrainingStat({
  label,
  value,
  suffix,
  highlight = false
}) {
  return (
    <div className="training-stat">
      <span className="eyebrow">
        {label}
      </span>
      <div
        className={
          highlight
            ? 'training-stat-value highlight'
            : 'training-stat-value'
        }
      >
        <strong>{value}</strong>
        {suffix && (
          <span>{suffix}</span>
        )}
      </div>
    </div>
  )
}
function ChangeOption({
  symbol,
  title,
  description,
  onClick,
  disabled = false
}) {
  return (
    <button
      type="button"
      className="change-option-card"
      onClick={onClick}
      disabled={disabled}
    >
      <span className="change-option-symbol">
        {symbol}
      </span>
      <span className="change-option-content">
        <strong>{title}</strong>
        <span className="muted">
          {description}
        </span>
      </span>
      <span className="change-option-arrow">
        →
      </span>
    </button>
  )
}
function RequestSection({
  number,
  title,
  description,
  children
}) {
  return (
    <section className="request-section">
      <div className="request-section-header">
        <span className="request-section-number">
          {number}
        </span>
        <div>
          <h3>{title}</h3>
          <p className="muted">
            {description}
          </p>
        </div>
      </div>
      <div className="request-section-content">
        {children}
      </div>
    </section>
  )
}

/* =========================================================
   STAGGERED WORKING HOURS APPLICATION (UI-ONLY DEMO)
   Based on: Trainee Staggered Working Hours Application v0.3
   ========================================================= */
const staggeredHourOptions = [
  { id: '1', hours: '7:30 am – 4:30 pm' },
  { id: '2', hours: '8:00 am – 5:00 pm' },
  { id: '3', hours: '8:30 am – 5:30 pm' }
]

function StaggeredHoursForm({ persona, onBack }) {
  const defaultSection = [persona.division, persona.section, persona.unit]
    .filter(Boolean)
    .join(' / ')

  const [officeLocation, setOfficeLocation] = useState(
    persona.officeLocation || persona.location || ''
  )
  const [divisionSectionUnit, setDivisionSectionUnit] = useState(defaultSection)
  const [effectiveMonth, setEffectiveMonth] = useState('')
  const [option, setOption] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [validationError, setValidationError] = useState('')
  const [submittedRequest, setSubmittedRequest] = useState(null)

  const submitApplication = (event) => {
    event.preventDefault()
    setValidationError('')

    if (!officeLocation.trim() || !divisionSectionUnit.trim()) {
      setValidationError('Please complete your office location and division / section / unit.')
      return
    }
    if (!effectiveMonth || !option) {
      setValidationError('Please select the effective month and preferred working-hour option.')
      return
    }
    if (!agreed) {
      setValidationError('Please acknowledge the terms and conditions before submitting.')
      return
    }

    // The PDF requires the Section Head to receive the request at least
    // three calendar days before the first day of the effective month.
    const [year, month] = effectiveMonth.split('-').map(Number)
    const firstDay = new Date(year, month - 1, 1)
    const lastSubmissionDay = new Date(year, month - 1, -2)
    lastSubmissionDay.setHours(23, 59, 59, 999)
    if (Number.isNaN(firstDay.getTime()) || new Date() > lastSubmissionDay) {
      setValidationError(
        'Please choose a later effective month. Applications must be submitted at least three calendar days before that month begins.'
      )
      return
    }

    setSubmittedRequest({
      officeLocation: officeLocation.trim(),
      divisionSectionUnit: divisionSectionUnit.trim(),
      effectiveMonth,
      option: staggeredHourOptions.find(item => item.id === option)
    })
  }

  if (submittedRequest) {
    const [year, month] = submittedRequest.effectiveMonth.split('-').map(Number)
    const monthLabel = new Date(year, month - 1, 1).toLocaleDateString('en-MY', {
      month: 'long', year: 'numeric'
    })
    return (
      <Card className="training-request-card staggered-request-card">
        <button type="button" className="request-back" onClick={onBack}>
          ← Back to profile
        </button>
        <div className="staggered-success-mark" aria-hidden="true">✓</div>
        <h2>Staggered working hours application submitted</h2>
        <p className="muted staggered-success-intro">
          Your request has been recorded in this UI demo and is shown as awaiting
          Section Head approval. No actual notification has been sent.
        </p>
        <div className="staggered-success-status">
          <Badge tone="warning">Pending Section Head Approval</Badge>
        </div>
        <div className="staggered-confirmation-details">
          <div><span>Applicant</span><strong>{persona.name}</strong></div>
          <div><span>Office location</span><strong>{submittedRequest.officeLocation}</strong></div>
          <div><span>Effective month</span><strong>{monthLabel}</strong></div>
          <div><span>Requested option</span><strong>Option {submittedRequest.option.id}: {submittedRequest.option.hours}</strong></div>
        </div>
        <SectionHeader title="Request progress" />
        <Timeline steps={[
          { label: 'Application Submitted', state: 'done', meta: 'UI demonstration only' },
          { label: 'Section Head Approval', state: 'active', meta: 'Pending review' },
          { label: 'Working Hours Updated', meta: 'After approval' }
        ]} />
        <div className="request-footer">
          <SecondaryButton onClick={onBack}>Back to Profile</SecondaryButton>
        </div>
      </Card>
    )
  }

  return (
    <Card className="training-request-card staggered-request-card">
      <div className="request-form-header">
        <div>
          <button type="button" className="request-back" onClick={onBack}>
            ← Back to profile
          </button>
          <h2>Trainee Staggered Working Hours Application</h2>
          <p className="muted">
            Choose your preferred working hours. Your application will require
            Section Head approval before the new schedule takes effect.
          </p>
        </div>
        <Badge tone="info">New Application</Badge>
      </div>

      <form onSubmit={submitApplication} noValidate>
        <RequestSection
          number="1"
          title="Applicant details"
          description="Your training details are prefilled from your profile."
        >
          <div className="form-grid two">
            <Field label="Name">
              <TextInput value={persona.name || ''} disabled />
            </Field>
            <Field label="Office Location" required>
              <TextInput
                value={officeLocation}
                placeholder="Enter your office location"
                onChange={event => setOfficeLocation(event.target.value)}
              />
            </Field>
            <Field label="Division / Section / Unit" required>
              <TextInput
                value={divisionSectionUnit}
                placeholder="Enter division / section / unit"
                onChange={event => setDivisionSectionUnit(event.target.value)}
              />
            </Field>
            <Field label="Training Period">
              <TextInput
                value={`${persona.startDate || '—'} to ${persona.endDate || '—'}`}
                disabled
              />
            </Field>
          </div>
        </RequestSection>

        <div className="form-divider" />

        <RequestSection
          number="2"
          title="Staggered working hours request"
          description="Select one of the official Monday–Friday schedules."
        >
          <div className="staggered-effective-month">
            <Field label="Effective Month" required>
              <TextInput
                type="month"
                value={effectiveMonth}
                onChange={event => setEffectiveMonth(event.target.value)}
              />
            </Field>
            <p className="muted small">
              Applications must reach the Section Head at least 3 days before
              the first day of the effective month.
            </p>
          </div>
          <fieldset className="staggered-options-fieldset">
            <legend>Preferred working hours (Mon–Fri) <span aria-hidden="true">*</span></legend>
            <div className="staggered-options-grid">
              {staggeredHourOptions.map(item => (
                <label
                  key={item.id}
                  className={`staggered-option ${option === item.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="staggered-option"
                    value={item.id}
                    checked={option === item.id}
                    onChange={() => setOption(item.id)}
                  />
                  <span className="staggered-option-copy">
                    <span className="staggered-option-label">Option {item.id}</span>
                    <strong>{item.hours}</strong>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="staggered-lunch-details">
            <strong>Lunch hours (all options)</strong>
            <div><span>Monday–Thursday</span><span>1 hour around 12:00 noon</span></div>
            <div><span>Friday</span><span>2 hours around 12:00 noon</span></div>
          </div>
        </RequestSection>

        <div className="form-divider" />

        <RequestSection
          number="3"
          title="Terms and conditions"
          description="Please review the conditions of the staggered-hours arrangement."
        >
          <ol className="staggered-terms">
            <li>Section Head approval is required before adopting the requested working schedule.</li>
            <li>The staggered working hours must not be changed within the same month.</li>
            <li>Applications must be submitted at least three (3) days before the first day of the effective month.</li>
          </ol>
          <label className="staggered-acknowledgment">
            <input
              type="checkbox"
              checked={agreed}
              onChange={event => setAgreed(event.target.checked)}
            />
            <span>I have read and understood the terms and conditions.</span>
          </label>
        </RequestSection>

        <div className="request-notice">
          <span className="request-notice-icon">i</span>
          <div>
            <strong>Section Head approval required</strong>
            <p>
              After submission, the application enters the Section Head approval
              stage. No signature is required from the trainee. This prototype
              simulates the workflow and does not send any email or notification.
            </p>
          </div>
        </div>
        {validationError && (
          <p className="staggered-error" role="alert">{validationError}</p>
        )}
        <div className="request-footer">
          <SecondaryButton onClick={event => {
            event?.preventDefault?.()
            onBack()
          }}>Cancel</SecondaryButton>
          <PrimaryButton onClick={submitApplication}>Submit for Approval</PrimaryButton>
        </div>
      </form>
    </Card>
  )
}
