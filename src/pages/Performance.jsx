import React, { useState } from 'react'
import { Card, SectionHeader, Badge, PrimaryButton, SecondaryButton, Field, SelectInput, TextArea } from '../components/UI'
import { performanceCriteria } from '../mockData'

const num = (i) => String(i + 1).padStart(2, '0')

export default function Performance() {
  const [started, setStarted] = useState(false)
  return (
    <div>
      {!started ? (
        <div className="two-col">
          <Card>
            <SectionHeader title="Assessment status" />
            <div className="big-status">Not submitted</div>
            <p className="muted">You will rate each of the nine criteria below and add supporting comments.</p>
            <div className="criteria-preview">
              {performanceCriteria.map((c, i) => (
                <div className="criterion-preview" key={c.name}><span>{num(i)}</span><span>{c.name}</span></div>
              ))}
            </div>
            <div className="footer-actions left"><PrimaryButton onClick={() => setStarted(true)}>Start Self-Assessment</PrimaryButton></div>
          </Card>
          <Card>
            <SectionHeader title="Assessment workflow" />
            <div className="flow-chips"><Badge tone="info">Self-Assessment</Badge><span>→</span><Badge>Supervisor Assessment</Badge><span>→</span><Badge>Final Result</Badge></div>
          </Card>
        </div>
      ) : (
        <Card>
          <SectionHeader title="Self-assessment" description="Rate each criterion from 1 (lowest) to 5 (highest) and support your rating with comments." action={<SecondaryButton onClick={() => setStarted(false)}>Exit</SecondaryButton>} />
          <div className="criteria-grid">
            {performanceCriteria.map((c, i) => (
              <div className="criterion-card" key={c.name}>
                <div className="criterion-head">
                  <span className="criterion-num">{num(i)}</span>
                  <div><strong>{c.name}</strong><small className="muted">{c.hint}</small></div>
                </div>
                <Field label="Rating"><SelectInput><option>Select rating</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></SelectInput></Field>
                <Field label="Comment"><TextArea rows="3" placeholder="Provide supporting comments" /></Field>
              </div>
            ))}
          </div>
          <div className="footer-actions"><SecondaryButton>Save Draft</SecondaryButton><PrimaryButton onClick={() => setStarted(false)}>Review & Submit</PrimaryButton></div>
        </Card>
      )}
    </div>
  )
}
