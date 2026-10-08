import React, { useEffect, useMemo, useState } from 'react'

import {

  Card,

  StatCard,

  SectionHeader,

  Field,

  SelectInput,

  TextInput,

  TextArea,

  PrimaryButton,

  SecondaryButton,

  Timeline,

  Badge,

} from '../components/UI'



import {

  protegeLeaveTypes,

  industrialLeaveTypes,

} from '../mockData'





/* =========================================================

   STATUS

   ========================================================= */



function StatusIndicator({ status }) {

  const key = status.toLowerCase()



  return (

    <span className={`status-badge ${key}`}>

      {status}

    </span>

  )

}





/* =========================================================

   MODAL

   ========================================================= */



function Modal({ children, onClose, size = 'default' }) {

  return (

    <div

      className="modal-backdrop"

      onMouseDown={onClose}

    >

      <div

        className={`modal-panel modal-${size}`}

        onMouseDown={(e) => e.stopPropagation()}

      >

        {children}

      </div>

    </div>

  )

}





/* =========================================================

   MAIN PAGE

   ========================================================= */



export default function Leave({ persona }) {

  const [modal, setModal] = useState(null)

  const [submitted, setSubmitted] = useState(false)



  const leaveTypes = useMemo(() => {

    const source =

      persona.key === 'protege'

        ? protegeLeaveTypes

        : industrialLeaveTypes



    // Recall Leave has its own workflow.

    return source.filter((type) => type !== 'Recall Leave')

  }, [persona.key])



  const [leaveType, setLeaveType] = useState(

    leaveTypes[0] || ''

  )



  const [selectedRecallId, setSelectedRecallId] =

    useState('')



  // The recall request may cover any subset of the approved leave dates.
  const [selectedRecallDates, setSelectedRecallDates] = useState([])
  const [recallReason, setRecallReason] = useState('')
  const [recallRequests, setRecallRequests] = useState([]) // UI-only requests

  const formatLeaveDate = (date) =>
    new Intl.DateTimeFormat('en-MY', {
      day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`))

  const formatDay = (date) =>
    new Intl.DateTimeFormat('en-MY', {
      weekday: 'long', timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`))

  const dayCount = (count) => `${count} ${count === 1 ? 'day' : 'days'}`



  const recallableLeaves = useMemo(() => {

    if (persona.key !== 'protege') return []



    return [

      {

        id: 'LV-2026-0108',

        type: 'Annual Leave',

        dateRange: '26 Oct 2026 – 28 Oct 2026',

        startDate: '26 Oct 2026',

        endDate: '28 Oct 2026',

        duration: '3 days',
        // Explicit approved leave dates; replace with dates from the leave record in production.
        approvedDates: ['2026-10-26', '2026-10-27', '2026-10-28'],

        status: 'Approved',

      },

      {

        id: 'LV-2026-0112',

        type: 'Annual Leave',

        dateRange: '05 Nov 2026 – 06 Nov 2026',

        startDate: '05 Nov 2026',

        endDate: '06 Nov 2026',

        duration: '2 days',
        approvedDates: ['2026-11-05', '2026-11-06'],

        status: 'Approved',

      },

    ]

  }, [persona.key])



  const selectedRecallLeave = useMemo(() => {

    return (

      recallableLeaves.find(

        (leave) => leave.id === selectedRecallId

      ) || null

    )

  }, [recallableLeaves, selectedRecallId])

  const pendingRecallDates = useMemo(() => new Set(
    recallRequests
      .filter((request) => request.leaveId === selectedRecallId)
      .flatMap((request) => request.dates)
  ), [recallRequests, selectedRecallId])

  const remainingLeaveDays = selectedRecallLeave
    ? selectedRecallLeave.approvedDates.length - pendingRecallDates.size - selectedRecallDates.length
    : 0

  const toggleRecallDate = (date) => {
    if (pendingRecallDates.has(date)) return
    setSelectedRecallDates((current) =>
      current.includes(date)
        ? current.filter((item) => item !== date)
        : [...current, date].sort()
    )
  }

  const submitRecallRequest = () => {
    if (!selectedRecallLeave || selectedRecallDates.length === 0) return
    if (selectedRecallDates.some((date) => pendingRecallDates.has(date))) return
    setRecallRequests((current) => [
      ...current,
      {
        leaveId: selectedRecallLeave.id,
        type: selectedRecallLeave.type,
        dates: [...selectedRecallDates],
        reason: recallReason,
        status: 'Pending',
      },
    ])
    setSubmitted(true)
  }






  /* =========================================================

     PERSONA CHANGE

     ========================================================= */



  useEffect(() => {

    setLeaveType(leaveTypes[0] || '')

    setModal(null)

    setSubmitted(false)

    setSelectedRecallId('')
    setSelectedRecallDates([])
    setRecallReason('')
    setRecallRequests([])

  }, [persona.key, leaveTypes])





  /* =========================================================

     MODAL HELPERS

     ========================================================= */



  const openModal = (type) => {

    setSubmitted(false)

    setModal(type)



    if (type === 'recall') {

      setSelectedRecallId('')

      setSelectedRecallDates([])
      setRecallReason('')

    }

  }



  const closeModal = () => {

    setModal(null)

    setSubmitted(false)

    setSelectedRecallId('')

    setSelectedRecallDates([])
    setRecallReason('')

  }





  /* =========================================================

     APPLICATION DATA

     ========================================================= */



  const applications =

    persona.key === 'protege'

      ? [

          {

            type: 'Annual Leave',

            date: '26 Oct 2026 – 28 Oct 2026',

            duration: '3 days',

            status: 'Approved',

          },

          {

            type: 'Annual Leave',

            date: '14 Oct 2026',

            duration: '1 day',

            status: 'Pending',

          },

          {

            type: 'Sick Leave - Non-Hospitalization',

            date: '18 Sep 2026',

            duration: '1 day',

            status: 'Approved',

          },

        ]

      : [

          {

            type: 'Sick Leave',

            date: '14 Oct 2026',

            duration: '1 day',

            status: 'Pending',

          },

          {

            type: 'Sick Leave',

            date: '18 Sep 2026',

            duration: '1 day',

            status: 'Approved',

          },

        ]





  // Display recall requests as separate pending records. Original approved leave is unchanged.
  const historyApplications = [
    ...recallRequests.map((request) => ({
      type: `Recall Leave (${request.dates.length} ${request.dates.length === 1 ? 'day' : 'days'})`,
      date: request.dates.map(formatLeaveDate).join(', '),
      duration: dayCount(request.dates.length),
      status: request.status,
    })),
    ...applications,
  ]

  /* =========================================================

     APPLY LEAVE MODAL

     ========================================================= */



  const renderApplyModal = () => (

    <Modal onClose={closeModal} size="large">

      {!submitted ? (

        <>

          <div className="modal-header">

            <div>

              <div className="modal-eyebrow">

                Leave Application

              </div>



              <h2>Apply Leave</h2>



              <p className="muted">

                Submit a new leave request for approval.

              </p>

            </div>



            <button

              type="button"

              className="modal-close"

              onClick={closeModal}

              aria-label="Close"

            >

              ×

            </button>

          </div>



          <div className="modal-body">

            <div className="form-grid two">

              <Field label="Leave Type">

                <SelectInput

                  value={leaveType}

                  onChange={(e) =>

                    setLeaveType(e.target.value)

                  }

                >

                  {leaveTypes.map((type) => (

                    <option

                      key={type}

                      value={type}

                    >

                      {type}

                    </option>

                  ))}

                </SelectInput>

              </Field>



              <Field label="Session">

                <SelectInput>

                  <option>Full Day </option>

                  <option>First Half (Morning Off)</option>

                  <option>Second Half (Afternoon Off)</option>

                </SelectInput>

              </Field>



              <Field label="Start Date">

                <TextInput type="date" />

              </Field>



              <Field label="End Date">

                <TextInput type="date" />

              </Field>



              <Field

                label="Public Holiday / Weekend Treatment"

                hint="Shown where applicable"

              >

                <SelectInput>

                  <option>Follow leave rule</option>

                  <option>Exclude public holidays</option>

                  <option>Include applicable days</option>

                </SelectInput>

              </Field>



              <Field label="Calculated Duration">

                <TextInput

                  value="1 day"

                  disabled

                />

              </Field>

            </div>



            <Field label="Remarks">

              <TextArea

                rows="4"

                placeholder="Enter remarks for this leave application"

              />

            </Field>



            <Field

              label="File Attachment"

              hint="UI demo only — file is not uploaded anywhere"

            >

              <TextInput type="file" />

            </Field>



            <div className="review-strip">

              <span>Selected Leave</span>

              <strong>{leaveType}</strong>

            </div>

          </div>



          <div className="modal-footer">

            <SecondaryButton onClick={closeModal}>

              Save as Draft

            </SecondaryButton>



            <PrimaryButton

              onClick={() => setSubmitted(true)}

            >

              Review & Submit

            </PrimaryButton>

          </div>

        </>

      ) : (

        <div className="modal-result">

          <div className="modal-header">

            <div>

              <div className="modal-eyebrow">

                Leave Application

              </div>



              <h2>Application submitted</h2>



              <p className="muted">

                Your request has been sent for approval.

              </p>

            </div>



            <button

              type="button"

              className="modal-close"

              onClick={closeModal}

            >

              ×

            </button>

          </div>



          <div className="modal-body">

            <div className="submission-status">

              <StatusIndicator status="Pending" />

            </div>



            <dl className="detail-list">

              <div>

                <dt>Leave Type</dt>

                <dd>{leaveType}</dd>

              </div>



              <div>

                <dt>Status</dt>

                <dd>

                  Pending Supervisor / Delegate

                </dd>

              </div>

            </dl>



            <div className="modal-timeline">

              <Timeline

                steps={[

                  {

                    label: 'Submitted',

                    state: 'done',

                    meta: 'Leave request submitted',

                  },

                  {

                    label: 'Supervisor / Delegate Review',

                    state: 'active',

                    meta: 'Awaiting decision',

                  },

                  {

                    label: 'Decision',

                    meta: 'Approved or rejected',

                  },

                  {

                    label: 'Attendance Update',

                    meta:

                      'Approved leave sent for attendance update',

                  },

                ]}

              />

            </div>

          </div>



          <div className="modal-footer">

            <PrimaryButton onClick={closeModal}>

              Done

            </PrimaryButton>

          </div>

        </div>

      )}

    </Modal>

  )





  /* =========================================================

     RECALL LEAVE MODAL

     ========================================================= */



  const renderRecallModal = () => (

    <Modal onClose={closeModal} size="large">

      {!submitted ? (

        <>

          <div className="modal-header">

            <div>

              <div className="modal-eyebrow">

                Leave Management

              </div>



              <h2>Recall Leave</h2>



              <p className="muted">

                Recall an approved leave application.

              </p>

            </div>



            <button

              type="button"

              className="modal-close"

              onClick={closeModal}

              aria-label="Close"

            >

              ×

            </button>

          </div>



          <div className="modal-body">

            <Field label="Approved Leave">

              <SelectInput

                value={selectedRecallId}

                onChange={(e) => {

                  setSelectedRecallId(

                    e.target.value

                  )

                  setSelectedRecallDates([])
                  setRecallReason('')

                }}

              >

                <option value="">

                  Select approved leave

                </option>



                {recallableLeaves.map(

                  (leave) => (

                    <option

                      key={leave.id}

                      value={leave.id}

                    >

                      {leave.type} ·{' '}

                      {leave.dateRange}

                    </option>

                  )

                )}

              </SelectInput>

            </Field>



            {selectedRecallLeave && (

              <div className="recall-summary">

                <div className="recall-summary-item">

                  <span>Reference</span>

                  <strong>

                    {selectedRecallLeave.id}

                  </strong>

                </div>



                <div className="recall-summary-item">

                  <span>Leave Type</span>

                  <strong>

                    {selectedRecallLeave.type}

                  </strong>

                </div>



                <div className="recall-summary-item">

                  <span>Leave Period</span>

                  <strong>

                    {

                      selectedRecallLeave.dateRange

                    }

                  </strong>

                </div>



                <div className="recall-summary-item">

                  <span>Duration</span>

                  <strong>

                    {

                      selectedRecallLeave.duration

                    }

                  </strong>

                </div>

              </div>

            )}



            <div className="form-grid two">
              <Field label="Current Status">
                <div className="status-field">
                  {selectedRecallLeave
                    ? <StatusIndicator status="Approved" />
                    : <span className="muted">—</span>}
                </div>
              </Field>
              <Field label="Recall Type">
                <div className="status-field">
                  <strong>
                    {!selectedRecallLeave || selectedRecallDates.length === 0
                      ? 'Select leave dates'
                      : remainingLeaveDays > 0 ? 'Partial recall' : 'Full recall'}
                  </strong>
                </div>
              </Field>
            </div>

            {selectedRecallLeave && (
              <section aria-label="Select dates to recall" style={{ margin: '20px 0' }}>
                <div style={{ marginBottom: 12 }}>
                  <strong>Select the approved dates to recall</strong>
                  <p className="muted" style={{ margin: '5px 0 0' }}>
                    Tick only the days you intend to work instead of taking leave.
                    Unticked days will remain on the original approved leave.
                  </p>
                </div>

                <div style={{ display: 'grid', gap: 10 }}>
                  {selectedRecallLeave.approvedDates.map((date) => {
                    const checked = selectedRecallDates.includes(date)
                    const pending = pendingRecallDates.has(date)
                    return (
                      <label key={date} style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '13px 16px', borderRadius: 10,
                        border: `1px solid ${checked ? '#2563eb' : '#dbe2ea'}`,
                        background: checked ? '#eff6ff' : pending ? '#f8fafc' : '#fff',
                        opacity: pending ? 0.7 : 1,
                        cursor: pending ? 'not-allowed' : 'pointer',
                      }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={pending}
                          onChange={() => toggleRecallDate(date)}
                          style={{ width: 17, height: 17, flexShrink: 0 }}
                        />
                        <span style={{ flex: 1 }}>
                          <strong>{formatLeaveDate(date)}</strong>
                          <span className="muted" style={{ display: 'block', fontSize: 13 }}>
                            {formatDay(date)}
                          </span>
                        </span>
                        <span className="muted" style={{ fontSize: 13 }}>
                          {pending ? 'Recall pending' : checked ? 'Recall this day' : 'Keep leave'}
                        </span>
                      </label>
                    )
                  })}
                </div>

                <div className="recall-summary" style={{ marginTop: 16 }}>
                  <div className="recall-summary-item">
                    <span>Original approved</span>
                    <strong>{dayCount(selectedRecallLeave.approvedDates.length)}</strong>
                  </div>
                  <div className="recall-summary-item">
                    <span>Selected for recall</span>
                    <strong>{dayCount(selectedRecallDates.length)}</strong>
                  </div>
                  <div className="recall-summary-item">
                    <span>Remaining if approved</span>
                    <strong>{dayCount(remainingLeaveDays)}</strong>
                  </div>
                </div>
                {pendingRecallDates.size > 0 && (
                  <p className="muted" style={{ marginTop: 10 }}>
                    {dayCount(pendingRecallDates.size)} already included in pending recall requests.
                    These dates cannot be selected again.
                  </p>
                )}
                <p className="muted" style={{ marginTop: 10 }}>
                  This is a request only. The approved leave and leave balance do not change
                  until the recall is approved.
                </p>
              </section>
            )}

            <Field

              label="Reason for Recall"

              hint="State why this approved leave is being recalled"

            >

              <TextArea

                rows="4"

                placeholder="Enter reason for recalling this leave"
                value={recallReason}
                onChange={(e) => setRecallReason(e.target.value)}

              />

            </Field>



            <Field

              label="File Attachment"

              hint="Attach supporting document if applicable"

            >

              <TextInput type="file" />

            </Field>



            {selectedRecallLeave && selectedRecallDates.length > 0 && (
              <div className="review-strip">
                <span>Dates to recall</span>
                <strong>{selectedRecallDates.map(formatLeaveDate).join(', ')}</strong>
              </div>
            )}

          </div>



          <div className="modal-footer">

            <SecondaryButton

              onClick={closeModal}

            >

              Save as Draft

            </SecondaryButton>



            <PrimaryButton

              disabled={

                !selectedRecallLeave ||
                selectedRecallDates.length === 0

              }

              onClick={submitRecallRequest}

            >

              Review & Submit

            </PrimaryButton>

          </div>

        </>

      ) : (

        <>

          <div className="modal-header">

            <div>

              <div className="modal-eyebrow">

                Recall Leave

              </div>



              <h2>Recall request submitted</h2>



              <p className="muted">

                Your recall request is pending Supervisor / Delegate review (UI demo).

              </p>

            </div>



            <button

              type="button"

              className="modal-close"

              onClick={closeModal}

            >

              ×

            </button>

          </div>



          <div className="modal-body">

            <div className="submission-status">

              <StatusIndicator status="Pending" />

            </div>



            <dl className="detail-list">

              <div>

                <dt>Leave Type</dt>

                <dd>

                  {

                    selectedRecallLeave?.type

                  }

                </dd>

              </div>



              <div>

                <dt>Leave Period</dt>

                <dd>

                  {

                    selectedRecallLeave?.dateRange

                  }

                </dd>

              </div>



              <div>

                <dt>Recall Type</dt>
                <dd>{remainingLeaveDays > 0 ? 'Partial recall' : 'Full recall'}</dd>
              </div>
              <div>
                <dt>Dates Requested for Recall</dt>
                <dd>{selectedRecallDates.map(formatLeaveDate).join(', ')}</dd>
              </div>
              <div>
                <dt>Days Requested</dt>
                <dd>{dayCount(selectedRecallDates.length)}</dd>
              </div>
              <div>
                <dt>Leave Remaining if Approved</dt>
                <dd>{dayCount(remainingLeaveDays)}</dd>

              </div>

            </dl>



            <div className="modal-timeline">

              <Timeline

                steps={[

                  {

                    label: 'Recall Requested',

                    state: 'done',

                    meta:

                      'Recall request submitted',

                  },

                  {

                    label:

                      'Supervisor / Delegate Review',

                    state: 'active',

                    meta: 'Awaiting decision',

                  },

                  {

                    label: 'Decision',

                    meta:

                      'Approved or rejected',

                  },

                  {

                    label:

                      'Leave Balance Update',

                    meta:

                      'Only approved recalled days are restored to the balance',

                  },

                ]}

              />

            </div>

          </div>



          <div className="modal-footer">

            <PrimaryButton onClick={closeModal}>

              Done

            </PrimaryButton>

          </div>

        </>

      )}

    </Modal>

  )





  /* =========================================================

     HOME

     ========================================================= */



  return (

    <div className="leave-page">



      {/* ACTION AREA */}



      <Card className="leave-command-card">

        <div className="leave-command-content">

          <div>

            <h1 className="leave-command-title">

              MyLeave

            </h1>



            <div className="leave-command-description">

              Manage your leave applications and

              review your leave history.

            </div>

          </div>



          <div className="leave-actions">

            {persona.key === 'protege' && (

              <SecondaryButton

                onClick={() =>

                  openModal('recall')

                }

              >

                Recall Leave

              </SecondaryButton>

            )}



            <PrimaryButton

              onClick={() =>

                openModal('apply')

              }

            >

              Apply Leave

            </PrimaryButton>

          </div>

        </div>

      </Card>





      {/* LEAVE BALANCES */}



      {persona.key === 'protege' && (

        <div className="stats-grid three leave-balances">

          <StatCard

            label="Annual Leave Balance"

            value={`${persona.leaveBalances.annual} days`}

          />



          <StatCard

            label="Expiring Annual Leave"

            value={`${persona.leaveBalances.expiringAnnual} days`}



          />



          <StatCard

            label="Unrecorded Leave"

            value={`${persona.leaveBalances.unrecorded} days`}

          />

        </div>

      )}





      {/* APPLICATION HISTORY */}



      <Card className="leave-history-card">

        <SectionHeader

          title="Leave Applications"

          description="Your recent leave requests and their current status."

           action={

    <div className="status-legend">

      <span>

        <span className="legend-dot rejected" />

        Rejected

      </span>



      <span>

        <span className="legend-dot pending" />

        Pending

      </span>



      <span>

        <span className="legend-dot approved" />

        Approved

      </span>

    </div>

  }

        />



        <div className="table-wrap">

          <table className="leave-table">

            <thead>

              <tr>

                <th>Leave Type</th>

                <th>Date</th>

                <th>Duration</th>

                <th>Status</th>

              </tr>

            </thead>



            <tbody>

              {historyApplications.map(

                (application, index) => (

                  <tr key={index}>

                    <td>

                      <strong>

                        {application.type}

                      </strong>

                    </td>



                    <td>

                      {application.date}

                    </td>



                    <td>

                      {application.duration}

                    </td>



                   <td>

  <StatusIndicator status={application.status} />

</td>

                  </tr>

                )

              )}

            </tbody>

          </table>

        </div>

      </Card>





      {/* MODALS */}



      {modal === 'apply' &&

        renderApplyModal()}



      {modal === 'recall' &&

        renderRecallModal()}

    </div>

  )

}