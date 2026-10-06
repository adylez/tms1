import React, { useMemo, useState } from 'react'
import { Badge, Card, FlowTracker, PrimaryButton, SecondaryButton, SectionHeader, StatCard, toneForStatus } from '../components/UI'
import { allowanceRows as initialRows, allowanceSources } from '../mockData'
import { allowanceFlow, currentAllowanceFlow } from '../flows'
import { useApp } from '../context/AppContext'

const PAYROLL_FIELDS = [
  { key:'division', label:'Division', source:'TMS · Trainee Master' },
  { key:'contact', label:'Contact No.', source:'TMS · Trainee Master' },
  { key:'nric', label:'NRIC / Pass', source:'TMS · Trainee Master' },
  { key:'allowance', label:'Current Month Allowance', source:'TMS · Effective-dated allowance rules' },
  { key:'npl', label:'No-Pay Leave Deduction', source:'BSMS · Unpaid leave records' },
  { key:'gross', label:'Gross', source:'TMS calculation', calc:true },
  { key:'epf', label:'EPF (Employee)', source:'EPF · Contribution table' },
  { key:'socso', label:'SOCSO (Employee)', source:'SOCSO · Contribution table' },
  { key:'eis', label:'EIS (Employee)', source:'EIS · Contribution table' },
  { key:'pcb', label:'Tax (Employee)', source:'LHDN · PCB schedule' },
  { key:'employer', label:'EPF, SOCSO & EIS (Employer)', source:'EPF / SOCSO · Employer contribution tables' },
  { key:'miscClaim', label:'Misc. Claim', source:'TMS Claims · approved non-travel items' },
  { key:'travel', label:'Travel Expenses', source:'TMS Claims · approved travel items' },
  { key:'net', label:'Net Payment', source:'TMS calculation', calc:true },
]

const RETRIEVABLE_FIELDS = PAYROLL_FIELDS.filter(field => !field.calc)
const sourceOf = key => PAYROLL_FIELDS.find(field => field.key === key)?.source
const outstandingFields = row => RETRIEVABLE_FIELDS.filter(field => !row.retrieved.includes(field.key))
const grossOf = values => (values.allowance || 0) - (values.npl || 0)
const netOf = values => grossOf(values) - (values.epf || 0) - (values.socso || 0) - (values.eis || 0) - (values.pcb || 0) + (values.miscClaim || 0) + (values.travel || 0)
const money = value => `RM ${Number(value || 0).toFixed(2)}`

const downloadCsv = (filename, rows) => {
  const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type:'text/csv;charset=utf-8' }))
  const a = document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url)
}

const workingListRow = row => [
  row.values.division ?? '', row.id, row.trainee, row.values.contact ?? '', row.values.nric ?? '',
  row.values.allowance ?? '', row.values.npl ?? '', grossOf(row.values), row.values.epf ?? '', row.values.socso ?? '',
  row.values.eis ?? '', row.values.pcb ?? '', row.values.employer ?? '', row.values.miscClaim ?? '', row.values.travel ?? '',
  outstandingFields(row).length ? 'Awaiting retrieval' : netOf(row.values).toFixed(2),
  row.attendance, row.included ? 'Included' : 'Excluded',
]

const workingListHeader = ['Division','Trainee ID','Name','Contact No.','NRIC / Pass','Current Month Allowance','No-Pay Leave Deduction','Gross','EPF (Employee)','SOCSO (Employee)','EIS (Employee)','Tax (Employee)','EPF, SOCSO & EIS (Employer)','Misc. Claim','Travel Expenses','Net Payment','Retrieval Status','Attendance','Batch']

const paymentRow = row => [
  row.values.division, row.id, row.trainee, row.values.contact, row.values.nric,
  row.values.allowance.toFixed(2), row.values.npl.toFixed(2), grossOf(row.values).toFixed(2),
  row.values.epf.toFixed(2), row.values.socso.toFixed(2), row.values.eis.toFixed(2), row.values.pcb.toFixed(2),
  row.values.employer.toFixed(2), row.values.miscClaim.toFixed(2), row.values.travel.toFixed(2), netOf(row.values).toFixed(2),
]

const paymentHeader = workingListHeader.slice(0, 16)

