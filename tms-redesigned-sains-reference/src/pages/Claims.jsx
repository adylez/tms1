import React, { useEffect, useState } from 'react'
import { Badge, Card, DocumentPreview, Field, FlowTracker, PrimaryButton, SecondaryButton, SectionHeader, StatCard, TextArea, toneForStatus } from '../components/UI'
import { claimRows as initialClaims } from '../mockData'
import { claimFlow } from '../flows'
import { useApp } from '../context/AppContext'

export default function Claims() {
  const { addAudit, notify, pushNotification } = useApp()
  const [claims, setClaims] = useState(initialClaims)
  const [selectedId, setSelectedId] = useState(initialClaims[0].id)
  const [remarks, setRemarks] = useState('')
  const [showDocument, setShowDocument] = useState(false)
  const selected = claims.find(c=>c.id===selectedId) || claims[0]
  useEffect(() => { setRemarks(''); setShowDocument(false) }, [selectedId])

  const update = (changes) => setClaims(current=>current.map(c=>c.id===selectedId?{...c,...changes}:c))
  const approve = () => {
    update({status:'Forwarded to Supervisor', step:3})
    addAudit('Claims','Approved HR review',selected.id,`HR review approved. Eligible amount RM ${selected.eligible.toFixed(2)}; claim forwarded to Supervisor.`)
    pushNotification(`${selected.id} forwarded to Supervisor`, '/claims')
    notify('Claim forwarded to Supervisor')
  }
  const reject = () => {
    if (!remarks.trim()) { notify('Enter a rejection reason first'); return }
    update({status:'Rejected by HR', step:5})
    addAudit('Claims','Rejected claim at HR review',selected.id,remarks)
    pushNotification(`${selected.id} rejected during HR review`, '/claims')
    notify('Claim rejected and trainee notification queued')
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">Updated BPMN · Claim Management</div><h1>HR claim review</h1><p className="muted">TMS validates claim rules and the eligible amount first. Only claims configured for HR review enter this queue before Supervisor and Director approval.</p></div></div>
    <div className="stats-grid three"><StatCard label="Pending HR Review" value={claims.filter(c=>c.status==='Pending HR Review').length} accent /><StatCard label="Forwarded to Supervisor" value={claims.filter(c=>c.status==='Forwarded to Supervisor').length} /><StatCard label="Direct to Supervisor" value={claims.filter(c=>c.route==='Direct to Supervisor').length} helper="Not an HR action" /></div>
    <Card><SectionHeader title={`${selected.id} · ${selected.trainee}`} description="Current claim flow" action={<Badge tone={toneForStatus(selected.status)}>{selected.status}</Badge>} /><FlowTracker steps={claimFlow} current={selected.step || 2} /></Card>
    <div className="split-layout mt-card">
      <Card><SectionHeader title="Claims queue" description="Rows routed directly to a Supervisor remain visible but are not actionable by HR." /><div className="table-wrap"><table><thead><tr><th>Claim</th><th>Trainee</th><th>Type</th><th>Claimed</th><th>Eligible</th><th>Route</th><th>Status</th></tr></thead><tbody>{claims.map(c=><tr key={c.id} className={selectedId===c.id?'selected-row':''} onClick={()=>setSelectedId(c.id)}><td><strong>{c.id}</strong><small className="table-subtext">{c.submitted}</small></td><td>{c.trainee}</td><td>{c.type}</td><td>RM {c.amount.toFixed(2)}</td><td>RM {c.eligible.toFixed(2)}</td><td>{c.route}</td><td><Badge tone={toneForStatus(c.status)}>{c.status}</Badge></td></tr>)}</tbody></table></div></Card>
      <Card className="detail-panel"><SectionHeader title="HR review details" description={selected.validation} />
        <dl className="detail-list"><div><dt>Claimed amount</dt><dd>RM {selected.amount.toFixed(2)}</dd></div><div><dt>TMS eligible amount</dt><dd>RM {selected.eligible.toFixed(2)}</dd></div><div><dt>Routing</dt><dd>{selected.route}</dd></div><div><dt>Supporting documents</dt><dd><button type="button" className="inline-link" onClick={()=>setShowDocument(value=>!value)}>{showDocument?'Hide attachments':`View ${selected.documents}`}</button></dd></div><div><dt>Submitted</dt><dd>{selected.submitted}</dd></div></dl>
        <Field label="HR Remarks" hint="A reason is required before HR rejection"><TextArea rows="4" value={remarks} onChange={e=>setRemarks(e.target.value)} placeholder="Record validation notes or rejection reason" /></Field>
        {showDocument && <div className="inline-document-region"><DocumentPreview compact title={`${selected.type} Claim Supporting Receipt`} owner={selected.trainee} process="Claims" version={selected.documents} status={selected.validation} reference={selected.id} onClose={()=>setShowDocument(false)} /></div>}
        {selected.status==='Pending HR Review' ? <div className="footer-actions"><SecondaryButton onClick={reject}>Reject with Reason</SecondaryButton><PrimaryButton onClick={approve}>Approve HR Review & Forward</PrimaryButton></div> : <div className="info-strip mt-card">No HR decision is available at this stage. The current owner is shown in the flow above.</div>}
      </Card>
    </div>
  </div>
}
