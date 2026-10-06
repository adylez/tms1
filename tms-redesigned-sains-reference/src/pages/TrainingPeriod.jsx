import React, { useEffect, useState } from 'react'
import { Badge, Card, DocumentPreview, Field, FlowTracker, PrimaryButton, SecondaryButton, SectionHeader, StatCard, TextArea, toneForStatus } from '../components/UI'
import { trainingChanges as initialRows } from '../mockData'
import { trainingPeriodFlow } from '../flows'
import { useApp } from '../context/AppContext'

export default function TrainingPeriod() {
  const { addAudit, notify, pushNotification } = useApp()
  const [rows, setRows] = useState(initialRows)
  const [selectedId, setSelectedId] = useState(initialRows[0].id)
  const [notes, setNotes] = useState('')
  const [showDocument, setShowDocument] = useState(false)
  const selected = rows.find(r=>r.id===selectedId) || rows[0]

  useEffect(() => setShowDocument(false), [selectedId])

  const complete = () => {
    if (selected.supervisor !== 'Approved') { notify('Only Supervisor-approved requests can be processed by HR'); return }
    setRows(current=>current.map(r=>r.id===selectedId?{...r,status:'Completed',step:6}:r))
    addAudit('Training Period','Confirmed HR processing',selected.id,`${selected.type} processed. Previous end ${selected.currentEnd}; revised end ${selected.approvedEnd}. ${notes || 'No additional HR note.'}`)
    pushNotification(`${selected.id} training-period change completed`, '/training-period')
    notify('Training period change completed')
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">Updated BPMN · Training Period Change</div><h1>HR processing queue</h1><p className="muted">TMS validates the request and the Supervisor decides first. Only approved requests are forwarded to HR for processing and confirmation.</p></div></div>
    <div className="stats-grid three"><StatCard label="Awaiting HR Processing" value={rows.filter(r=>r.status==='Awaiting HR Processing').length} accent /><StatCard label="Completed" value={rows.filter(r=>r.status==='Completed').length} /><StatCard label="Rejected by Supervisor" value={rows.filter(r=>r.status==='Rejected by Supervisor').length} helper="Never enters HR action queue" /></div>
    <Card><SectionHeader title={`${selected.id} · ${selected.trainee}`} description="Current request flow" action={<Badge tone={toneForStatus(selected.status)}>{selected.status}</Badge>} /><FlowTracker steps={trainingPeriodFlow} current={selected.step || 4} /></Card>
    <div className="split-layout mt-card">
      <Card><SectionHeader title="Training period requests" /><div className="table-wrap"><table><thead><tr><th>Request</th><th>Trainee</th><th>Type</th><th>Current End</th><th>Approved / Proposed End</th><th>Supervisor</th><th>Status</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} className={selectedId===r.id?'selected-row':''} onClick={()=>{setSelectedId(r.id);setNotes('')}}><td>{r.id}</td><td><strong>{r.trainee}</strong></td><td>{r.type}</td><td>{r.currentEnd}</td><td>{r.approvedEnd}</td><td>{r.supervisor}</td><td><Badge tone={toneForStatus(r.status)}>{r.status}</Badge></td></tr>)}</tbody></table></div></Card>
      <Card className="detail-panel"><SectionHeader title="Approved change details" description={selected.trainee} />
        <dl className="detail-list"><div><dt>Request type</dt><dd>{selected.type}</dd></div><div><dt>Current end date</dt><dd>{selected.currentEnd}</dd></div><div><dt>Approved end date</dt><dd>{selected.approvedEnd}</dd></div><div><dt>Supervisor decision</dt><dd>{selected.supervisor}</dd></div><div><dt>Reason</dt><dd>{selected.reason}</dd></div></dl>
        <Field label="HR Processing Notes"><TextArea rows="4" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Record processing details or administrative notes" /></Field>
        {selected.status==='Awaiting HR Processing' ? <div className="footer-actions"><SecondaryButton onClick={()=>setShowDocument(value=>!value)}>{showDocument?'Hide Supporting Document':'View Supporting Document'}</SecondaryButton><PrimaryButton onClick={complete}>Confirm HR Processing</PrimaryButton></div> : <div className="info-strip mt-card">No HR action is available for this request in its current state.</div>}
        {showDocument && <div className="inline-document-region"><DocumentPreview compact title="Training Extension Supporting Letter" owner={selected.trainee} process="Training Period" version="Approved supporting document" status={selected.supervisor} reference={selected.id} onClose={()=>setShowDocument(false)} /></div>}
      </Card>
    </div>
  </div>
}
