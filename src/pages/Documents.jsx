import React, { useState } from 'react'
import { Card, SectionHeader, Badge, SecondaryButton } from '../components/UI'

const docs = [
  ['Offer Letter','Onboarding','Official','PDF'],
  ['Personal Data Protection Consent','Onboarding','Completed','PDF'],
  ['Declaration of Secrecy','Onboarding','Completed','PDF'],
  ['Leave Supporting Document','Leave','Stored','PDF'],
]

export default function Documents() {
  const [filter,setFilter] = useState('All')
  const filtered = filter==='All'?docs:docs.filter(d=>d[1]===filter)
  return <div><div className="page-heading"><div><div className="eyebrow">Documents</div><h1>My documents</h1><p className="muted">Trainee-related files associated with your business processes.</p></div></div><Card><SectionHeader title="Document library" action={<select className="compact-select" value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Onboarding</option><option>Leave</option></select>} /><div className="list-stack">{filtered.map(d=><div className="file-row" key={d[0]}><span><strong>{d[0]}</strong><small>{d[1]} · {d[3]}</small></span><div className="row-actions"><Badge>{d[2]}</Badge><SecondaryButton>View</SecondaryButton></div></div>)}</div></Card></div>
}
