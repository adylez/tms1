import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, SectionHeader, Badge, SecondaryButton } from '../components/UI'
import { notificationRows } from '../mockData'

export default function Notifications() {
  const [readAll,setReadAll] = useState(false)
  const navigate = useNavigate()
  return <div><div className="page-heading"><div><div className="eyebrow">Notifications</div><h1>Notification centre</h1><p className="muted">Process updates and items that may require your action.</p></div></div><Card><SectionHeader title="All notifications" action={<SecondaryButton onClick={()=>setReadAll(true)}>Mark All Read</SecondaryButton>} /><div className="list-stack">{notificationRows.map((n,i)=><button className="notification-row" key={n.title} onClick={()=>navigate(n.module)}><span><strong>{n.title}</strong><small>{n.meta}</small></span><Badge tone={readAll||n.status==='Read'?'neutral':'info'}>{readAll?'Read':n.status}</Badge></button>)}</div></Card></div>
}
