import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { QuizPanel } from './Quiz'
import { PerformancePanel } from './Performance'
import { Badge, PageHeader, PrimaryButton, Tabs } from '../components/UI'
import { assessmentRecords } from '../mockData'
import { useApp } from '../context/AppContext'

const TABS = [
  { id: 'performance', label: 'Performance assessments', icon: 'trending-up' },
  { id: 'quiz', label: 'Quiz assessments', icon: 'help-circle' },
]

export default function Assessments() {
  const [params] = useSearchParams()
  const { notify } = useApp()
  const [tab, setTab] = useState(params.get('tab') === 'quiz' ? 'quiz' : 'performance')

  const pending = assessmentRecords.filter(entry => ['Pending', 'Under Review', 'Scheduled'].includes(entry.status)).length

  return (
    <>
      <PageHeader
        eyebrow="Assessments & Performance"
        title="Assessments"
        description="Performance and quiz assessment tracking for the supervised trainee population. Supervisors own the assessment decision; HR monitors progress and reporting."
        actions={
          <>
            <Badge tone="neutral">Monitor only</Badge>
            <PrimaryButton icon="plus" onClick={() => notify('Assessment creation is a supervisor action', { tone: 'warning' })}>Request assessment</PrimaryButton>
          </>
        }
        meta={<Badge tone={pending ? 'warning' : 'success'}>{pending} awaiting supervisor action</Badge>}
      />

      <Tabs tabs={TABS} value={tab} onChange={setTab} />
      <div className="tab-panel" id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`}>
        {tab === 'performance' ? <PerformancePanel /> : <QuizPanel />}
      </div>
    </>
  )
}
