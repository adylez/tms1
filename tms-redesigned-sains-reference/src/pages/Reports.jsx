import React from 'react'
import { Card, SecondaryButton, SectionHeader, StatCard } from '../components/UI'
import { divisionDistribution, intakeTrend } from '../mockData'
import { useApp } from '../context/AppContext'

const reportRows = [
  ['Trainee Administration Report','Current trainee register, status, placement and approved training period'],
  ['Attendance Report','Monthly attendance completeness and Supervisor verification'],
  ['Leave Report','Leave applications, decisions and BSMS sync status'],
  ['Allowance Report','Monthly gross, statutory contributions, adjustments and net allowance'],
  ['Assessment Report','Performance and quiz assessment progress within authorised scope'],
  ['Trainee Completion Report','Offboarding, clearance and completion information'],
  ['User Access Report','TMS roles, authorised scope and access status'],
  ['Audit Activity Report','Security, workflow and access-management activity history'],
]

const downloadText = (filename, text, type='text/csv;charset=utf-8') => {
  const url=URL.createObjectURL(new Blob([text],{type})); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url)
}

export default function Reports() {
  const { addAudit, notify } = useApp()
  const exportReport = (name, format) => {
    if (format === 'PDF') {
      addAudit('Reports','Generated report',name,`${name} opened in the browser print flow for PDF output.`)
      notify(`${name} ready to print / save as PDF`)
      window.print()
      return
    }
    const safe=name.replaceAll(' ','-').toLowerCase()
    const content = `Report,Generated\n"${name}","02 Oct 2026"\n`
    downloadText(`tms-${safe}.csv`,content,'text/csv;charset=utf-8')
    addAudit('Reports','Generated report',name,`${name} exported as CSV.`)
    notify(`${name} exported`)
  }
  return <div>
    <div className="page-heading"><div><div className="eyebrow">Dashboard & Reporting</div><h1>Reports</h1><p className="muted">Filter and export trainee administration, attendance, leave, allowance, assessment, completion, user-access and audit information within authorised scope.</p></div></div>
    <div className="stats-grid three"><StatCard label="Headcount" value="42" /><StatCard label="Monthly Allowance Cost" value="RM 48,730" /><StatCard label="Current Reporting Period" value="Oct 2026" /></div>
    <div className="two-col">
      <Card><SectionHeader title="Distribution by division" /><div className="bar-list">{divisionDistribution.map(([label,value])=><div className="bar-row" key={label}><div className="bar-label"><span>{label}</span><strong>{value}</strong></div><div className="bar-track"><span style={{width:`${Math.round(value/13*100)}%`}} /></div></div>)}</div></Card>
      <Card><SectionHeader title="Intake trend" /><div className="mini-chart">{intakeTrend.map((value,i)=><div className="mini-chart-col" key={i}><span className="mini-chart-value">{value}</span><div className="mini-bar" style={{height:`${value*11}px`}} /><small>{['May','Jun','Jul','Aug','Sep','Oct'][i]}</small></div>)}</div></Card>
    </div>
    <Card className="mt-card"><SectionHeader title="Available reports" description="Each export creates an audit entry." /><div className="report-list">{reportRows.map(([name,desc])=><div className="report-row" key={name}><div><strong>{name}</strong><p className="muted small">{desc}</p></div><div className="row-actions"><SecondaryButton onClick={()=>exportReport(name,'CSV')}>CSV</SecondaryButton><SecondaryButton onClick={()=>exportReport(name,'PDF')}>PDF</SecondaryButton></div></div>)}</div></Card>
  </div>
}
