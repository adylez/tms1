import React, { useEffect, useMemo, useState } from 'react'
import { Badge, Card, DocumentPreview, Field, FlowTracker, PrimaryButton, SecondaryButton, SectionHeader, SelectInput, StatCard, TextInput, toneForStatus } from '../components/UI'
import { candidateProfiles, onboardingPackTemplate, onboardingRows } from '../mockData'
import { onboardingFlow } from '../flows'
import { useApp } from '../context/AppContext'

const SECTIONS = [
  { id:'general', label:'General Information' },
  { id:'family', label:'Immediate Family' },
  { id:'documents', label:'My Documents' },
  { id:'education', label:'Education' },
  { id:'experience', label:'Work Experience' },
  { id:'certifications', label:'Professional Certification' },
  { id:'skills', label:'Technical Skills' },
  { id:'languages', label:'Languages' },
  { id:'references', label:'References' },
  { id:'preferences', label:'Preferences' },
  { id:'personality', label:'Personality Test' },
]

const toneForLevel = level => level === 'Advanced' ? 'success' : level === 'Intermediate' ? 'info' : level === 'Basic' ? 'warning' : 'neutral'

function SectionTable({ columns, rows, empty = 'No record captured for this section.' }) {
  if (!rows || !rows.length) return <div className="info-strip">{empty}</div>
  return <div className="table-wrap"><table><thead><tr>{columns.map(column => <th key={column}>{column}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>
}

export default function Onboarding() {
  const { addAudit, notify, pushNotification } = useApp()
  const [profiles, setProfiles] = useState(() => candidateProfiles.map(profile => ({
    ...profile,
    step: onboardingRows.find(row => row.id === profile.id)?.step || 1,
    onboardingPack: onboardingPackTemplate.map(document => ({ ...document })),
  })))
  const [selectedId, setSelectedId] = useState(profiles[0].id)
  const [showDocument, setShowDocument] = useState(false)
  const [selectedDocument, setSelectedDocument] = useState(null)

  const index = profiles.findIndex(profile => profile.id === selectedId)
  const profile = profiles[index] || profiles[0]
  const [step, setStep] = useState(profile.step)

  useEffect(() => { setStep(profile.step); setShowDocument(false); setSelectedDocument(null) }, [selectedId])

  const updateProfile = (changes) => setProfiles(current => current.map(entry => entry.id === selectedId ? { ...entry, ...changes } : entry))
  const updateGeneral = changes => setProfiles(current => current.map(entry => entry.id === selectedId ? { ...entry, general:{ ...entry.general, ...changes } } : entry))
  const updateList = (section, rowIndex, key, value) => setProfiles(current => current.map(entry => entry.id === selectedId ? { ...entry, [section]: entry[section].map((row, i) => i === rowIndex ? { ...row, [key]: value } : row) } : entry))
  const addListRow = (section, row) => setProfiles(current => current.map(entry => entry.id === selectedId ? { ...entry, [section]: [...entry[section], row] } : entry))
  const removeListRow = (section, rowIndex) => setProfiles(current => current.map(entry => entry.id === selectedId ? { ...entry, [section]: entry[section].filter((_, i) => i !== rowIndex) } : entry))

  const move = (offset) => {
    const next = profiles[index + offset]
    if (next) setSelectedId(next.id)
  }

  const action = (label, nextStep, changes = {}, options = {}) => {
    const general = { ...profile.general, ...changes }
    updateProfile({ general, step: nextStep })
    setStep(nextStep)
    addAudit('Onboarding', label, selectedId, `${label} for ${profile.general.name}.`, options)
    pushNotification(`${profile.general.name}: ${label}`, '/onboarding')
    notify(label)
  }

  const offerTitle = `${profile.general.category === 'PROTÉGÉ' ? 'PROTÉGÉ' : 'Industrial Training'} Offer Letter`
  const offerSigned = profile.general.offer === 'Issued'
  const view = step >= 8 ? 'documents' : step >= 4 ? 'offer' : 'profile'
  const packPrepared = profile.onboardingPack.filter(document => document.status === 'Prepared' || document.status === 'Sent').length
  const packSent = profile.onboardingPack.every(document => document.status === 'Sent')

  const documentActions = useMemo(() => profile.documents.map(document => (
    <button type="button" className="inline-link" key={document.name} onClick={()=>{ setSelectedDocument(document); setShowDocument(true) }}>View</button>
  )), [profile.documents])

  const family = profile.family
  const preferences = profile.preferences
  const personality = profile.personality

  const preparePackDocument = (documentIndex) => {
    const document = profile.onboardingPack[documentIndex]
    updateProfile({ onboardingPack: profile.onboardingPack.map((entry, i) => i === documentIndex ? { ...entry, status:'Prepared' } : entry) })
    addAudit('Onboarding','Prepared onboarding document',selectedId,`${document.name} prepared for ${profile.general.name}. Preview available before sending.`)
    notify(`${document.name} prepared`)
  }

  const sendPack = () => {
    const names = profile.onboardingPack.map(document => document.name)
    updateProfile({ onboardingPack: profile.onboardingPack.map(entry => ({ ...entry, status:'Sent' })) })
    action(`Sent ${names.length} onboarding documents`, 9, { docs:'Issued', status:'Orientation Pending' })
    addAudit('Onboarding','Onboarding documents issued',selectedId,`Issued to ${profile.general.name}: ${names.join(', ')}.`)
  }

  return <div>
    <div className="page-heading"><div><div className="eyebrow">Updated BPMN · Onboarding</div><h1>Candidate onboarding profile</h1><p className="muted">One candidate record at a time, referenced by application code. Candidate details are shown up to placement; from the offer letter stage the workspace moves to the offer letter and then to the onboarding document pack.</p></div><Badge tone={toneForStatus(profile.general.status)}>{profile.general.status}</Badge></div>
    <div className="stats-grid four"><StatCard label="In HR Review" value={profiles.filter(r=>r.general.status==='HR Review').length} /><StatCard label="Offer Preparation" value={profiles.filter(r=>r.general.status==='Offer Preparation').length} /><StatCard label="Documents Pending" value={profiles.filter(r=>r.general.status==='Documents Pending').length} /><StatCard label="Amendment Requested" value={profiles.filter(r=>r.general.status==='Offer Amendment').length} accent /></div>

    <Card>
      <div className="profile-summary">
        <span className="profile-avatar">{profile.general.name.split(' ').map(part => part[0]).join('').slice(0,2)}</span>
        <div>
          <h3>{profile.general.name}</h3>
          <div className="muted small">{profile.reference} · {profile.general.position} · {profile.general.category}</div>
        </div>
        <div className="row-actions profile-nav">
          <button type="button" className="icon-btn" onClick={()=>move(-1)} disabled={index===0} aria-label="Previous candidate">←</button>
          <select className="compact-select" value={selectedId} onChange={e=>setSelectedId(e.target.value)} aria-label="Select candidate record">
            {profiles.map((entry,i)=><option key={entry.id} value={entry.id}>{i+1}. {entry.general.name} · {entry.reference}</option>)}
          </select>
          <button type="button" className="icon-btn" onClick={()=>move(1)} disabled={index===profiles.length-1} aria-label="Next candidate">→</button>
          <span className="scope-pill">Candidate {index+1} of {profiles.length}</span>
        </div>
      </div>
      <div className="mt-card"><FlowTracker steps={onboardingFlow} current={step} /></div>
      <div className="info-strip mt-card">{view === 'offer' ? 'HR reviews the offer letter and its terms before sending it to the CTD Director for signature. Once the Director signs, TMS sends the signed letter to the trainee automatically.'
        : view === 'documents' ? 'Three onboarding documents are prepared for this candidate. Each document can be previewed before it is issued.'
        : 'The CTD Director signing step and trainee response are external to HR. HR records the outcome, then continues the applicable onboarding work.'}</div>
      <div className="footer-actions left">
        {step <= 1 && <PrimaryButton onClick={()=>action('Reviewed trainee information',2,{status:'HR Review'})}>Save reviewed information</PrimaryButton>}
        {step === 2 && <PrimaryButton onClick={()=>action('Assigned department and Section Head',3,{status:'Awaiting Placement Decision'})}>Assign placement</PrimaryButton>}
        {step === 3 && <SecondaryButton onClick={()=>action('Placement accepted by Section Head',4,{status:'Offer Preparation'},{actor:'Kelvin Tan',role:'Section Head'})}>Prototype: Section Head Accepts</SecondaryButton>}
        {step === 4 && <PrimaryButton onClick={()=>action('Reviewed and finalised offer letter',5,{offer:'Draft'})}>Review &amp; Finalise Offer Letter</PrimaryButton>}
        {step === 5 && <PrimaryButton onClick={()=>action('Sent offer letter to CTD Director',6,{offer:'Awaiting signature',status:'Awaiting Director Signature'})}>Send Offer Letter to CTD Director</PrimaryButton>}
        {step === 6 && <SecondaryButton onClick={()=>{ action('Recorded CTD Director signature on offer letter',7,{offer:'Issued',status:'Awaiting Trainee Response'},{actor:'Farah Yusuf',role:'CTD Director'}); addAudit('Onboarding','Sent signed offer letter to trainee',selectedId,`TMS automatically sent the signed ${offerTitle} to ${profile.general.name}. No manual send step is required.`); pushNotification(`${profile.general.name}: signed offer letter delivered`,'/onboarding'); notify('Signed offer letter sent to trainee automatically') }}>Prototype: CTD Director Signs</SecondaryButton>}
        {step === 7 && <PrimaryButton onClick={()=>action('Recorded trainee offer response',8,{status:profile.general.response==='Accepted'?'Documents Pending':'Offer Amendment'})}>Record response</PrimaryButton>}
        {step === 9 && <PrimaryButton onClick={()=>action('Completed orientation and profile update',10,{docs:'Complete',status:'Completed'})}>Complete onboarding</PrimaryButton>}
      </div>
    </Card>

    {view === 'offer' && <Card className="mt-card">
      <SectionHeader title="Offer letter review" description={`${offerTitle} · ${profile.reference}. HR may amend the offer terms before the letter is sent to the CTD Director.`} action={<Badge tone={toneForStatus(profile.general.offer)}>{profile.general.offer}</Badge>} />
      <dl className="detail-list">
        <div><dt>Position</dt><dd>{profile.general.position}</dd></div>
        <div><dt>Category</dt><dd>{profile.general.category}</dd></div>
        <div><dt>Division / Section</dt><dd>{profile.general.division} · {profile.general.section}</dd></div>
        <div><dt>Section Head</dt><dd>{profile.general.sectionHead}</dd></div>
        <div><dt>Training period</dt><dd>{profile.general.startDate} · {profile.general.duration}</dd></div>
        <div><dt>Allowance</dt><dd>{profile.general.allowance}</dd></div>
        <div><dt>Bank details</dt><dd>{profile.general.bank} · {profile.general.account} · {profile.general.accountName}</dd></div>
        <div><dt>Medical fitness</dt><dd>{profile.general.medical}</dd></div>
        <div><dt>Trainee response</dt><dd>{profile.general.response}</dd></div>
      </dl>
      <div className="form-grid two mt-card">
        <Field label="Division"><SelectInput value={profile.general.division} onChange={e=>updateGeneral({division:e.target.value})}><option>Technology Services</option><option>Business Solutions</option><option>Corporate Services</option><option>Corporate Transformation & Talent Development</option></SelectInput></Field>
        <Field label="Section"><TextInput value={profile.general.section} onChange={e=>updateGeneral({section:e.target.value})} /></Field>
        <Field label="Section Head"><TextInput value={profile.general.sectionHead} onChange={e=>updateGeneral({sectionHead:e.target.value})} /></Field>
        <Field label="Allowance"><TextInput value={profile.general.allowance} onChange={e=>updateGeneral({allowance:e.target.value})} /></Field>
        <Field label="Start date"><TextInput value={profile.general.startDate} onChange={e=>updateGeneral({startDate:e.target.value})} /></Field>
        <Field label="Duration"><TextInput value={profile.general.duration} onChange={e=>updateGeneral({duration:e.target.value})} /></Field>
      </div>
      <div className="info-strip mt-card">Offer letter preview below. Review it before sending to the CTD Director; the signed copy returned by DSign is delivered to the trainee automatically by TMS.</div>
      <div className="inline-document-region mt-card"><DocumentPreview title={offerTitle} owner={profile.general.name} process="Onboarding" version={offerSigned ? 'Signed v1 · DSign' : 'Draft v1'} status={profile.general.offer} reference={profile.reference} /></div>
    </Card>}

    {view === 'documents' && <Card className="mt-card">
      <SectionHeader title="Onboarding document pack" description={`${profile.onboardingPack.length} documents prepared for ${profile.general.name}. Preview each document before it is issued.`} action={<PrimaryButton onClick={sendPack} disabled={packPrepared < profile.onboardingPack.length || packSent}>{packSent ? 'Documents Issued' : `Send ${profile.onboardingPack.length} Onboarding Documents`}</PrimaryButton>} />
      <SectionTable columns={['Document','Purpose','Status','Action']} rows={profile.onboardingPack.map((document,i)=>[
        <strong key="name">{document.name}</strong>,
        document.description,
        <Badge key="status" tone={document.status === 'Sent' ? 'success' : document.status === 'Prepared' ? 'info' : 'warning'}>{document.status}</Badge>,
        <span className="row-actions" key="action">
          <button type="button" className="inline-link" onClick={()=>{ setSelectedDocument({ name:document.name, status:document.status, updated:document.status, note:document.description }); setShowDocument(true) }}>View</button>
          {document.status === 'Not prepared' && <button type="button" className="inline-link" onClick={()=>preparePackDocument(i)}>Prepare</button>}
        </span>,
      ])} empty="No onboarding documents configured." />
      <div className="info-strip mt-card">{packPrepared} of {profile.onboardingPack.length} documents prepared. All documents must be prepared before they can be issued; each document can be previewed for review.</div>
      {showDocument && selectedDocument && <div className="inline-document-region"><DocumentPreview compact title={selectedDocument.name} owner={profile.general.name} process="Onboarding" version={selectedDocument.updated === 'Not prepared' ? 'Not prepared' : `Updated ${selectedDocument.updated}`} status={selectedDocument.status} reference={profile.reference} onClose={()=>setShowDocument(false)} /></div>}
    </Card>}

    {view === 'profile' && <>
      <Card className="mt-card">
        <SectionHeader title="Application sections" description="Every section captured for this candidate under the reference code." />
        <div className="row-actions">{SECTIONS.map(section => <button type="button" key={section.id} className="scope-pill" onClick={()=>document.getElementById(`${selectedId}-${section.id}`)?.scrollIntoView({ behavior:'smooth', block:'start' })}>{section.label}</button>)}</div>
      </Card>

      <Card className="mt-card" id={`${selectedId}-general`}>
        <SectionHeader title="General Information" description={`${profile.reference} · identity, contact, placement and offer information captured in the application.`} />
        <dl className="detail-list">
          <div><dt>Application reference</dt><dd>{profile.reference}</dd></div>
          <div><dt>NRIC / Pass</dt><dd>{profile.general.nric}{profile.general.passport ? ` · ${profile.general.passport}` : ''}</dd></div>
          <div><dt>Nationality</dt><dd>{profile.general.nationality}</dd></div>
          <div><dt>Date of birth / gender</dt><dd>{profile.general.dob} · {profile.general.gender}</dd></div>
          <div><dt>Marital status</dt><dd>{profile.general.maritalStatus}</dd></div>
          <div><dt>Email / phone</dt><dd>{profile.general.email} · {profile.general.phone}</dd></div>
          <div><dt>Address</dt><dd>{profile.general.address}</dd></div>
          <div><dt>Emergency contact</dt><dd>{profile.general.emergencyName} ({profile.general.emergencyRelation}) · {profile.general.emergencyPhone}</dd></div>
          <div><dt>Training period</dt><dd>{profile.general.startDate} · {profile.general.duration}</dd></div>
          <div><dt>Allowance</dt><dd>{profile.general.allowance}</dd></div>
          <div><dt>Bank account</dt><dd>{profile.general.bank} · {profile.general.account}</dd></div>
          <div><dt>Medical fitness</dt><dd>{profile.general.medical}</dd></div>
        </dl>
        <div className="form-grid two mt-card">
          <Field label="Division"><SelectInput value={profile.general.division} onChange={e=>updateGeneral({division:e.target.value})}><option>Technology Services</option><option>Business Solutions</option><option>Corporate Services</option><option>Corporate Transformation & Talent Development</option></SelectInput></Field>
          <Field label="Section"><TextInput value={profile.general.section} onChange={e=>updateGeneral({section:e.target.value})} /></Field>
          <Field label="Section Head"><TextInput value={profile.general.sectionHead} onChange={e=>updateGeneral({sectionHead:e.target.value})} /></Field>
          <Field label="Offer Status"><SelectInput value={profile.general.offer} onChange={e=>updateGeneral({offer:e.target.value})}><option>Draft</option><option>Awaiting signature</option><option>Issued</option></SelectInput></Field>
          <Field label="Offer Response"><SelectInput value={profile.general.response} onChange={e=>updateGeneral({response:e.target.value})}><option>Not issued</option><option>Pending</option><option>Accepted</option><option>Rejected</option><option>Amendment requested</option></SelectInput></Field>
          <Field label="Onboarding Documents" hint={`${profile.documents.filter(d=>d.status==='Verified').length} of ${profile.documents.length} verified`}><TextInput value={profile.general.docs} onChange={e=>updateGeneral({docs:e.target.value})} /></Field>
        </div>
      </Card>

      <Card className="mt-card" id={`${selectedId}-family`}>
        <SectionHeader title="Immediate Family" description="HR-maintained record. Dependents affect medical and insurance cover for the training period." action={<SecondaryButton onClick={()=>{ addListRow('family',{ name:'New family member', relationship:'Parent', occupation:'—', phone:'—', dependent:'No' }); addAudit('Onboarding','Added immediate family record',selectedId,`New immediate family row added for ${profile.general.name}.`); notify('Immediate family row added') }}>Add Family Member</SecondaryButton>} />
        <SectionTable columns={['Name','Relationship','Occupation','Contact','Dependent','Action']} rows={family.map((row,i)=>[
          <input className="input" key="name" value={row.name} onChange={e=>updateList('family',i,'name',e.target.value)} />,
          <input className="input" key="rel" value={row.relationship} onChange={e=>updateList('family',i,'relationship',e.target.value)} />,
          <input className="input" key="occ" value={row.occupation} onChange={e=>updateList('family',i,'occupation',e.target.value)} />,
          <input className="input" key="phone" value={row.phone} onChange={e=>updateList('family',i,'phone',e.target.value)} />,
          <select className="input" key="dep" value={row.dependent} onChange={e=>updateList('family',i,'dependent',e.target.value)}><option>Yes</option><option>No</option></select>,
          <button type="button" className="inline-link" key="remove" onClick={()=>{ removeListRow('family',i); addAudit('Onboarding','Removed immediate family record',selectedId,`Removed ${row.name} from the immediate family record.`); notify('Immediate family row removed') }}>Remove</button>,
        ])} empty="No immediate family record captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-documents`}>
        <SectionHeader title="My Documents" description="Candidate-submitted documents. HR verifies each item before the offer is issued." />
        <SectionTable columns={['Document','Status','Last Updated','Note','']} rows={profile.documents.map((document,i)=>[
          <strong key="name">{document.name}</strong>,
          <select className="input" key="status" value={document.status} onChange={e=>{ updateList('documents',i,'status',e.target.value); addAudit('Onboarding','Updated document status',selectedId,`${document.name} set to ${e.target.value} for ${profile.general.name}.`); notify(`${document.name} marked ${e.target.value}`) }}><option>Missing</option><option>Uploaded</option><option>Verified</option><option>Rejected</option></select>,
          document.updated,
          document.note,
          documentActions[i],
        ])} empty="No documents submitted." />
        {showDocument && selectedDocument && <div className="inline-document-region"><DocumentPreview compact title={`${selectedDocument.name} · ${profile.reference}`} owner={profile.general.name} process="Onboarding" version={selectedDocument.updated === '—' ? 'Not available' : `Updated ${selectedDocument.updated}`} status={selectedDocument.status} reference={selectedDocument.name} onClose={()=>setShowDocument(false)} /></div>}
      </Card>

      <Card className="mt-card" id={`${selectedId}-education`}>
        <SectionHeader title="Education" description="Academic qualifications declared by the candidate and verified against submitted certificates." />
        <SectionTable columns={['Institution','Qualification','Field of Study','Period','Result']} rows={profile.education.map(row=>[row.institution,row.qualification,row.field,row.period,row.result])} empty="No education record captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-experience`}>
        <SectionHeader title="Work Experience" description="Prior employment, internship and project placements recorded by the candidate." />
        <SectionTable columns={['Organisation','Role','Period','Responsibilities']} rows={profile.experience.map(row=>[row.employer,row.role,row.period,row.duties])} empty="No work experience captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-certifications`}>
        <SectionHeader title="Professional Certification" description="Professional and technical certifications held by the candidate." />
        <SectionTable columns={['Certification','Issuer','Issued','Expiry','Credential ID']} rows={profile.certifications.map(row=>[row.name,row.issuer,row.issued,row.expiry,row.credential])} empty="No certification captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-skills`}>
        <SectionHeader title="Technical Skills" description="Self-declared skills with the supporting evidence provided." />
        <SectionTable columns={['Skill','Proficiency','Evidence']} rows={profile.skills.map(row=>[row.name,<Badge key="level" tone={toneForLevel(row.level)}>{row.level}</Badge>,row.evidence])} empty="No technical skills captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-languages`}>
        <SectionHeader title="Languages" description="Language proficiency and any supporting language certification." />
        <SectionTable columns={['Language','Proficiency','Certificate / Score']} rows={profile.languages.map(row=>[row.language,row.proficiency,row.certificate])} empty="No language record captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-references`}>
        <SectionHeader title="References" description="Referees provided by the candidate; contacted by HR only where required." />
        <SectionTable columns={['Referee','Relationship','Organisation','Position','Contact','Email']} rows={profile.references.map(row=>[row.name,row.relationship,row.organisation,row.position,row.phone,row.email])} empty="No reference captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-preferences`}>
        <SectionHeader title="Preferences" description="Candidate preferences applied during placement and allowance preparation." />
        <SectionTable columns={['Preference Item','Selected Preference','Note']} rows={preferences.map((row,i)=>[
          row.item,
          <input className="input" key="value" value={row.value} onChange={e=>updateList('preferences',i,'value',e.target.value)} />,
          <input className="input" key="note" value={row.note} onChange={e=>updateList('preferences',i,'note',e.target.value)} />,
        ])} empty="No preference captured." />
      </Card>

      <Card className="mt-card" id={`${selectedId}-personality`}>
        <SectionHeader title="Personality Test" description="Assessment result recorded for placement guidance. HR records the outcome; it is not a selection decision." />
        <dl className="detail-list">
          <div><dt>Instrument</dt><dd>{personality.instrument}</dd></div>
          <div><dt>Date taken</dt><dd>{personality.date}</dd></div>
          <div><dt>Status</dt><dd><Badge tone={toneForStatus(personality.status)}>{personality.status}</Badge></dd></div>
          <div><dt>Recorded outcome</dt><dd>{personality.result}</dd></div>
          <div><dt>Guidance note</dt><dd>{personality.note}</dd></div>
        </dl>
        <div className="mt-card"><div className="bar-list">{personality.scores.map(score=><div className="bar-row" key={score.trait}><div className="bar-label"><span>{score.trait}</span><strong>{score.score}</strong></div><div className="bar-track"><span style={{ width:`${score.score}%` }} /></div></div>)}</div></div>
        <div className="form-grid two mt-card">
          <Field label="HR recorded outcome" hint="Saved through the action below and audit logged"><TextInput value={personality.result} onChange={e=>updateProfile({ personality:{ ...personality, result:e.target.value } })} /></Field>
          <div className="footer-actions left"><PrimaryButton onClick={()=>{ addAudit('Onboarding','Recorded personality test outcome',selectedId,`Outcome recorded for ${profile.general.name}: ${personality.result}.`); pushNotification(`${profile.general.name}: personality test outcome recorded`,'/onboarding'); notify('Personality test outcome recorded') }}>Save Assessment Outcome</PrimaryButton></div>
        </div>
      </Card>
    </>}
  </div>
}