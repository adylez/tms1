import React from 'react'

export function Card({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>
}

export function StatCard({ label, value, helper, accent }) {
  return (
    <Card className={accent ? 'stat-card accent' : 'stat-card'}>
      <div className="eyebrow">{label}</div>
      <div className="stat-value">{value}</div>
      {helper && <div className="muted small">{helper}</div>}
    </Card>
  )
}

export function SectionHeader({ title, description, action }) {
  return (
    <div className="section-header">
      <div>
        <h2>{title}</h2>
        {description && <p className="muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge ${tone}`}>{children}</span>
}

export function Field({ label, children, hint }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  )
}

export function TextInput(props) {
  return <input className="input" {...props} />
}

export function SelectInput({ children, ...props }) {
  return <select className="input" {...props}>{children}</select>
}

export function TextArea(props) {
  return <textarea className="input textarea" {...props} />
}

export function PrimaryButton({ children, ...props }) {
  return <button className="btn btn-primary" type="button" {...props}>{children}</button>
}

export function SecondaryButton({ children, ...props }) {
  return <button className="btn btn-secondary" type="button" {...props}>{children}</button>
}

export function EmptyState({ title, body }) {
  return (
    <Card className="empty-state">
      <div className="empty-icon">○</div>
      <h3>{title}</h3>
      <p className="muted">{body}</p>
    </Card>
  )
}

export function Timeline({ steps }) {
  return (
    <div className="timeline">
      {steps.map((step, index) => (
        <div className="timeline-item" key={step.label}>
          <div className={`timeline-dot ${step.state || ''}`}>{step.state === 'done' ? '✓' : index + 1}</div>
          <div className="timeline-content">
            <div className="timeline-title">{step.label}</div>
            {step.meta && <div className="muted small">{step.meta}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}
