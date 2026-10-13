import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight, faCalendarDays, faCheck, faChevronRight, faClockRotateLeft,
  faClipboardCheck, faClipboardQuestion, faFileArrowUp, faFilter,
  faGraduationCap, faMagnifyingGlass, faMoneyBillWave, faReceipt,
  faRotateLeft, faXmark, faClock, faCircleInfo,
} from '@fortawesome/free-solid-svg-icons';
import { sampleActivities } from '../activityLogMock';


const iconByModule = {
  Lifecycle: faGraduationCap,
  Attendance: faClock,
  Leave: faCalendarDays,
  Claims: faReceipt,
  Allowance: faMoneyBillWave,
  Performance: faClipboardCheck,
  Quiz: faClipboardQuestion,
  Documents: faFileArrowUp,
};

const issueStatuses = new Set(['Returned', 'Action needed']);
const waitingStatuses = new Set(['Submitted', 'Draft']);
const statusTone = (status) => issueStatuses.has(status) ? 'attention' : waitingStatuses.has(status) ? 'pending' : 'complete';

function formatDate(date) {
  return new Intl.DateTimeFormat('en-MY', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

function formatDateTime(date) {
  return `${formatDate(date)} · ${new Intl.DateTimeFormat('en-MY', { hour: '2-digit', minute: '2-digit', hour12: true }).format(date)}`;
}

function getDateHeading(date, today) {
  const a = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const b = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diff = Math.round((b - a) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return new Intl.DateTimeFormat('en-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function getActivitiesForPersona(key, now) {
  const fixture = sampleActivities[key] || [];
  return fixture.map(({ daysAgo, time, ...item }) => {
    const [hour, minute] = time.split(':').map(Number);
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo, hour, minute);
    return { ...item, date, timestamp: date.getTime() };
  }).sort((a, b) => b.timestamp - a.timestamp);
}

function Status({ value }) {
  return <span className={`tmsa-status tmsa-status--${statusTone(value)}`}>{value}</span>;
}

function DetailsDrawer({ activity, onClose, onOpenModule, closeButtonRef }) {
  // Return null *after* hooks in parent; the parent mounts/unmounts this only when selected.
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    closeButtonRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [activity.id, closeButtonRef, onClose]);

  return (
    <div className="tmsa-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="tmsa-drawer" role="dialog" aria-modal="true" aria-labelledby="tmsa-detail-title">
        <div className="tmsa-drawer-top">
          <div><span className="tmsa-eyebrow">ACTIVITY DETAILS</span><h2 id="tmsa-detail-title">{activity.title}</h2></div>
          <button type="button" ref={closeButtonRef} className="tmsa-icon-button" aria-label="Close activity details" onClick={onClose}><FontAwesomeIcon icon={faXmark} /></button>
        </div>
        <div className="tmsa-drawer-content">
          <div className="tmsa-drawer-state"><Status value={activity.status} /><span>{activity.module}</span></div>
          <p className="tmsa-detail-description">{activity.description}</p>
          <dl className="tmsa-detail-grid">
            <div><dt>Activity reference</dt><dd>{activity.id}</dd></div>
            <div><dt>Related record</dt><dd>{activity.reference || '—'}</dd></div>
            <div><dt>Date & time</dt><dd>{formatDateTime(activity.date)}</dd></div>
            <div><dt>Performed by</dt><dd>{activity.actor}</dd></div>
            {activity.details?.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
          <div className="tmsa-demo-note"><FontAwesomeIcon icon={faCircleInfo} aria-hidden="true" /> These are sample records for UI demonstration only.</div>
        </div>
        <div className="tmsa-drawer-actions">
          <button type="button" className="tmsa-button tmsa-button--quiet" onClick={onClose}>Close</button>
          {activity.route && <button type="button" className="tmsa-button tmsa-button--primary" onClick={() => onOpenModule(activity.route)}>Open {activity.module === 'Lifecycle' ? 'related' : activity.module.toLowerCase()} page <FontAwesomeIcon icon={faArrowRight} /></button>}
        </div>
      </section>
    </div>
  );
}

export default function ActivityLog({ persona }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [period, setPeriod] = useState('30');
  const [selected, setSelected] = useState(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    // Persona changes must not leave another trainee's selection/filter visible.
    setSelected(null);
    setQuery('');
    setModuleFilter('All');
    setStatusFilter('All');
    setPeriod('30');
  }, [persona?.key]);
  // Stable reference point for each mounted page. Fixture timestamps are relative to today.
  const [today] = useState(() => new Date());
  const activities = useMemo(() => getActivitiesForPersona(persona?.key, today), [persona?.key, today]);
  const modules = useMemo(() => [...new Set(activities.map(item => item.module))].sort(), [activities]);
  const filtered = useMemo(() => activities.filter((item) => {
    const days = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - new Date(item.date.getFullYear(), item.date.getMonth(), item.date.getDate())) / 86400000);
    if (period !== 'all' && days >= Number(period)) return false;
    if (moduleFilter !== 'All' && item.module !== moduleFilter) return false;
    if (statusFilter !== 'All' && statusTone(item.status) !== statusFilter) return false;
    const search = query.trim().toLowerCase();
    return !search || [item.title, item.description, item.module, item.reference, item.actor, item.status].join(' ').toLowerCase().includes(search);
  }), [activities, today, period, moduleFilter, statusFilter, query]);

  const groups = useMemo(() => {
    const result = [];
    for (const item of filtered) {
      const dayKey = `${item.date.getFullYear()}-${item.date.getMonth()}-${item.date.getDate()}`;
      if (result[result.length - 1]?.dayKey !== dayKey) result.push({ dayKey, title: getDateHeading(item.date, today), items: [] });
      result[result.length - 1].items.push(item);
    }
    return result;
  }, [filtered, today]);

  const hasFilter = !!query || moduleFilter !== 'All' || statusFilter !== 'All' || period !== '30';
  const clearFilters = () => { setQuery(''); setModuleFilter('All'); setStatusFilter('All'); setPeriod('30'); };
  const closeDetails = () => { setSelected(null); requestAnimationFrame(() => previousFocusRef.current?.focus()); };
  const openDetails = (event, item) => { previousFocusRef.current = event.currentTarget; setSelected(item); };
  const totalThisMonth = activities.filter(a => a.date.getMonth() === today.getMonth() && a.date.getFullYear() === today.getFullYear()).length;

  return (
    <div className="tmsa-page">
      
      <div className="tmsa-summary" aria-label="Activity summary">
        <div className="tmsa-summary-card"><span>All activities</span><strong>{activities.length}</strong><small>Sample entries</small></div>
        <div className="tmsa-summary-card"><span>This month</span><strong>{totalThisMonth}</strong><small>Recorded activities</small></div>
        <div className="tmsa-summary-card"><span>Modules</span><strong>{modules.length}</strong><small>With sample history</small></div>
      </div>

      <section className="tmsa-panel" aria-label="Activity history">
        <div className="tmsa-panel-heading"><div><h2>Activity history</h2><p>Showing activities for <strong>{persona?.name || 'the selected trainee'}</strong></p></div><span className="tmsa-result-count">{filtered.length} {filtered.length === 1 ? 'result' : 'results'}</span></div>
        <div className="tmsa-filters">
          <label className="tmsa-search"><FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true"/><span className="tmsa-sr-only">Search activities</span><input type="search" placeholder="Search activity or reference..." value={query} onChange={e => setQuery(e.target.value)} /></label>
          <label className="tmsa-select"><span>Module</span><select value={moduleFilter} onChange={e => setModuleFilter(e.target.value)}><option value="All">All modules</option>{modules.map(m => <option value={m} key={m}>{m}</option>)}</select></label>
          <label className="tmsa-select"><span>Status</span><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option value="All">All statuses</option><option value="complete">Completed / updated</option><option value="pending">Submitted / draft</option><option value="attention">Needs attention</option></select></label>
          <label className="tmsa-select"><span>Period</span><select value={period} onChange={e => setPeriod(e.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="all">All time</option></select></label>
        </div>
        <div className="tmsa-list-tools"><span><FontAwesomeIcon icon={faFilter} aria-hidden="true"/> Most recent first</span>{hasFilter && <button className="tmsa-clear" type="button" onClick={clearFilters}><FontAwesomeIcon icon={faRotateLeft}/> Reset filters</button>}</div>
        {groups.length === 0 ? (
          <div className="tmsa-empty"><FontAwesomeIcon icon={faClockRotateLeft} /><h3>No matching activity</h3><p>Try changing the module, status, date range or search term.</p><button className="tmsa-button tmsa-button--quiet" type="button" onClick={clearFilters}>Reset filters</button></div>
        ) : (
          <div className="tmsa-activity-list">
            {groups.map(group => <section className="tmsa-day-group" key={group.dayKey} aria-label={group.title}>
              <h3>{group.title}</h3>
              <div className="tmsa-day-items">{group.items.map(item => (
                <button key={item.id} type="button" className="tmsa-activity-item" onClick={(event) => openDetails(event, item)} aria-label={`View details: ${item.title}`}>
                  <span className={`tmsa-activity-icon tmsa-activity-icon--${statusTone(item.status)}`}><FontAwesomeIcon icon={iconByModule[item.module] || faCheck} aria-hidden="true" /></span>
                  <span className="tmsa-activity-main"><span className="tmsa-activity-title">{item.title}</span><span className="tmsa-activity-desc">{item.description}</span><span className="tmsa-activity-meta">{item.module} <span aria-hidden="true">·</span> {item.reference} <span aria-hidden="true">·</span> {item.actor}</span></span>
                  <span className="tmsa-activity-aside"><Status value={item.status}/><time dateTime={item.date.toISOString()}>{new Intl.DateTimeFormat('en-MY', { hour:'2-digit',minute:'2-digit',hour12:true }).format(item.date)}</time></span>
                  <FontAwesomeIcon icon={faChevronRight} className="tmsa-activity-chevron" aria-hidden="true" />
                </button>
              ))}</div>
            </section>)}
          </div>
        )}
      </section>
      {selected && <DetailsDrawer activity={selected} onClose={closeDetails} closeButtonRef={closeButtonRef} onOpenModule={(path) => { setSelected(null); navigate(path); }} />}
    </div>
  );
}
