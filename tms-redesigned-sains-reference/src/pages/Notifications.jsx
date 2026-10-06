import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge, Card, SectionHeader, SecondaryButton, toneForStatus } from '../components/UI'
import { useApp } from '../context/AppContext'

export default function Notifications() {
  const { notifications, markNotificationsRead, addAudit, notify } = useApp()
  const navigate = useNavigate()
  const markAll = () => { markNotificationsRead(); addAudit('Notifications','Marked all notifications as read','NOTIFICATION-CENTRE','HR marked all current notifications as read.'); notify('Notifications marked as read') }
  return <div><div className="page-heading"><div><div className="eyebrow">Notification Management</div><h1>HR notification centre</h1><p className="muted">Notifications identify the relevant process, required action and current status without changing the underlying business-process status.</p></div></div><Card><SectionHeader title="All notifications" action={<SecondaryButton onClick={markAll}>Mark All Read</SecondaryButton>} /><div className="list-stack">{notifications.map((n,index)=><button className="notification-row" key={`${n.title}-${index}`} onClick={()=>navigate(n.module)}><span><strong>{n.title}</strong><small>{n.meta}</small></span><Badge tone={toneForStatus(n.status==='New'?'Open':'Completed')}>{n.status}</Badge></button>)}</div></Card></div>
}
