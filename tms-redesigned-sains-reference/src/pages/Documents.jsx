import React, { useEffect, useMemo, useState } from 'react'
import { Badge, Card, DocumentPreview, EmptyState, SecondaryButton, TextInput, toneForStatus } from '../components/UI'
import { documents } from '../mockData'
import { useApp } from '../context/AppContext'

const keyFor = d => `${d.name}-${d.trainee}`

export default function Documents() {
  const { addAudit, notify } = useApp()
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedKey, setSelectedKey] = useState(keyFor(documents[0]))
  const [tab, setTab] = useState('preview')

  const filtered = useMemo(() => documents.filter(d =>
    (filter === 'All' || d.process === filter) &&
    `${d.name} ${d.trainee} ${d.process} ${d.status}`.toLowerCase().includes(query.toLowerCase())
  ), [filter, query])

  const selected = documents.find(d => keyFor(d) === selectedKey) || filtered[0] || null

  useEffect(() => {
    if (filtered.length && !filtered.some(d => keyFor(d) === selectedKey)) {
      setSelectedKey(keyFor(filtered[0]))
      setTab('preview')
    }
  }, [filtered, selectedKey])

  const view = (d) => {
    setSelectedKey(keyFor(d))
    setTab('preview')
    addAudit('Documents', 'Viewed trainee document', d.name, `${d.name} for ${d.trainee} opened in the in-page document workspace.`)
    notify('Document opened in this workspace')
  }

  return <div>
    <div className="page-heading">
      <div>
        <div className="eyebrow">Document & File Management</div>
        <h1>Document centre</h1>
        <p className="muted">Search, select and review trainee records without leaving the current page. Document access remains within the authorised HR scope and is audit logged.</p>
      </div>
      <Badge tone="info">{documents.length} records</Badge>
    </div>

    <div className="document-workspace">
      <Card className="document-browser">
        <div className="document-browser-header">
          <div>
            <h2>Document library</h2>
            <p className="muted">Choose a file to preview it alongside the library.</p>
          </div>
          <select className="compact-select" value={filter} onChange={e => setFilter(e.target.value)} aria-label="Filter documents by process">
            <option>All</option><option>Onboarding</option><option>Claims</option><option>Training Period</option><option>Offboarding</option>
          </select>
        </div>
        <div className="document-search">
          <TextInput aria-label="Search document or trainee" placeholder="Search document or trainee" value={query} onChange={e => setQuery(e.target.value)} />
          <span className="small muted">{filtered.length} result{filtered.length === 1 ? '' : 's'}</span>
        </div>
        <div className="document-list">
          {filtered.map(d => {
            const active = selected && keyFor(d) === keyFor(selected)
            return <button type="button" className={`document-list-item ${active ? 'active' : ''}`} key={keyFor(d)} onClick={() => view(d)} aria-pressed={active}>
              <span className="document-list-icon" aria-hidden="true">PDF</span>
              <span className="document-list-copy">
                <strong>{d.name}</strong>
                <small>{d.trainee}</small>
                <small>{d.process} · Updated {d.updated}</small>
              </span>
              <span className="document-list-meta"><Badge tone={toneForStatus(d.status)}>{d.status}</Badge><small>{d.version}</small></span>
            </button>
          })}
          {!filtered.length && <EmptyState title="No documents found" body="Change the search term or process filter to see more records." />}
        </div>
      </Card>

      <Card className="document-viewer-card">
        {selected ? <>
          <div className="document-viewer-heading">
            <div>
              <div className="eyebrow">Selected document</div>
              <h2>{selected.name}</h2>
              <p className="muted">{selected.trainee} · {selected.process}</p>
            </div>
            <Badge tone={toneForStatus(selected.status)}>{selected.status}</Badge>
          </div>
          <div className="tabs" role="tablist" aria-label="Document views">
            <button type="button" className={tab === 'preview' ? 'active' : ''} onClick={() => setTab('preview')} role="tab" aria-selected={tab === 'preview'}>Preview</button>
            <button type="button" className={tab === 'details' ? 'active' : ''} onClick={() => setTab('details')} role="tab" aria-selected={tab === 'details'}>Details</button>
            <button type="button" className={tab === 'activity' ? 'active' : ''} onClick={() => setTab('activity')} role="tab" aria-selected={tab === 'activity'}>Activity</button>
          </div>

          {tab === 'preview' && <DocumentPreview title={selected.name} owner={selected.trainee} process={selected.process} version={selected.version} status={selected.status} reference={selected.updated} />}
          {tab === 'details' && <div className="document-tab-panel"><dl className="detail-list"><div><dt>Trainee</dt><dd>{selected.trainee}</dd></div><div><dt>Business process</dt><dd>{selected.process}</dd></div><div><dt>Version</dt><dd>{selected.version}</dd></div><div><dt>Status</dt><dd>{selected.status}</dd></div><div><dt>Last updated</dt><dd>{selected.updated}</dd></div><div><dt>Access scope</dt><dd>Authorised HR users</dd></div></dl></div>}
          {tab === 'activity' && <div className="document-tab-panel"><div className="activity-entry"><span className="activity-dot" /><div><strong>Document viewed in TMS</strong><p className="muted">Opening this file records an audit entry without navigating away from the document centre.</p></div></div><div className="activity-entry"><span className="activity-dot muted-dot" /><div><strong>Last document update</strong><p className="muted">{selected.updated} · {selected.version}</p></div></div></div>}

          <div className="document-card-footer"><span className="small muted">Sensitive trainee data · authorised access only</span><SecondaryButton onClick={() => view(selected)}>Record View Again</SecondaryButton></div>
        </> : <EmptyState title="Select a document" body="Choose a document from the library to review it here." />}
      </Card>
    </div>
  </div>
}
