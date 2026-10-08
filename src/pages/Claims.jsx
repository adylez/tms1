import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Card,
  SectionHeader,
  Badge,
  Field,
  SelectInput,
  TextInput,
  TextArea,
  PrimaryButton,
  SecondaryButton,
  Timeline
} from '../components/UI'
import { protegeClaimTypes, industrialClaimTypes } from '../mockData'

const MILEAGE_LOCATIONS = [
  'SAINS Eco Mall',
  'SAINS CTO',
  'SAINS STO',
  'SAINS Samarahan',
  'SAINS 3rd Mile'
]

const emptyMileage = () => ({
  contact: '+60 12-345 6789',
  registration: '',
  vehicleType: 'Car',
  address: '',
  vehicleRemarks: '',
  date: '',
  returnTrip: 'Yes',
  depart: '',
  arrive: '',
  routeStart: 'SAINS Eco Mall',
  routeEnd: 'SAINS CTO',
  remarks: '',
  fileName: ''
})

const emptyItem = () => ({
  from: '',
  to: '',
  claimType: '',
  particulars: '',
  supplier: '',
  invoice: '',
  amount: '',
  remarks: ''
})

export default function Claims({ persona }) {
  const types = useMemo(
    () => (persona.key === 'protege' ? protegeClaimTypes : industrialClaimTypes),
    [persona.key]
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [claimType, setClaimType] = useState(types[0] || '')
  const [rows, setRows] = useState([emptyItem()])
  const [mileage, setMileage] = useState(emptyMileage)
  const [submitted, setSubmitted] = useState(false)
  const [draftSaved, setDraftSaved] = useState(false)
  const [draftMessage, setDraftMessage] = useState('')
  const [demoClaims, setDemoClaims] = useState([])
  const [lastClaimId, setLastClaimId] = useState('')
  const closeButtonRef = useRef(null)

  useEffect(() => {
    setClaimType(types[0] || '')
    setRows([emptyItem()])
    setMileage(emptyMileage())
    setModalOpen(false)
    setSubmitted(false)
    setDraftSaved(false)
    setDraftMessage('')
    setDemoClaims([])
    setLastClaimId('')
  }, [persona.key, types])

  useEffect(() => {
    if (!modalOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setModalOpen(false)
      }
      if (event.key === 'Tab') {
        const dialog = closeButtonRef.current?.closest('[role="dialog"]')
        if (!dialog) return
        const items = [...dialog.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
        )].filter(el => el.getClientRects().length > 0)
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus?.()
    }
  }, [modalOpen])

  const resetForm = () => {
    setClaimType(types[0] || '')
    setRows([emptyItem()])
    setMileage(emptyMileage())
    setSubmitted(false)
    setDraftSaved(false)
    setDraftMessage('')
  }

  const openNewClaim = () => {
    // Reopening an existing saved draft restores the values entered earlier.
    if (!draftSaved) resetForm()
    setSubmitted(false)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    if (!draftSaved) resetForm()
  }

  const saveDraft = () => {
    setDraftSaved(true)
    setDraftMessage('Draft saved for this demo session. You can close and reopen the form to continue.')
  }

  const updateRow = (index, key, value) => {
    setDraftMessage('')
    setRows(current => current.map((row, i) => (
      i === index ? { ...row, [key]: value } : row
    )))
  }

  const total = rows.reduce((sum, row) => sum + (Number(row.amount) || 0), 0)
  const updateMileage = (key, value) => {
    setDraftMessage('')
    setMileage(current => ({ ...current, [key]: value }))
  }

  const handleSubmit = () => {
    // UI-only prototype: record a temporary row and show a mock approval screen.
    const id = `CLM-DEMO-${String(demoClaims.length + 1).padStart(3, '0')}`
    setLastClaimId(id)
    setDemoClaims(current => [{
      id,
      type: claimType,
      amount: claimType === 'Mileage' ? '—' : `RM ${total.toFixed(2)}`
    }, ...current])
    setDraftSaved(false)
    setDraftMessage('')
    setSubmitted(true)
  }

  return (
    <div className="claims-page">
      <div className="page-heading">
        <PrimaryButton onClick={openNewClaim}>Apply Claim</PrimaryButton>
        {draftSaved && !modalOpen && <Badge tone="info">Draft saved</Badge>}
      </div>

      <Card>
        <SectionHeader title="Claim history" 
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
          <table>
            <thead>
              <tr><th>Claim</th><th>Type</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {demoClaims.map(claim => (
                <tr key={claim.id}>
                  <td>{claim.id}</td>
                  <td>{claim.type}</td>
                  <td>{claim.amount}</td>
                  <td><Badge tone="info">Pending</Badge></td>
                </tr>
              ))}
              <tr>
                <td>CLM-2026-0012</td>
                <td>Mileage</td>
                <td>RM 72.40</td>
                <td><Badge tone="info">Pending</Badge></td>
              </tr>
              <tr>
                <td>CLM-2026-0009</td>
                <td>{persona.key === 'protege' ? 'Travel Expenses' : 'Sustenance'}</td>
                <td>RM 35.00</td>
                <td><Badge tone="success">Approved</Badge></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {modalOpen && (
        <div
          className="claim-modal-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <section
            className="claim-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="claim-modal-title"
          >
            <header className="claim-modal-header">
              <div>
                <div className="eyebrow">CLAIMS</div>
                <h2 id="claim-modal-title">
                  {submitted ? 'Claim submitted' : 'New claim'}
                </h2>
                <p className="muted">
                  {submitted
                    ? 'Your claim has entered the demo review workflow.'
                    : 'Complete the claim details below.'}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="claim-modal-close"
                aria-label="Close claim form"
                onClick={closeModal}
              >
                ×
              </button>
            </header>

            <div className="claim-modal-body">
              {submitted ? (
                <div className="claim-modal-success">
                  <Badge tone="info">Pending</Badge>
                  <div className="two-col">
                    <Card>
                      <SectionHeader title={`Claim #${lastClaimId}`} />
                      <dl className="detail-list">
                        <div><dt>Type</dt><dd>{claimType}</dd></div>
                        <div><dt>Category</dt><dd>{persona.category}</dd></div>
                        <div>
                          <dt>Total Claimed</dt>
                          <dd>{claimType === 'Mileage'
                            ? 'Calculated from mileage details'
                            : `RM ${total.toFixed(2)}`}</dd>
                        </div>
                      </dl>
                      <div className="footer-actions">
                        <SecondaryButton onClick={closeModal}>Back to Claims</SecondaryButton>
                      </div>
                    </Card>
                    <Card>
                      <SectionHeader title="Approval progress" />
                      <Timeline steps={[
                        { label: 'Submitted', state: 'done', meta: 'Claim submitted by trainee' },
                        { label: 'HR Review', state: 'done', meta: 'Where required' },
                        { label: 'Supervisor Review', state: 'active', meta: 'Current step' },
                        { label: 'Director Review', meta: 'Final approval stage' },
                        { label: 'Final Decision', meta: 'Trainee notified' }
                      ]} />
                    </Card>
                  </div>
                </div>
              ) : (
                <>
                  <Card>
                    <div className="form-grid two">
                      <Field label="Trainee Category">
                        <TextInput value={persona.category} disabled />
                      </Field>
                      <Field label="Claim Type">
                        <SelectInput
                          value={claimType}
                          onChange={event => {
                            setClaimType(event.target.value)
                            setDraftMessage('')
                          }}
                        >
                          {types.map(type => <option key={type} value={type}>{type}</option>)}
                        </SelectInput>
                      </Field>
                    </div>
                  </Card>

                  {draftMessage && (
                    <p className="claim-draft-message" role="status">{draftMessage}</p>
                  )}

                  {claimType === 'Mileage' ? (
                    <MileageForm
                      persona={persona}
                      mileage={mileage}
                      updateMileage={updateMileage}
                      onSaveDraft={saveDraft}
                      onSubmit={handleSubmit}
                    />
                  ) : (
                    <TravelMiscForm
                      persona={persona}
                      claimType={claimType}
                      rows={rows}
                      setRows={setRows}
                      updateRow={updateRow}
                      total={total}
                      onSaveDraft={saveDraft}
                      onSubmit={handleSubmit}
                    />
                  )}
                </>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

function MileageForm({ persona, mileage, updateMileage, onSaveDraft, onSubmit }) {
  const edit = key => event => updateMileage(key, event.target.value)
  // Illustrative distance only; not a map-derived distance.
  const distance = mileage.routeStart === mileage.routeEnd ? 0 : 18
  const calculatedTrip = mileage.returnTrip === 'Yes' ? distance * 2 : distance

  return (
    <>
      <Card className="mt-card">
        <SectionHeader title="1. Personal Information" />
        <div className="form-grid two">
          <Field label="Name"><TextInput value={persona.name} disabled /></Field>
          <Field label="Trainee ID"><TextInput value={persona.traineeId} disabled /></Field>
          <Field label="Division / Section">
            <TextInput value={`${persona.division} / ${persona.section}`} disabled />
          </Field>
          <Field label="Contact No.">
            <TextInput value={mileage.contact} onChange={edit('contact')} />
          </Field>
        </div>
      </Card>

      <Card className="mt-card">
        <SectionHeader
          title="2. Vehicle Information / Address"
          description="Fields can be refined once the exact business form is confirmed."
        />
        <div className="form-grid two">
          <Field label="Vehicle Registration No.">
            <TextInput placeholder="QAB 1234" value={mileage.registration} onChange={edit('registration')} />
          </Field>
          <Field label="Vehicle Type">
            <SelectInput value={mileage.vehicleType} onChange={edit('vehicleType')}>
              <option>Car</option><option>Motorcycle</option>
            </SelectInput>
          </Field>
          <Field label="Residential / Mailing Address">
            <TextArea rows="3" placeholder="Enter applicable address"
              value={mileage.address} onChange={edit('address')} />
          </Field>
          <Field label="Vehicle Information Remarks">
            <TextArea rows="3" placeholder="Optional remarks"
              value={mileage.vehicleRemarks} onChange={edit('vehicleRemarks')} />
          </Field>
        </div>
      </Card>

      <Card className="mt-card">
        <SectionHeader title="3. Mileage Claim Details" />
        <div className="form-grid two">
          <Field label="Travel Date">
            <TextInput type="date" value={mileage.date} onChange={edit('date')} />
          </Field>
          <Field label="Return Trip">
            <SelectInput value={mileage.returnTrip} onChange={edit('returnTrip')}>
              <option>Yes</option><option>No</option>
            </SelectInput>
          </Field>
          <Field label="Time Depart">
            <TextInput type="time" value={mileage.depart} onChange={edit('depart')} />
          </Field>
          <Field label="Time Arrive">
            <TextInput type="time" value={mileage.arrive} onChange={edit('arrive')} />
          </Field>
          <Field label="Route Start">
            <SelectInput value={mileage.routeStart} onChange={edit('routeStart')}>
              {MILEAGE_LOCATIONS.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </SelectInput>
          </Field>
          <Field label="Route End">
            <SelectInput value={mileage.routeEnd} onChange={edit('routeEnd')}>
              {MILEAGE_LOCATIONS.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </SelectInput>
          </Field>
          <Field label="Distance Covered">
            <TextInput value={`${distance} km`} disabled />
          </Field>
          <Field label="Calculated Trip">
            <TextInput value={`${calculatedTrip} km (${mileage.returnTrip === 'Yes' ? 'Return' : 'One-way'})`} disabled />
          </Field>
        </div>
        <Field label="Remarks">
          <TextArea rows="4" placeholder="Enter mileage claim remarks"
            value={mileage.remarks} onChange={edit('remarks')} />
        </Field>
      </Card>

      <Card className="mt-card">
        <SectionHeader
          title="4. Supporting Documents"
          description="Attach supporting documents for this mileage claim (UI demo only)."
        />
        <Field label="File Upload" hint="PDF, JPG, JPEG or PNG. ">
          <TextInput
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={event => updateMileage('fileName', event.target.files?.[0]?.name || '')}
          />
        </Field>
        {mileage.fileName && (
          <p className="muted small" role="status">
            Selected file: {mileage.fileName}
          </p>
        )}
        <div className="footer-actions">
          <SecondaryButton onClick={onSaveDraft}>Save Draft</SecondaryButton>
          <PrimaryButton onClick={onSubmit}>Review &amp; Submit</PrimaryButton>
        </div>
      </Card>
    </>
  )
}

function TravelMiscForm({ persona, claimType, rows, setRows, updateRow, total, onSaveDraft, onSubmit }) {
  return (
    <>
      <Card className="mt-card">
        <SectionHeader title="1. Personal Information" />
        <div className="form-grid two">
          <Field label="Name"><TextInput value={persona.name} disabled /></Field>
          <Field label="Trainee ID"><TextInput value={persona.traineeId} disabled /></Field>
          <Field label="Division / Section">
            <TextInput value={`${persona.division} / ${persona.section}`} disabled />
          </Field>
          <Field label="Selected Claim Type"><TextInput value={claimType} disabled /></Field>
        </div>
      </Card>

      <Card className="mt-card">
        <SectionHeader
          title="2. Claim Details"
          description="Add multiple claim rows under one submission."
        />
        <div className="claim-row-stack">
          {rows.map((row, index) => (
            <div className="claim-item" key={index}>
              <div className="claim-item-head">
                <strong>Claim Item {index + 1}</strong>
                {rows.length > 1 && (
                  <button
                    type="button"
                    className="text-btn danger"
                    onClick={() => setRows(current => current.filter((_, i) => i !== index))}
                  >Remove</button>
                )}
              </div>
              <div className="form-grid two">
                <Field label="Date / Time (From)">
                  <TextInput type="datetime-local" value={row.from}
                    onChange={event => updateRow(index, 'from', event.target.value)} />
                </Field>
                <Field label="Date / Time (To)">
                  <TextInput type="datetime-local" value={row.to}
                    onChange={event => updateRow(index, 'to', event.target.value)} />
                </Field>
                <Field label="Type of Claim">
                  <TextInput placeholder="e.g. Misc-Zoom Subscription Fee (Staff)" value={row.claimType}
                    onChange={event => updateRow(index, 'claimType', event.target.value)} />
                </Field>
                <Field label="Particulars of Claim">
                  <TextInput placeholder="e.g. KCH-KL" value={row.particulars}
                    onChange={event => updateRow(index, 'particulars', event.target.value)} />
                </Field>
                <Field label="Supplier Name">
                  <TextInput value={row.supplier}
                    onChange={event => updateRow(index, 'supplier', event.target.value)} />
                </Field>
                <Field label="Invoice Number / Receipt">
                  <TextInput value={row.invoice}
                    onChange={event => updateRow(index, 'invoice', event.target.value)} />
                </Field>
                <Field label="Claimable Amount (RM)">
                  <TextInput type="number" min="0" step="0.01" value={row.amount}
                    onChange={event => updateRow(index, 'amount', event.target.value)} />
                </Field>
                <Field label="File Attachment" hint="UI demo only">
                  <TextInput type="file" />
                </Field>
              </div>
              <Field label="Remarks">
                <TextArea rows="3" value={row.remarks}
                  onChange={event => updateRow(index, 'remarks', event.target.value)} />
              </Field>
            </div>
          ))}
        </div>
        <div className="claim-actions">
          <SecondaryButton onClick={() => setRows(current => [...current, emptyItem()])}>
            + Add Another Row
          </SecondaryButton>
          <div className="claim-total">
            <span>Total Claimed</span>
            <strong>RM {total.toFixed(2)}</strong>
          </div>
        </div>
        <div className="footer-actions">
          <SecondaryButton onClick={onSaveDraft}>Save Draft</SecondaryButton>
          <PrimaryButton onClick={onSubmit}>Review &amp; Submit</PrimaryButton>
        </div>
      </Card>
    </>
  )
}
