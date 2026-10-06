import React, { useEffect, useMemo, useState } from 'react'
import { Badge, Card, DangerButton, Field, PrimaryButton, SecondaryButton, SectionHeader, SelectInput, StatCard, TextInput, toneForStatus } from '../components/UI'
import { useApp } from '../context/AppContext'
import { nextPrefixedId, todayLabel } from '../utils'

const roleOptions = ['HR Admin','Supervisor','Finance','Section Head','CTD Director','System Administrator']

export default function UserManagement() {
  const { users, setUsers, addAudit, notify, pushNotification, confirm } = useApp()
  const [query,setQuery] = useState('')
  const [selectedId,setSelectedId] = useState(users[0]?.id || '')
  const [showAdd,setShowAdd] = useState(false)
  const [draft,setDraft] = useState({name:'',username:'',role:'Supervisor',scope:'Assigned trainees'})
  const selected = users.find(u=>u.id===selectedId) || users[0]
  const [scopeDraft,setScopeDraft] = useState(selected?.scope || '')
  const filtered = useMemo(()=>users.filter(u=>`${u.name} ${u.username} ${u.role} ${u.scope}`.toLowerCase().includes(query.toLowerCase())),[users,query])

  useEffect(() => {
    setScopeDraft(selected?.scope || '')
  }, [selected?.id])

  const addUser = () => {
    if (!draft.name.trim() || !draft.username.trim()) { notify('Enter the user name and LDAP username', { tone: 'error' }); return }
    if (users.some(user => user.username.toLowerCase() === draft.username.trim().toLowerCase())) {
      notify('That LDAP username already has TMS access.', { tone: 'error' })
      return
    }
    const id = nextPrefixedId(users, 'USR-', 3)
    const next = {...draft,name:draft.name.trim(),username:draft.username.trim(),id,status:'Active',source:'SUMS/LDAP',lastReview:todayLabel()}
    setUsers(current=>[...current,next]); setSelectedId(id); setShowAdd(false); setDraft({name:'',username:'',role:'Supervisor',scope:'Assigned trainees'})
    addAudit('User Management','Assigned TMS access',id,`${next.name} assigned role ${next.role} with scope ${next.scope}. Identity remains in SUMS/LDAP.`)
    pushNotification(`TMS access assigned to ${next.name}`,'/user-management'); notify('TMS access assigned')
  }
  const updateSelected = (changes, action, details) => {
    if (!selected) return
    setUsers(current=>current.map(u=>u.id===selected.id?{...u,...changes}:u))
    addAudit('User Management',action,selected.id,details)
    notify(action)
  }
  const review = () => updateSelected({lastReview:todayLabel()},'Reviewed TMS access',`${selected.name} role ${selected.role} and scope ${selected.scope} reviewed.`)
  const toggleStatus = () => {
    const status = selected.status==='Active'?'Suspended':'Active'
    updateSelected({status},status==='Suspended'?'Suspended TMS access':'Reactivated TMS access',`${selected.name} TMS access changed to ${status}.`)
  }
  const remove = async () => {
    if (!selected) return
    const confirmed = await confirm({
      title: 'Remove TMS access?',
      message: `Remove ${selected.name} from the TMS access list? Their SUMS/LDAP identity will not be deleted.`,
      confirmLabel: 'Remove access',
      tone: 'danger',
    })
    if (!confirmed) return
    const removed = selected
    const remaining = users.filter(u=>u.id!==removed.id)
    setUsers(remaining)
    setSelectedId(remaining[0]?.id || '')
    addAudit('User Management','Removed TMS access',removed.id,`${removed.name} removed from the TMS access list. SUMS/LDAP identity was not deleted.`)
    notify('TMS access removed')
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">Role-Based Access Control</div><h1>User Management</h1><p className="muted">Assign, change, review, suspend and remove TMS access. TMS manages application roles and authorised scope only; identity and password ownership remain under SUMS/LDAP.</p></div><PrimaryButton onClick={()=>setShowAdd(!showAdd)}>{showAdd?'Close Form':'+ Assign Access'}</PrimaryButton></div>
    <div className="stats-grid four"><StatCard label="TMS Users" value={users.length} /><StatCard label="Active" value={users.filter(u=>u.status==='Active').length} /><StatCard label="Suspended" value={users.filter(u=>u.status==='Suspended').length} accent /><StatCard label="Identity Source" value="SUMS/LDAP" helper="Credentials not managed in TMS" /></div>
    <div className="info-strip">User-management actions create audit records automatically. Password resets, authentication credentials and deletion of the underlying SAINS identity are outside this TMS page.</div>

    {showAdd && <Card className="mt-card"><SectionHeader title="Assign TMS access" description="The LDAP username must already exist in the applicable SAINS identity service." /><div className="form-grid two"><Field label="Full name"><TextInput value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} placeholder="e.g. Sarah Lee" /></Field><Field label="LDAP username"><TextInput value={draft.username} onChange={e=>setDraft({...draft,username:e.target.value})} placeholder="e.g. sarahl" /></Field><Field label="TMS role"><SelectInput value={draft.role} onChange={e=>setDraft({...draft,role:e.target.value})}>{roleOptions.map(r=><option key={r}>{r}</option>)}</SelectInput></Field><Field label="Authorised scope"><TextInput value={draft.scope} onChange={e=>setDraft({...draft,scope:e.target.value})} /></Field></div><div className="footer-actions"><SecondaryButton onClick={()=>setShowAdd(false)}>Cancel</SecondaryButton><PrimaryButton onClick={addUser}>Assign Access</PrimaryButton></div></Card>}

    <div className="split-layout mt-card">
      <Card><SectionHeader title="TMS access list" description="Role and scope determine which TMS functions and data a user can access." /><div className="search-row"><TextInput placeholder="Search user, role or scope" value={query} onChange={e=>setQuery(e.target.value)} /></div><div className="table-wrap"><table><thead><tr><th>User</th><th>LDAP Username</th><th>TMS Role</th><th>Authorised Scope</th><th>Status</th></tr></thead><tbody>{filtered.map(u=><tr key={u.id} className={selectedId===u.id?'selected-row':''} onClick={()=>setSelectedId(u.id)}><td><strong>{u.name}</strong><small className="table-subtext">{u.id}</small></td><td>{u.username}</td><td>{u.role}</td><td>{u.scope}</td><td><Badge tone={toneForStatus(u.status)}>{u.status}</Badge></td></tr>)}</tbody></table></div></Card>
      {selected && <Card className="detail-panel"><SectionHeader title="Access details" description={`${selected.name} · ${selected.id}`} action={<Badge tone={toneForStatus(selected.status)}>{selected.status}</Badge>} />
        <Field label="LDAP Username"><TextInput value={selected.username} disabled /></Field>
        <Field label="Identity Source"><TextInput value={selected.source} disabled /></Field>
        <Field label="TMS Role"><SelectInput value={selected.role} onChange={e=>updateSelected({role:e.target.value},'Changed TMS role',`${selected.name}: role changed from ${selected.role} to ${e.target.value}.`)}>{roleOptions.map(r=><option key={r}>{r}</option>)}</SelectInput></Field>
        <Field label="Authorised Scope"><TextInput value={scopeDraft} onChange={e=>setScopeDraft(e.target.value)} /></Field>
        <div className="review-strip"><span><strong>Last access review</strong><small className="table-subtext">{selected.lastReview}</small></span><SecondaryButton onClick={review}>Record Review</SecondaryButton></div>
        <div className="footer-actions left"><PrimaryButton onClick={()=>updateSelected({scope:scopeDraft},'Changed authorised scope',`${selected.name} scope changed from ${selected.scope} to ${scopeDraft}.`)}>Save Scope</PrimaryButton><SecondaryButton onClick={toggleStatus}>{selected.status==='Active'?'Suspend Access':'Reactivate Access'}</SecondaryButton><DangerButton onClick={remove}>Remove TMS Access</DangerButton></div>
      </Card>}
    </div>
  </div>
}
