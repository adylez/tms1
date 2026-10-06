import React, { useState } from 'react'
import { Badge, Card, FlowTracker, SectionHeader, StatCard, toneForStatus } from '../components/UI'
import { leaveRows } from '../mockData'
import { leaveFlow } from '../flows'

export default function Leave() {
  const [filter, setFilter] = useState('All')
  const filtered = filter==='All' ? leaveRows : leaveRows.filter(r=>r.status===filter)
  return <div>
    <div className="page-heading"><div><div className="eyebrow">Updated BPMN · Leave Management</div><h1>Leave monitoring</h1><p className="muted">Trainees submit leave in TMS; the assigned Supervisor or Delegate decides. Approved leave is sent to BSMS for attendance updating.</p></div><Badge tone="neutral">Monitor only</Badge></div>
    <div className="stats-grid three"><StatCard label="Approved This Month" value="12" /><StatCard label="Pending Approver" value="3" /><StatCard label="BSMS Sync Exceptions" value="0" helper="Approved leave only" /></div>
    <Card><SectionHeader title="Leave process" description="HR has visibility, but no approve/reject action is exposed in the HR view." /><FlowTracker steps={leaveFlow} current={5} /></Card>
    <Card className="mt-card"><SectionHeader title="Leave applications" description="Current application status within the authorised HR scope." action={<select className="compact-select" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Approved</option><option>Pending</option><option>Rejected</option></select>} />
      <div className="table-wrap"><table><thead><tr><th>ID</th><th>Trainee</th><th>Leave Type</th><th>Period</th><th>Days</th><th>Approver</th><th>Status</th><th>BSMS</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td>{r.id}</td><td><strong>{r.trainee}</strong></td><td>{r.type}</td><td>{r.period}</td><td>{r.days}</td><td>{r.approver}</td><td><Badge tone={toneForStatus(r.status)}>{r.status}</Badge></td><td>{r.bsms}</td></tr>)}</tbody></table></div>
    </Card>
  </div>
}
