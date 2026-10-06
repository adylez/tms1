import React, { useMemo, useState } from 'react'
import { Badge, Card, PrimaryButton, SectionHeader, SelectInput, StatCard, TextInput, toneForStatus } from '../components/UI'
import { useApp } from '../context/AppContext'

const exportCsv = (rows) => {
  const headers = ['Timestamp','Actor','Role','Module','Action','Record','Result','Details']
  const data = [headers,...rows.map(r=>[r.time,r.actor,r.role,r.module,r.action,r.record,r.result,r.details])]
  const csv = data.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
  const a = document.createElement('a'); a.href=url; a.download='tms-audit-log.csv'; a.click(); URL.revokeObjectURL(url)
}

export default function AuditLog() {
  const { auditLogs, addAudit, notify } = useApp()
  const [query,setQuery] = useState('')
  const [module,setModule] = useState('All')
  const modules = ['All',...Array.from(new Set(auditLogs.map(x=>x.module))).sort()]
  const filtered = useMemo(()=>auditLogs.filter(row=>{
    const hay=`${row.actor} ${row.role} ${row.module} ${row.action} ${row.record} ${row.details}`.toLowerCase()
    return (module==='All'||row.module===module) && hay.includes(query.toLowerCase())
  }),[auditLogs,module,query])

  const doExport = () => { exportCsv(filtered); addAudit('Audit Log','Generated audit report','AUDIT-EXPORT',`Exported ${filtered.length} audit records.`); notify('Audit log exported') }
  return <div>
    <div className="page-heading"><div><div className="eyebrow">Security & Traceability</div><h1>Audit Log</h1><p className="muted">Central activity history for workflow actions, user-access changes, authentication and report generation.</p></div><PrimaryButton onClick={doExport}>Export CSV</PrimaryButton></div>
    <div className="stats-grid four"><StatCard label="Audit Records" value={auditLogs.length} /><StatCard label="User Access Events" value={auditLogs.filter(r=>r.module==='User Management').length} /><StatCard label="Workflow Events" value={auditLogs.filter(r=>!['User Management','Authentication','Audit Log'].includes(r.module)).length} /><StatCard label="Latest Event" value={auditLogs[0]?.time?.split(',')[0] || '—'} /></div>
    <Card><SectionHeader title="Activity log" description="Search and filter the mock audit trail. Workflow and user-management pages add records automatically." /><div className="filter-row"><label className="grow"><span>Search</span><TextInput placeholder="Actor, role, module, action or record" value={query} onChange={e=>setQuery(e.target.value)} /></label><label><span>Module</span><SelectInput value={module} onChange={e=>setModule(e.target.value)}>{modules.map(m=><option key={m}>{m}</option>)}</SelectInput></label><div className="filter-summary">{filtered.length} records</div></div>
      <div className="table-wrap mt-card"><table><thead><tr><th>Timestamp</th><th>Actor</th><th>Role</th><th>Module</th><th>Action</th><th>Record</th><th>Result</th><th>Details</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td>{r.time}</td><td><strong>{r.actor}</strong></td><td>{r.role}</td><td>{r.module}</td><td>{r.action}</td><td>{r.record}</td><td><Badge tone={toneForStatus(r.result==='Success'?'Completed':r.result)}>{r.result}</Badge></td><td className="audit-details">{r.details}</td></tr>)}</tbody></table></div>
    </Card>
    <div className="info-strip mt-card">The audit view is designed to cover key security and business actions such as login/logout, create/edit/delete operations, report generation, user-access changes and workflow decisions.</div>
  </div>
}
