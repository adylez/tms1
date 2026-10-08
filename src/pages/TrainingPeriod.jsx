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

export default function TrainingPeriod({ persona }) {
  const [showRequestForm, setShowRequestForm] = useState(false)
  const [requestType, setRequestType] = useState('Extension')

  const timelineSteps = [
    { label: 'Request Submitted', state: 'done' },
    { label: 'Supervisor Review', state: 'active' },
    { label: 'HR Processing' },
    { label: 'Training Period Updated' }
  ]

  return (
    <div className="training-period-page">
      {/* Page Header */}
     

      {showRequestForm ? (
        <RequestForm
          persona={persona}
          requestType={requestType}
          setRequestType={setRequestType}
          onCancel={() => setShowRequestForm(false)}
          onSubmit={() => setShowRequestForm(false)}
        />
      ) : (
        <>
          {/* Current Period Overview */}
          <Card className="period-summary-card">
            <div className="period-summary-header">
              <div>
                <div className="eyebrow">CURRENT TRAINING PERIOD</div>
                <h2>Your approved training dates</h2>
              </div>

              
            </div>

            <div className="period-date-flow">
              <DateBlock
                label="Start Date"
                value={persona.startDate}
              />

              <div className="period-line">
                <span className="period-line-dot" />
                <span className="period-line-track" />
                <span className="period-line-dot" />
              </div>

              <DateBlock
                label="Approved End Date"
                value={persona.endDate}
              />
            </div>

            <div className="period-summary-footer">
              <div className="period-info">
                <span className="period-info-icon">i</span>
                <span>
                  Changes to your training period require supervisor review
                  and HR approval.
                </span>
              </div>

              <SecondaryButton onClick={() => setShowRequestForm(true)}>
                Request Change
              </SecondaryButton>
            </div>
          </Card>

          {/* Secondary Information */}
          <div className="training-period-grid">
            <Card>
              <SectionHeader
                title="Request process"
                subtitle="What happens after you submit a change request"
              />

              <Timeline steps={timelineSteps} />
            </Card>

            <Card>
              <SectionHeader
                title="Available changes"
                subtitle="You may request either of the following"
              />

              <div className="change-options">
                <div className="change-option">
                  <div className="change-option-icon">＋</div>
                  <div>
                    <strong>Training Extension</strong>
                    <p className="muted">
                      Request additional time beyond your currently approved
                      training end date.
                    </p>
                  </div>
                </div>

                <div className="change-option">
                  <div className="change-option-icon">✓</div>
                  <div>
                    <strong>Early Completion</strong>
                    <p className="muted">
                      Request to complete your training earlier than the
                      currently approved end date.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

function RequestForm({
  persona,
  requestType,
  setRequestType,
  onCancel,
  onSubmit
}) {
  return (
    <Card className="training-request-card">
      <SectionHeader
        title="Request training period change"
        subtitle="Provide the revised date and supporting information for review."
        action={
          <SecondaryButton onClick={onCancel}>
            Cancel
          </SecondaryButton>
        }
      />

      <div className="request-current-period">
        <div>
          <span className="eyebrow">CURRENT APPROVED PERIOD</span>

          <div className="request-current-dates">
            <strong>{persona.startDate}</strong>
            <span>→</span>
            <strong>{persona.endDate}</strong>
          </div>
        </div>

        <Badge tone="success">Active</Badge>
      </div>

      <div className="form-section">
        <div className="form-section-heading">
          <span className="form-section-number">1</span>

          <div>
            <h3>Change details</h3>
            <p className="muted">
              Specify the type of change and your proposed new end date.
            </p>
          </div>
        </div>

        <div className="form-grid two">
          <Field label="Request Type" required>
            <SelectInput
              value={requestType}
              onChange={(e) => setRequestType(e.target.value)}
            >
              <option value="Extension">Extension</option>
              <option value="Early Completion">Early Completion</option>
            </SelectInput>
          </Field>

          <Field label="Current End Date">
            <TextInput
              value={persona.endDate}
              disabled
            />
          </Field>

          <Field label="Proposed Revised End Date" required>
            <TextInput type="date" />
          </Field>
        </div>
      </div>

      <div className="form-divider" />

      <div className="form-section">
        <div className="form-section-heading">
          <span className="form-section-number">2</span>

          <div>
            <h3>Reason and supporting information</h3>
            <p className="muted">
              Explain why the training period needs to be changed.
            </p>
          </div>
        </div>

        <Field label="Reason for Change" required>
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
          <div className="upload-field">
            <div className="upload-icon">↑</div>

            <div>
              <strong>Upload supporting document</strong>
              <p className="muted">
                Drag and drop a file here or browse from your computer.
              </p>
            </div>

            <TextInput type="file" />
          </div>
        </Field>
      </div>

      <div className="request-notice">
        <span className="request-notice-icon">i</span>

        <div>
          <strong>Before submitting</strong>
          <p>
            Your request will be sent to your supervisor for review before
            being processed by HR.
          </p>
        </div>
      </div>

      <div className="footer-actions request-actions">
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

function DateBlock({ label, value }) {
  return (
    <div className="period-date-block">
      <span className="eyebrow">{label}</span>
      <strong className="period-date-value">{value}</strong>
    </div>
  )
}