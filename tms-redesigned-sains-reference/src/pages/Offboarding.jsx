import React, { useEffect, useState } from 'react'
import { Badge, Card, FlowTracker, PrimaryButton, SecondaryButton, SectionHeader, StatCard, toneForStatus } from '../components/UI'
import { offboardingRows as initialRows } from '../mockData'
import { offboardingFlow } from '../flows'
import { useApp } from '../context/AppContext'

export default function Offboarding() {
  const { addAudit, notify, pushNotification } = useApp()
  const [rows,setRows] = useState(initialRows)
  const [selectedId,setSelectedId] = useState(initialRows[0].id)
  const selected = rows.find(r=>r.id===selectedId) || rows[0]
  const [step,setStep] = useState(selected.step || 3)
  useEffect(()=>setStep(selected.step || 3),[selectedId,selected.step])

  const update = (changes) => setRows(current=>current.map(r=>r.id===selectedId?{...r,...changes}:r))
  const action = (next,label,details,changes={},options={}) => {
    update({...changes,step:next}); setStep(next); addAudit('Offboarding',label,selected.id,details,options); pushNotification(`${selected.id}: ${label}`, '/offboarding'); notify(label)
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">Updated BPMN · Offboarding</div><h1>Completion & clearance</h1><p className="muted">After trainee and Supervisor clearance, HR reviews access, administers final allowance, handles certificate issuance and records final details in TMS/SUMS.</p></div></div>
    <div className="stats-grid four"><StatCard label="In Offboarding" value={rows.filter(r=>r.status!=='Completed').length} accent /><StatCard label="Access Review" value={rows.filter(r=>r.status==='HR Access Review').length} /><StatCard label="Certificate Review" value={rows.filter(r=>r.status==='Certificate Review').length} /><StatCard label="Completed" value={rows.filter(r=>r.status==='Completed').length} /></div>
    <Card><SectionHeader title={`${selected.id} · ${selected.trainee}`} description="Current offboarding flow" action={<Badge tone={toneForStatus(selected.status)}>{selected.status}</Badge>} /><FlowTracker steps={offboardingFlow} current={step} /></Card>
    <div className="split-layout mt-card">
      <Card><SectionHeader title="Offboarding cases" /><div className="table-wrap"><table><thead><tr><th>Case</th><th>Trainee</th><th>End Date</th><th>Supervisor</th><th>Access</th><th>Final Allowance</th><th>Status</th></tr></thead><tbody>{rows.map(r=><tr key={r.id} className={selectedId===r.id?'selected-row':''} onClick={()=>setSelectedId(r.id)}><td>{r.id}</td><td><strong>{r.trainee}</strong><small className="table-subtext">{r.type}</small></td><td>{r.end}</td><td>{r.supervisor}</td><td>{r.access}</td><td>{r.finalAllowance}</td><td><Badge tone={toneForStatus(r.status)}>{r.status}</Badge></td></tr>)}</tbody></table></div></Card>
      <Card className="detail-panel"><SectionHeader title="HR offboarding actions" description={selected.trainee} />
        <dl className="detail-list"><div><dt>End date</dt><dd>{selected.end}</dd></div><div><dt>Supervisor clearance</dt><dd>{selected.supervisor}</dd></div><div><dt>System access</dt><dd>{selected.access}</dd></div><div><dt>Final allowance</dt><dd>{selected.finalAllowance}</dd></div><div><dt>Certificate</dt><dd>{selected.certificate}</dd></div></dl>
        <div className="footer-actions left">
          {step===3 && <PrimaryButton onClick={()=>action(4,'Reviewed system accounts and access checklist','Access removal timing reviewed and recorded.',{access:'Scheduled / recorded',status:'Final Allowance Review'})}>Complete Access Review</PrimaryButton>}
          {step===4 && <PrimaryButton onClick={()=>action(5,'Reviewed and edited final allowance information','HR completed final allowance administration for Director verification.',{finalAllowance:'Awaiting Director',status:'Awaiting Director'})}>Complete Final Allowance Review</PrimaryButton>}
          {step===5 && <><SecondaryButton onClick={()=>action(4,'Director requested allowance amendment','Prototype external event: Director requested amendment.',{finalAllowance:'Amendment required',status:'Final Allowance Review'},{actor:'Farah Yusuf',role:'CTD Director'})}>Prototype: Director Requests Amendment</SecondaryButton><SecondaryButton onClick={()=>action(6,'Director approved final allowance','Prototype external event: Director approved final allowance list.',{finalAllowance:'Approved',status:'Awaiting Finance'},{actor:'Farah Yusuf',role:'CTD Director'})}>Prototype: Director Approves</SecondaryButton></>}
          {step===6 && <SecondaryButton onClick={()=>action(7,'Finance completed final payment','Prototype external event: Finance payment recorded.',{finalAllowance:'Paid',status:'Certificate Review'},{actor:'Nadia Rahman',role:'Finance'})}>Prototype: Finance Paid</SecondaryButton>}
          {step===7 && <PrimaryButton onClick={()=>action(8,'Issued trainee completion certificate','HR reviewed, approved and issued the completion certificate.',{certificate:'Issued',status:'TMS / SUMS Update'})}>Issue Completion Certificate</PrimaryButton>}
          {step===8 && <PrimaryButton onClick={()=>action(9,'Updated TMS and SUMS / closed offboarding','Final trainee details and lifecycle status recorded.',{status:'Completed',access:'Removed'})}>Update TMS / SUMS & Close</PrimaryButton>}
        </div>
        {step<3 && <div className="info-strip mt-card">The case is still with the trainee or Supervisor. HR actions begin after Supervisor clearance.</div>}
      </Card>
    </div>
  </div>
}
