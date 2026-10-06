import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Icon } from './Icons'
import { ProgressBar } from './Charts'

/* ------------------------------------------------------------------ *
 * Surfaces
 * ------------------------------------------------------------------ */

export function Card({ children, className = '', as: Tag = 'div', cardFlush = false, ...rest }) {
  return <Tag className={`card ${cardFlush ? 'card-flush' : ''} ${className}`.trim()} {...rest}>{children}</Tag>
}

export function CardHeader({ title, description, icon, actions, className = '' }) {
  return (
    <header className={`card-head ${className}`.trim()}>
      <div className="card-head-main">
        {icon && <span className="card-head-icon" aria-hidden="true"><Icon name={icon} size={16} /></span>}
        <div>
          {title && <h2 className="card-title">{title}</h2>}
          {description && <p className="card-subtitle muted">{description}</p>}
        </div>
      </div>
      {actions && <div className="card-head-actions">{actions}</div>}
    </header>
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

export function PageHeader({ eyebrow, title, description, actions, meta }) {
  return (
    <header className="page-header">
      <div className="page-header-main">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {description && <p className="page-header-description">{description}</p>}
        {meta && <div className="page-header-meta">{meta}</div>}
      </div>
      {actions && <div className="page-header-actions">{actions}</div>}
    </header>
  )
}

/* ------------------------------------------------------------------ *
 * Statistics
 * ------------------------------------------------------------------ */

export function StatCard({ label, value, helper, accent, icon, trend, trendDirection = 'up', tone = 'primary', href, onClick }) {
  const Tag = href ? 'a' : onClick ? 'button' : 'div'
  return (
    <Tag
      className={`stat-card stat-${tone} ${accent ? 'accent' : ''} ${href || onClick ? 'interactive' : ''}`}
      {...(href ? { href } : {})}
      {...(onClick ? { type: 'button', onClick } : {})}
    >
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        {icon && <span className="stat-icon" aria-hidden="true"><Icon name={icon} size={17} /></span>}
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        {trend != null && (
          <span className={`stat-trend ${trendDirection === 'down' ? 'down' : 'up'}`}>
            <Icon name={trendDirection === 'down' ? 'trending-down' : 'trending-up'} size={13} />
            {trend}
          </span>
        )}
        {helper && <span className="stat-helper">{helper}</span>}
      </div>
    </Tag>
  )
}

export function MetricTile({ label, value, sublabel, tone = 'primary', icon }) {
  return (
    <div className={`metric-tile tone-${tone}`}>
      {icon && <span className="metric-icon" aria-hidden="true"><Icon name={icon} size={16} /></span>}
      <span className="metric-label">{label}</span>
      <strong className="metric-value">{value}</strong>
      {sublabel && <span className="metric-sub">{sublabel}</span>}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Badges & status
 * ------------------------------------------------------------------ */

export function Badge({ children, tone = 'neutral', size, dot = false, icon, className = '' }) {
  return (
    <span className={`badge badge-${tone} ${size ? `badge-${size}` : ''} ${className}`.trim()}>
      {dot && <span className="badge-dot" aria-hidden="true" />}
      {!dot && icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  )
}

const STATUS_TONES = {
  active: 'success',
  'on leave': 'warning',
  completed: 'info',
  inactive: 'neutral',
  terminated: 'danger',
  'not started': 'neutral',
  'in progress': 'info',
  'under review': 'warning',
  overdue: 'danger',
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
  verified: 'success',
  scheduled: 'info',
  draft: 'neutral',
  open: 'warning',
  finalised: 'success',
  paid: 'success',
  suspended: 'danger',
  'awaiting verification': 'warning',
  eligible: 'success',
  'excluded until verified': 'warning',
}

export function StatusBadge({ status, size }) {
  const key = String(status || '').toLowerCase()
  return (
    <Badge tone={STATUS_TONES[key] || toneForStatus(status)} dot size={size}>
      {status}
    </Badge>
  )
}

export function toneForStatus(value = '') {
  const s = String(value).toLowerCase()
  if (s.includes('approved') || s.includes('verified') || s.includes('completed') || s.includes('paid') || s.includes('active') || s.includes('eligible') || s.includes('official') || s.includes('issued') || s.includes('cleared') || s.includes('retrieved') || s.includes('removed')) return 'success'
  if (s.includes('pending') || s.includes('await') || s.includes('review') || s.includes('draft') || s.includes('excluded') || s.includes('amendment') || s.includes('not retrieved') || s.includes('missing')) return 'warning'
  if (s.includes('reject') || s.includes('suspend') || s.includes('terminated') || s.includes('failed') || s.includes('overdue') || s.includes('late') || s.includes('absent')) return 'danger'
  if (s.includes('forward') || s.includes('process') || s.includes('scheduled') || s.includes('open') || s.includes('available') || s.includes('progress') || s.includes('present')) return 'info'
  if (s.includes('not started') || s.includes('inactive') || s.includes('—')) return 'neutral'
  return 'neutral'
}

/* ------------------------------------------------------------------ *
 * Buttons
 * ------------------------------------------------------------------ */

function buttonClass(variant = 'secondary', size = 'md', className = '') {
  return `btn btn-${variant} btn-${size} ${className}`.trim()
}

export function Button({ children, variant = 'secondary', size = 'md', icon, iconRight, loading, className = '', type = 'button', ...rest }) {
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {loading ? <span className="btn-spinner" aria-hidden="true" /> : icon && <Icon name={icon} size={size === 'sm' ? 14 : 16} />}
      {children && <span>{children}</span>}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 14 : 16} />}
    </button>
  )
}

export const PrimaryButton = ({ children, ...props }) => <Button variant="primary" {...props}>{children}</Button>
export const SecondaryButton = ({ children, ...props }) => <Button variant="secondary" {...props}>{children}</Button>
export const SuccessButton = ({ children, ...props }) => <Button variant="success" {...props}>{children}</Button>
export const DangerButton = ({ children, ...props }) => <Button variant="danger" {...props}>{children}</Button>
export const GhostButton = ({ children, ...props }) => <Button variant="ghost" {...props}>{children}</Button>

export function IconButton({ icon, label, size = 'md', variant = 'ghost', className = '', ...rest }) {
  return (
    <button type="button" className={`icon-btn icon-btn-${variant} icon-btn-${size} ${className}`.trim()} aria-label={label} title={label} {...rest}>
      <Icon name={icon} size={size === 'sm' ? 15 : 17} />
    </button>
  )
}

export function ActionMenu({ items, label = 'Row actions', size = 'sm' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const close = event => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const onKey = event => event.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="action-menu" ref={ref}>
      <button
        type="button"
        className={`icon-btn icon-btn-ghost icon-btn-${size}`}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={event => { event.stopPropagation(); setOpen(value => !value) }}
      >
        <Icon name="more-horizontal" size={16} />
      </button>
      {open && (
        <div className="action-menu-pop" role="menu">
          {items.filter(Boolean).map(item => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              className={`action-menu-item ${item.danger ? 'danger' : ''}`}
              onClick={event => { event.stopPropagation(); setOpen(false); item.onClick?.() }}
            >
              {item.icon && <Icon name={item.icon} size={15} />}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Forms
 * ------------------------------------------------------------------ */

export function Field({ label, children, hint, required, error, htmlFor, className = '', layout = 'stacked' }) {
  return (
    <div className={`field field-${layout} ${error ? 'has-error' : ''} ${className}`.trim()}>
      {label && (
        <label className="field-label" htmlFor={htmlFor}>
          {label}
          {required && <span className="required-mark" aria-hidden="true">*</span>}
          {required && <span className="sr-only"> (required)</span>}
        </label>
      )}
      <div className="field-control">{children}</div>
      {error ? <span className="field-error" role="alert"><Icon name="alert-circle" size={13} />{error}</span> : hint && <span className="field-hint">{hint}</span>}
    </div>
  )
}

export function Fieldset({ legend, description, children, columns = 2, className = '' }) {
  return (
    <fieldset className={`form-section ${className}`.trim()}>
      <legend className="form-section-legend">{legend}</legend>
      {description && <p className="muted form-section-description">{description}</p>}
      <div className={`form-grid cols-${columns}`}>{children}</div>
    </fieldset>
  )
}

const controlClass = (className, invalid, extra = '') =>
  `control ${extra} ${invalid ? 'control-invalid' : ''} ${className}`.trim()

export function TextInput({ icon, invalid, className = '', suffix, ...props }) {
  if (icon) {
    return (
      <span className="control-affix">
        <Icon name={icon} size={16} className="control-icon" />
        <input className={controlClass('control-input', invalid, className)} {...props} />
        {suffix && <span className="control-suffix">{suffix}</span>}
      </span>
    )
  }
  return <input className={controlClass('control-input', invalid, className)} {...props} />
}

export const SearchInput = props => <TextInput icon="search" type="search" className="control-search" {...props} />

export function SelectInput({ children, className = '', invalid, ...props }) {
  return (
    <span className="control-affix">
      <select className={controlClass('control-select', invalid, className)} {...props}>{children}</select>
      <Icon name="chevron-down" size={15} className="control-chevron" />
    </span>
  )
}

export function TextArea({ className = '', invalid, rows = 4, ...props }) {
  return <textarea rows={rows} className={controlClass('control-textarea', invalid, className)} {...props} />
}

export function DateInput({ className = '', invalid, ...props }) {
  return (
    <span className="control-affix">
      <input type="date" className={controlClass('control-input', invalid, className)} {...props} />
      <Icon name="calendar" size={15} className="control-icon control-icon-right" />
    </span>
  )
}

export function Checkbox({ label, description, className = '', ...props }) {
  return (
    <label className={`checkbox ${className}`.trim()}>
      <input type="checkbox" {...props} />
      <span className="checkbox-box" aria-hidden="true"><Icon name="check" size={12} strokeWidth={2.6} /></span>
      <span className="checkbox-copy">
        <span className="checkbox-label">{label}</span>
        {description && <span className="field-hint">{description}</span>}
      </span>
    </label>
  )
}

export function Switch({ label, description, checked, onChange, ariaLabel, ...props }) {
  return (
    <label className="switch-row">
      <span className="switch-copy">
        <span className="checkbox-label">{label}</span>
        {description && <span className="field-hint">{description}</span>}
      </span>
      <input type="checkbox" role="switch" className="switch-input" checked={checked} onChange={onChange} aria-label={ariaLabel} {...props} />
      <span className="switch-track" aria-hidden="true"><span className="switch-thumb" /></span>
    </label>
  )
}

export function SearchableSelect({ label, options, value, onChange, placeholder = 'Select…', id }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const selected = options.find(option => option.value === value)
  const filtered = options.filter(option => option.label.toLowerCase().includes(query.toLowerCase()))
  const inputId = useId()

  return (
    <div className="searchable-select">
      <button type="button" className="control control-select-like" onClick={() => setOpen(value => !value)} aria-expanded={open} id={id}>
        <span className={selected ? '' : 'placeholder'}>{selected ? selected.label : placeholder}</span>
        <Icon name="chevron-down" size={15} />
      </button>
      {open && (
        <div className="searchable-panel">
          <TextInput autoFocus icon="search" placeholder={placeholder} value={query} onChange={event => setQuery(event.target.value)} aria-label={label || placeholder} />
          <ul>
            {filtered.map(option => (
              <li key={option.value}>
                <button
                  type="button"
                  className={option.value === value ? 'selected' : ''}
                  onClick={() => { onChange(option.value); setOpen(false); setQuery('') }}
                >
                  {option.label}
                </button>
              </li>
            ))}
            {!filtered.length && <li className="muted small pad">No matches</li>}
          </ul>
        </div>
      )}
      <span className="sr-only" id={inputId} />
    </div>
  )
}

export function FormActions({ children, align = 'end' }) {
  return <div className={`form-actions align-${align}`}>{children}</div>
}

/* ------------------------------------------------------------------ *
 * Navigation aids
 * ------------------------------------------------------------------ */

export function Tabs({ tabs, value, onChange, className = '' }) {
  return (
    <div className={`tabs ${className}`.trim()} role="tablist">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`tab-${tab.id}`}
          aria-selected={value === tab.id}
          aria-controls={`panel-${tab.id}`}
          tabIndex={value === tab.id ? 0 : -1}
          className={`tab ${value === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
          onKeyDown={event => {
            const index = tabs.findIndex(entry => entry.id === value)
            if (event.key === 'ArrowRight') onChange(tabs[(index + 1) % tabs.length].id)
            if (event.key === 'ArrowLeft') onChange(tabs[(index - 1 + tabs.length) % tabs.length].id)
          }}
        >
          {tab.icon && <Icon name={tab.icon} size={15} />}
          {tab.label}
          {tab.count != null && <span className="tab-count">{tab.count}</span>}
        </button>
      ))}
    </div>
  )
}

export function SegmentedControl({ options, value, onChange, ariaLabel }) {
  return (
    <div className="segmented" role="group" aria-label={ariaLabel}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          className={value === option.value ? 'active' : ''}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.icon && <Icon name={option.icon} size={14} />}
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, index) => {
        const last = index === items.length - 1
        return (
          <span className="breadcrumb-part" key={item.label}>
            {index > 0 && <Icon name="chevron-right" size={13} className="breadcrumb-sep" />}
            {item.to && !last
              ? <Link to={item.to}>{item.label}</Link>
              : <span aria-current={last ? 'page' : undefined} className={last ? 'current' : ''}>{item.label}</span>}
          </span>
        )
      })}
    </nav>
  )
}

/* ------------------------------------------------------------------ *
 * Identity
 * ------------------------------------------------------------------ */

export function Avatar({ name = '', size = 40, src, status, square = false, className = '' }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
  return (
    <span className={`avatar ${square ? 'avatar-square' : ''} avatar-${size} ${className}`.trim()} aria-hidden="true">
      {src ? <img src={src} alt="" /> : initials || '—'}
      {status && <span className={`avatar-status dot-${status}`} />}
    </span>
  )
}

export function AvatarStack({ people, max = 4 }) {
  const shown = people.slice(0, max)
  const extra = people.length - shown.length
  return (
    <span className="avatar-stack">
      {shown.map(person => <Avatar key={person} name={person} size={28} />)}
      {extra > 0 && <span className="avatar avatar-28 avatar-more">+{extra}</span>}
    </span>
  )
}

export function DetailList({ items, columns = 1, className = '' }) {
  return (
    <dl className={`detail-list cols-${columns} ${className}`.trim()}>
      {items.map(item => (
        <div key={item.label} className={item.wide ? 'wide' : ''}>
          <dt>{item.label}</dt>
          <dd>{item.value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  )
}

export function KeyValue({ label, value, tone }) {
  return (
    <div className="key-value">
      <span className="key-value-label">{label}</span>
      <span className={`key-value-value ${tone ? `tone-${tone}` : ''}`}>{value}</span>
    </div>
  )
}

export function Notice({ tone = 'info', title, children, icon, action }) {
  const icons = { info: 'info', success: 'check-circle', warning: 'alert-triangle', danger: 'alert-circle' }
  return (
    <div className={`notice notice-${tone}`} role={tone === 'danger' ? 'alert' : undefined}>
      <Icon name={icon || icons[tone]} size={17} className="notice-icon" />
      <div className="notice-body">
        {title && <strong>{title}</strong>}
        {children && <div className="notice-text">{children}</div>}
      </div>
      {action}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * States
 * ------------------------------------------------------------------ */

export function EmptyState({ title = 'Nothing to show yet', body, icon = 'search', action, compact }) {
  return (
    <div className={`empty-state ${compact ? 'compact' : ''}`.trim()}>
      <span className="empty-illustration" aria-hidden="true"><Icon name={icon} size={compact ? 22 : 28} /></span>
      <h3>{title}</h3>
      {body && <p className="muted">{body}</p>}
      {action && <div className="empty-action">{action}</div>}
    </div>
  )
}

export function LoadingState({ title = 'Loading…', body, rows = 4, full = false }) {
  return (
    <div className={`loading-state ${full ? 'full' : ''}`.trim()} role="status" aria-live="polite">
      <span className="loading-spinner" aria-hidden="true" />
      <strong>{title}</strong>
      {body && <span className="muted small">{body}</span>}
      <div className="skeleton-rows" aria-hidden="true">
        {Array.from({ length: rows }).map((_, index) => <span className="skeleton-row" key={index} style={{ animationDelay: `${index * 70}ms` }} />)}
      </div>
    </div>
  )
}

export function SkeletonTable({ columns = 5, rows = 5 }) {
  return (
    <div className="skeleton-table" aria-hidden="true">
      <div className="skeleton-row" style={{ width: '46%' }} />
      {Array.from({ length: rows }).map((_, index) => (
        <div className="skeleton-row" key={index} style={{ animationDelay: `${index * 60}ms`, width: `${92 - index * 4}%` }} />
      ))}
      <span className="sr-only">Loading table data</span>
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', body, error, onRetry, action }) {
  return (
    <div className="empty-state error-state" role="alert">
      <span className="empty-illustration danger" aria-hidden="true"><Icon name="alert-triangle" size={28} /></span>
      <h3>{title}</h3>
      {body && <p className="muted">{body}</p>}
      {error && <code className="error-detail">{error}</code>}
      <div className="empty-action">
        {onRetry && <PrimaryButton icon="refresh" onClick={onRetry}>Try again</PrimaryButton>}
        {action}
      </div>
    </div>
  )
}

export function PermissionDenied({ message = 'Your current role does not include permission for this module.' }) {
  return (
    <div className="empty-state" role="alert">
      <span className="empty-illustration" aria-hidden="true"><Icon name="lock" size={28} /></span>
      <h3>Access restricted</h3>
      <p className="muted">{message}</p>
      <div className="empty-action"><GhostButton icon="arrow-left">Back to dashboard</GhostButton></div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Tables
 * ------------------------------------------------------------------ */

export function DataTable({
  columns,
  rows,
  rowKey = row => row.id ?? row.key,
  onRowClick,
  selectedKey,
  sort,
  onSortChange,
  empty,
  loading,
  dense = false,
  stickyHeader = true,
  footer,
  caption,
  rowClassName,
  className = '',
}) {
  const [internalSort, setInternalSort] = useState(null)
  const activeSort = sort !== undefined ? sort : internalSort

  const sortedRows = useMemo(() => {
    if (!activeSort) return rows
    const column = columns.find(entry => entry.key === activeSort.key)
    if (!column) return rows
    const accessor = column.sortValue || (row => row[activeSort.key])
    return [...rows].sort((a, b) => {
      const first = accessor(a)
      const second = accessor(b)
      if (typeof first === 'number' && typeof second === 'number') return activeSort.direction === 'asc' ? first - second : second - first
      return String(first).localeCompare(String(second), undefined, { numeric: true }) * (activeSort.direction === 'asc' ? 1 : -1)
    })
  }, [rows, activeSort, columns])

  if (loading) return <SkeletonTable columns={columns.length} />

  return (
    <div className="table-shell">
      <div className="table-wrap">
        <table className={`data-table ${dense ? 'dense' : ''} ${stickyHeader ? 'sticky-head' : ''} ${className}`.trim()}>
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr>
              {columns.map(column => {
                const sortable = !!column.sortable
                const isActive = activeSort?.key === column.key
                return (
                  <th
                    key={column.key}
                    style={column.width ? { width: column.width } : undefined}
                    aria-sort={isActive ? (activeSort.direction === 'asc' ? 'ascending' : 'descending') : sortable ? 'none' : undefined}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className={`th-sort ${isActive ? 'active' : ''}`}
                        onClick={() => {
                          const next = { key: column.key, direction: isActive && activeSort.direction === 'asc' ? 'desc' : 'asc' }
                          if (onSortChange) onSortChange(next)
                          else setInternalSort(next)
                        }}
                      >
                        <span>{column.header}</span>
                        <Icon name={isActive ? (activeSort.direction === 'asc' ? 'arrow-up' : 'arrow-down') : 'chevrons-down'} size={13} />
                      </button>
                    ) : column.header}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map(row => {
              const key = rowKey(row)
              return (
                <tr
                  key={key}
                  className={`${selectedKey === key ? 'selected-row' : ''} ${onRowClick ? 'is-clickable' : ''} ${rowClassName ? rowClassName(row) : ''}`.trim()}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  tabIndex={onRowClick ? 0 : undefined}
                  onKeyDown={onRowClick ? event => { if (event.key === 'Enter') onRowClick(row) } : undefined}
                >
                  {columns.map(column => (
                    <td key={column.key} data-label={column.header} className={column.align ? `align-${column.align}` : ''}>
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
          {footer && <tfoot>{footer}</tfoot>}
        </table>
      </div>
      {!sortedRows.length && (empty || <EmptyState title="No records found" body="Adjust your search or filters and try again." icon="search" compact />)}
    </div>
  )
}

function IconSort() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m7 4 0 16" /><path d="m3 8 4-4 4 4" /><path d="M17 20V4" /><path d="m13 16 4 4 4-4" />
    </svg>
  )
}
export { IconSort }

export function Pagination({ page, pageSize, total, onPageChange, onPageSizeChange, pageSizes = [8, 12, 25, 50] }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(total, page * pageSize)
  const visible = useMemo(() => {
    const window = 2
    const list = []
    for (let i = 1; i <= totalPages; i += 1) {
      if (i === 1 || i === totalPages || Math.abs(i - page) <= window) list.push(i)
      else if (list[list.length - 1] !== '…') list.push('…')
    }
    return list
  }, [page, totalPages])

  return (
    <div className="pagination">
      <div className="pagination-meta">
        <span>Showing <strong>{start}–{end}</strong> of <strong>{total}</strong></span>
        <SelectInput aria-label="Rows per page" value={pageSize} onChange={event => onPageSizeChange(Number(event.target.value))}>
          {pageSizes.map(size => <option key={size} value={size}>{size} / page</option>)}
        </SelectInput>
      </div>
      <div className="pagination-controls">
        <IconButton icon="chevron-left" label="Previous page" size="sm" disabled={page <= 1} onClick={() => onPageChange(page - 1)} />
        {visible.map((entry, index) =>
          entry === '…'
            ? <span className="pagination-gap" key={`gap-${index}`}>…</span>
            : <button key={entry} type="button" className={`page-btn ${entry === page ? 'active' : ''}`} aria-current={entry === page ? 'page' : undefined} onClick={() => onPageChange(entry)}>{entry}</button>
        )}
        <IconButton icon="chevron-right" label="Next page" size="sm" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} />
      </div>
    </div>
  )
}

export function FilterBar({ children, summary, actions }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar-fields">{children}</div>
      {(summary || actions) && (
        <div className="filter-bar-meta">
          {summary && <span className="muted small">{summary}</span>}
          {actions && <div className="filter-bar-actions">{actions}</div>}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Overlays
 * ------------------------------------------------------------------ */

export function Modal({ open, onClose, title, description, children, footer, size = 'md', icon }) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = event => event.key === 'Escape' && onClose?.()
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="modal-layer">
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      <div className={`modal modal-${size}`} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={panelRef}>
        <header className="modal-head">
          <div className="modal-head-main">
            {icon && <span className="modal-icon" aria-hidden="true"><Icon name={icon} size={18} /></span>}
            <div>
              <h2>{title}</h2>
              {description && <p className="muted small">{description}</p>}
            </div>
          </div>
          <IconButton icon="x" label="Close dialog" onClick={onClose} />
        </header>
        <div className="modal-body">{children}</div>
        {footer && <footer className="modal-foot">{footer}</footer>}
      </div>
    </div>,
    document.body
  )
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', tone = 'danger', onConfirm, onCancel }) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      size="sm"
      icon={tone === 'danger' ? 'alert-triangle' : 'help-circle'}
      footer={
        <>
          <SecondaryButton onClick={onCancel}>{cancelLabel}</SecondaryButton>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm}>{confirmLabel}</Button>
        </>
      }
    >
      <p className="modal-text">{message}</p>
    </Modal>
  )
}

export function Toast({ toast, onDismiss }) {
  if (!toast) return null
  const tone = toast.tone || 'success'
  const icons = { success: 'check-circle', error: 'alert-circle', warning: 'alert-triangle', info: 'info' }

  return createPortal(
    <div className={`toast toast-${tone}`} role="status" aria-live="polite">
      <Icon name={icons[tone] || icons.success} size={18} />
      <div className="toast-body">
        {toast.title && <strong>{toast.title}</strong>}
        {toast.message && <span>{toast.message}</span>}
      </div>
      <button type="button" className="toast-close" aria-label="Dismiss notification" onClick={onDismiss}>
        <Icon name="x" size={14} />
      </button>
    </div>,
    document.body
  )
}

/* ------------------------------------------------------------------ *
 * Progress & workflow
 * ------------------------------------------------------------------ */

export function Timeline({ steps }) {
  return (
    <ol className="timeline">
      {steps.map((step, index) => (
        <li className={`timeline-item ${step.state || ''}`} key={`${step.label}-${index}`}>
          <span className="timeline-marker" aria-hidden="true">
            {step.state === 'done' ? <Icon name="check" size={13} strokeWidth={2.6} /> : index + 1}
          </span>
          <div className="timeline-body">
            <span className="timeline-title">{step.label}</span>
            {step.meta && <span className="timeline-meta">{step.meta}</span>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export function FlowTracker({ steps, current = 0, compact = false }) {
  return (
    <ol className={`flow-tracker ${compact ? 'compact' : ''}`.trim()}>
      {steps.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'active' : ''
        return (
          <li className={`flow-node ${state}`.trim()} key={`${step.label}-${index}`} aria-current={index === current ? 'step' : undefined}>
            <span className="flow-node-marker" aria-hidden="true">{index < current ? <Icon name="check" size={12} strokeWidth={3} /> : index + 1}</span>
            <span className="flow-node-body">
              <span className="flow-node-title">{step.label}</span>
              <span className="flow-node-owner">{step.owner}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export function ProgressCard({ label, value, helper, tone = 'primary', right }) {
  return (
    <div className="progress-card">
      <div className="progress-card-head">
        <span className="progress-card-label">{label}</span>
        {right}
      </div>
      <ProgressBar value={value} tone={tone} showLabel={false} />
      {helper && <span className="muted small">{helper}</span>}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Document preview
 * ------------------------------------------------------------------ */

export function DocumentPreview({ title, owner, process, version = 'Current version', status, reference, onClose, compact = false }) {
  return (
    <section className={`document-preview ${compact ? 'compact' : ''}`.trim()} aria-label={`Document preview: ${title}`}>
      <div className="document-preview-toolbar">
        <div className="document-preview-title">
          <span className="file-type" aria-hidden="true">PDF</span>
          <span>
            <strong>{title}</strong>
            <small>{owner}{process ? ` · ${process}` : ''}</small>
          </span>
        </div>
        <div className="document-preview-actions">
          <span className="muted small">{version}</span>
          {onClose && <IconButton icon="x" label="Close document preview" size="sm" onClick={onClose} />}
        </div>
      </div>
      <div className="document-canvas-wrap">
        <article className="document-page">
          <div className="document-letterhead">
            <span className="document-logo">TMS</span>
            <span>Corporate Transformation &amp; Talent Development</span>
          </div>
          <div className="document-rule" />
          <p className="document-kicker">{process || 'Trainee Management System'}</p>
          <h3>{title}</h3>
          <dl className="document-summary">
            <div><dt>Trainee</dt><dd>{owner}</dd></div>
            {reference && <div><dt>Reference</dt><dd>{reference}</dd></div>}
            {status && <div><dt>Status</dt><dd>{status}</dd></div>}
          </dl>
          <p>This document forms part of the authorised trainee record. Review the information together with the related TMS case before completing any workflow decision or administrative action.</p>
          <div className="document-placeholder-lines" aria-hidden="true"><span /><span /><span /><span /><span /></div>
          <div className="document-signature"><span>Authorised record</span><strong>Trainee Management System</strong></div>
        </article>
      </div>
      <div className="document-preview-footer">
        <span>Page 1 of 1</span>
        <span>Preview only · access is audit logged</span>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Export helpers
 * ------------------------------------------------------------------ */

export function downloadFile(filename, content, type = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export const toCsv = rows =>
  rows.map(row => row.map(value => `"${String(value ?? '').replaceAll('"', '""')}"`).join(',')).join('\n')

export function toExcel(filename, title, rows) {
  const table = rows
    .map((row, index) => {
      const tag = index === 0 ? 'th' : 'td'
      return `<tr>${row.map(value => `<${tag}>${String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</${tag}>`).join('')}</tr>`
    })
    .join('')
  const html = `<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="utf-8"><title>${title}</title></head><body><table border="1">${table}</table></body></html>`
  downloadFile(filename, html, 'application/vnd.ms-excel')
}

export { ProgressBar, Icon }