export default function Allowance() {
  const { addAudit, notify, pushNotification } = useApp()
  const [rows, setRows] = useState(initialRows)
  const [current, setCurrent] = useState(2)
  const [batchStatus, setBatchStatus] = useState('HR Preparation')
  const [message, setMessage] = useState('TMS has generated the monthly financial and attendance data and notified HR Admin.')
  const [exportDownloaded, setExportDownloaded] = useState(false)
  const [directorRemark, setDirectorRemark] = useState('')

  const eligibleRows = useMemo(()=>rows.filter(r=>r.attendance==='Verified' && r.included),[rows])
  const excludedRows = useMemo(()=>rows.filter(r=>r.attendance!=='Verified' || !r.included),[rows])
  const pendingRows = useMemo(()=>rows.filter(r=>outstandingFields(r).length>0),[rows])
  const total = useMemo(()=>eligibleRows.filter(r=>!outstandingFields(r).length).reduce((s,r)=>s+netOf(r.values),0),[eligibleRows])

  const audit = (action, details, options) => addAudit('Allowance',action,'ALW-2026-10',details,options)

  const withRetrieval = (row, keys) => {
    const source = allowanceSources.find(entry=>entry.id===row.id)
    if (!source) return row
    const values = { ...row.values }
    keys.forEach(key => { values[key] = source[key] ?? 0 })
    return { ...row, values, retrieved:[...row.retrieved, ...keys] }
  }

  const retrieve = (id, keys) => {
    const row = rows.find(r=>r.id===id)
    if (!row) return
    const target = (keys ?? outstandingFields(row).map(field=>field.key)).filter(key=>!row.retrieved.includes(key))
    if (!target.length) { notify('All retrievable payroll fields for this trainee are already retrieved'); return }
    const source = allowanceSources.find(entry=>entry.id===id)
    setRows(currentRows=>currentRows.map(r=>r.id===id?withRetrieval(r,target):r))
    const withAmount = target.filter(key=>Number(source?.[key])>0)
    const withoutAmount = target.filter(key=>!Number(source?.[key]))
    const sources = [...new Set(target.map(sourceOf))].join(', ')
    audit('Retrieved payroll inputs',`Retrieved ${target.length} field(s) for ${row.trainee} from ${sources}. ${withAmount.length ? `Amounts: ${withAmount.map(key=>`${sourceOf(key)} ${money(source[key])}`).join('; ')}.` : 'No amount returned.'} ${withoutAmount.length ? `Nil recorded for ${withoutAmount.map(sourceOf).join(', ')} as no source record exists.` : ''}`)
    notify(`Retrieved ${target.length} payroll field(s) for ${row.trainee}`)
  }

  const retrieveAll = () => {
    if (!pendingRows.length) { notify('No outstanding payroll fields to retrieve'); return }
    setRows(currentRows=>currentRows.map(r=>outstandingFields(r).length?withRetrieval(r,outstandingFields(r).map(field=>field.key)):r))
    audit('Retrieved all outstanding payroll inputs',`Retrieved outstanding fields for ${pendingRows.length} trainee(s) from the LHDN PCB schedule and TMS Claims approved items.`)
    notify(`Retrieved outstanding payroll fields for ${pendingRows.length} trainee(s)`)
  }

  const blockWhilePending = () => {
    if (!pendingRows.length) return false
    notify(`Retrieve outstanding payroll values for ${pendingRows.length} trainee(s) first`)
    return true
  }

  const updateNoPayLeave = (id, value) => setRows(currentRows=>currentRows.map(r=>{
    if (r.id!==id || !r.retrieved.includes('npl')) return r
    return { ...r, values:{ ...r.values, npl:Number(value) } }
  }))

  const finalise = () => {
    if (blockWhilePending()) return
    setCurrent(4); setBatchStatus('Finalised · HR Review'); setMessage(`${eligibleRows.length} verified trainees included; ${excludedRows.length} trainees excluded until attendance is verified.`)
    audit('Finalised monthly financial and attendance',`HR finalised the October list. ${eligibleRows.length} eligible; ${excludedRows.length} excluded due to attendance eligibility.`)
    notify('Monthly allowance list finalised')
  }
  const reviewFullList = () => { setCurrent(5); setMessage('HR review of the full finalised monthly allowance list is complete.'); audit('Reviewed full monthly allowance list','HR completed the full-list review before payment export.'); notify('Full allowance list reviewed') }
  const requestExport = () => { setCurrent(6); setBatchStatus('Payment Export Ready'); setMessage('TMS generated the payment batch and made the payment export file available.'); audit('Requested payment batch export','TMS generated the payment batch and export details.'); notify('Payment export generated') }
  const downloadExport = () => {
    if (blockWhilePending()) return
    downloadCsv('TMS-Allowance-Payment-Export-Oct-2026.csv',[paymentHeader, ...eligibleRows.map(paymentRow)])
    setExportDownloaded(true)
    audit('Downloaded payment export file','HR downloaded the TMS-generated payment export file for the eligible trainees.'); notify('Payment export downloaded')
  }
  const sendDirector = () => {
    if (!exportDownloaded) { notify('Download the payment export before sending to the Director'); return }
    setCurrent(8); setBatchStatus('Awaiting CTD Director'); setMessage('System/email notification sent to the CTD Director for review of the finalised list.')
    audit('Sent finalised allowance list to CTD Director','HR sent the finalised list and payment export for Director review.'); pushNotification('Allowance batch awaiting CTD Director decision','/allowance'); notify('Sent to CTD Director')
  }
  const directorDecision = (approved) => {
    if (approved) {
      setCurrent(9); setBatchStatus('Director Approved'); setDirectorRemark('Approved by CTD Director'); setMessage('Director approval received. HR must confirm approval and release the batch to Finance.')
      audit('Recorded CTD Director approval','Prototype external event: CTD Director approved the finalised allowance list.',{actor:'Farah Yusuf',role:'CTD Director'}); notify('Director approval recorded')
    } else {
      setCurrent(2); setBatchStatus('Director Rejected · Amendment Required'); setDirectorRemark('Please review one or more allowance entries.'); setMessage('Director rejection received with remark. The batch has returned to HR preparation for amendment and re-finalisation.')
      audit('Recorded CTD Director rejection','Prototype external event: Director rejected the list and returned it to HR with a remark.',{actor:'Farah Yusuf',role:'CTD Director'}); notify('Director rejection recorded')
    }
  }
  const releaseFinance = () => { setCurrent(10); setBatchStatus('Awaiting Finance'); setMessage('HR confirmed Director approval and released the approved payment information to Finance.'); audit('Confirmed Director approval and released to Finance','Approved allowance batch released to Finance for payment processing.'); pushNotification('Allowance batch released to Finance','/allowance'); notify('Released to Finance') }
  const financePaid = () => { setCurrent(11); setBatchStatus('Paid'); setMessage('Finance payment update received. TMS marked the allowance Paid and published applicable payslips.'); audit('Recorded Finance payment update','Prototype external event: Finance processed payment and updated TMS.',{actor:'Nadia Rahman',role:'Finance'}); pushNotification('October allowance marked Paid; payslips published','/allowance'); notify('Payment completed and payslips published') }

  const pendingCell = (row, key) => <span className="muted">Not retrieved<small className="table-subtext"><button type="button" className="inline-link" onClick={()=>retrieve(row.id,[key])}>Retrieve</button> · {sourceOf(key)}</small></span>
  const textCell = (row, key) => row.retrieved.includes(key) ? <span title={sourceOf(key)}>{row.values[key]}</span> : pendingCell(row, key)
  const moneyCell = (row, key) => row.retrieved.includes(key) ? <span title={sourceOf(key)}>{money(row.values[key])}</span> : pendingCell(row, key)

  return <div>
    <div className="page-heading"><div><div className="eyebrow">Updated BPMN · Allowance Management</div><h1>October 2026 allowance batch</h1><p className="muted">TMS retrieves the applicable payroll inputs for each trainee; HR retrieves the remaining inputs, finalises the monthly list, reviews it, requests/downloads the payment export, sends it to the CTD Director and releases the approved batch to Finance.</p></div><Badge tone={toneForStatus(batchStatus)}>{batchStatus}</Badge></div>
    <div className="stats-grid four"><StatCard label="Eligible in Batch" value={eligibleRows.length} /><StatCard label="Excluded Until Verified" value={excludedRows.length} helper="Does not block the eligible payment batch" /><StatCard label="Eligible Net Total" value={`RM ${total.toLocaleString(undefined,{minimumFractionDigits:2})}`} helper={pendingRows.length ? `Excludes ${pendingRows.length} trainee(s) awaiting retrieval` : 'All applicable inputs retrieved'} /><StatCard label="Workflow Step" value={`${Math.min(current+1,allowanceFlow.length)} / ${allowanceFlow.length}`} accent /></div>

    <Card><SectionHeader title="Monthly allowance flow" description="Director and Finance buttons below are prototype external events so HR is not shown performing those roles." /><FlowTracker steps={allowanceFlow} current={current} /><div className="info-strip mt-card">{message}{directorRemark && <><br/><strong>Director remark:</strong> {directorRemark}</>}</div>
      <div className="footer-actions left">
        {current===2 && <PrimaryButton onClick={finalise} disabled={pendingRows.length>0}>Finalise Monthly Financial & Attendance</PrimaryButton>}
        {current===4 && <PrimaryButton onClick={reviewFullList}>Confirm Full-List Review</PrimaryButton>}
        {current===5 && <PrimaryButton onClick={requestExport}>Request Payment Batch Export</PrimaryButton>}
        {current===6 && <><SecondaryButton onClick={downloadExport}>Download Payment Export</SecondaryButton><PrimaryButton onClick={sendDirector}>Send to CTD Director</PrimaryButton></>}
        {current===8 && <><SecondaryButton onClick={()=>directorDecision(false)}>Prototype: Director Rejects</SecondaryButton><SecondaryButton onClick={()=>directorDecision(true)}>Prototype: Director Approves</SecondaryButton></>}
        {current===9 && <PrimaryButton onClick={releaseFinance}>Confirm Approval & Release to Finance</PrimaryButton>}
        {current===10 && <SecondaryButton onClick={financePaid}>Prototype: Finance Paid</SecondaryButton>}
      </div>
    </Card>

    <Card className="mt-card"><SectionHeader title="Monthly allowance preparation" description="Every applicable field is retrieved from its source system: TMS trainee master and effective-dated allowance rules, BSMS unpaid leave, EPF/SOCSO/EIS contribution tables, the LHDN PCB schedule and approved TMS claim items. HR may amend the no-pay leave deduction before finalisation; Gross and Net Payment are TMS calculations." action={<div className="row-actions"><SecondaryButton onClick={retrieveAll} disabled={!pendingRows.length}>Retrieve Outstanding ({pendingRows.length})</SecondaryButton><SecondaryButton onClick={()=>{downloadCsv('TMS-Allowance-Working-List-Oct-2026.csv',[workingListHeader, ...rows.map(workingListRow)]); audit('Generated working allowance report','HR exported the current working allowance list.'); notify('Working list exported')}}>Export Working List</SecondaryButton></div>} />
      <div className="table-wrap"><table><thead><tr><th>Division</th><th>Trainee ID</th><th>Name</th><th>Contact No.</th><th>NRIC / Pass</th><th>Current Month Allowance</th><th>No-Pay Leave Deduction</th><th>Gross</th><th>EPF (Employee)</th><th>SOCSO (Employee)</th><th>EIS (Employee)</th><th>Tax (Employee)</th><th>EPF, SOCSO &amp; EIS (Employer)</th><th>Misc. Claim</th><th>Travel Expenses</th><th>Net Payment</th><th>Batch</th><th>Retrieval</th></tr></thead><tbody>{rows.map(r=>{
        const pending = outstandingFields(r)
        return <tr key={r.id}>
          <td>{textCell(r,'division')}</td>
          <td><strong>{r.id}</strong><small className="table-subtext">{r.category}</small></td>
          <td>{r.trainee}</td>
          <td>{textCell(r,'contact')}</td>
          <td>{textCell(r,'nric')}</td>
          <td>{moneyCell(r,'allowance')}</td>
          <td>{!r.retrieved.includes('npl') ? pendingCell(r,'npl') : current===2
            ? <input className="table-input" type="number" step="1" value={r.values.npl} title={sourceOf('npl')} onChange={e=>updateNoPayLeave(r.id,e.target.value)} />
            : <span title={sourceOf('npl')}>{money(r.values.npl)}</span>}</td>
          <td>{r.retrieved.includes('allowance')&&r.retrieved.includes('npl') ? money(grossOf(r.values)) : <span className="muted">Pending retrieval</span>}</td>
          <td>{moneyCell(r,'epf')}</td>
          <td>{moneyCell(r,'socso')}</td>
          <td>{moneyCell(r,'eis')}</td>
          <td>{moneyCell(r,'pcb')}</td>
          <td>{moneyCell(r,'employer')}</td>
          <td>{moneyCell(r,'miscClaim')}</td>
          <td>{moneyCell(r,'travel')}</td>
          <td>{pending.length ? <span className="muted">Awaiting retrieval</span> : <strong>{money(netOf(r.values))}</strong>}</td>
          <td><Badge tone={toneForStatus(r.attendance)}>{r.attendance}</Badge><small className="table-subtext"><Badge tone={r.included?'success':'warning'}>{r.included?'Included':'Excluded'}</Badge></small></td>
          <td>{pending.length
            ? <><button type="button" className="inline-link" onClick={()=>retrieve(r.id)}>Retrieve {pending.length} field(s)</button><small className="table-subtext">{pending.map(field=>field.source).join(' · ')}</small></>
            : <Badge tone="success">Retrieved</Badge>}</td>
        </tr>
      })}</tbody></table></div>
    </Card>

    <Card className="mt-card"><SectionHeader title="Current allowance estimation" description="Separate trainee-facing BPMN: HR has no approve/reject action." /><div className="info-strip">This is a read-only HR reference. The flow retrieves current attendance and effective-dated rules, calculates gross/proration, statutory contributions and deductions, then shows the estimated net allowance and daily breakdown to the trainee.</div><div className="mt-card"><FlowTracker steps={currentAllowanceFlow} current={6} /></div></Card>
  </div>
}