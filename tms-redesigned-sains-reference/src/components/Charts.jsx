import React from 'react'
import { Icon } from './Icons'

export const CHART_COLORS = ['#1F4E8C', '#0E9BB0', '#1D9A6C', '#C2860F', '#5B6B82', '#7B5EA7', '#8CA3BF']

const toneColor = {
  primary: 'var(--primary-600)',
  accent: 'var(--accent-600)',
  success: 'var(--success-600)',
  warning: 'var(--warning-600)',
  danger: 'var(--danger-600)',
  info: 'var(--info-600)',
  slate: 'var(--slate-400)',
}

function ChartFrame({ title, description, actions, legend, children, className = '', bodyClass = '' }) {
  return (
    <section className={`card chart-card ${className}`.trim()}>
      {(title || actions) && (
        <header className="chart-card-head">
          <div>
            {title && <h2 className="card-title">{title}</h2>}
            {description && <p className="muted card-subtitle">{description}</p>}
          </div>
          {actions && <div className="chart-card-actions">{actions}</div>}
        </header>
      )}
      {legend && <div className="chart-legend">{legend}</div>}
      <div className={`chart-body ${bodyClass}`.trim()}>{children}</div>
    </section>
  )
}

function Legend({ items }) {
  return (
    <ul className="legend-list">
      {items.map(item => (
        <li key={item.label}>
          <span className="legend-dot" style={{ background: item.color || toneColor[item.tone] || toneColor.slate }} />
          {item.label}
          {item.value != null && <strong>{item.value}</strong>}
        </li>
      ))}
    </ul>
  )
}

export function DonutChart({ data, size = 168, thickness = 18, centerValue, centerLabel, total }) {
  const sum = total ?? (data.reduce((acc, item) => acc + (Number(item.value) || 0), 0) || 1)
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="donut-wrap" style={{ width: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Distribution chart">
        <g transform={`translate(${size / 2} ${size / 2}) rotate(-90)`}>
          <circle r={radius} fill="none" stroke="var(--slate-100)" strokeWidth={thickness} />
          {data.map((item, index) => {
            const fraction = (Number(item.value) || 0) / sum
            const length = fraction * circumference
            const dash = `${Math.max(length - 2, 0)} ${circumference - Math.max(length - 2, 0)}`
            const node = (
              <circle
                key={item.label}
                className="donut-segment"
                r={radius}
                fill="none"
                stroke={item.color || CHART_COLORS[index % CHART_COLORS.length]}
                strokeWidth={thickness}
                strokeDasharray={dash}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              >
                <title>{`${item.label}: ${item.value}`}</title>
              </circle>
            )
            offset += length
            return node
          })}
        </g>
        <text x="50%" y="47%" textAnchor="middle" className="donut-value">{centerValue ?? sum}</text>
        <text x="50%" y="62%" textAnchor="middle" className="donut-label">{centerLabel || 'Total'}</text>
      </svg>
    </div>
  )
}

export function BarChart({ data, height = 200, suffix = '', colors, valueFormatter, showValues = true }) {
  const values = data.map(item => Number(item.value) || 0)
  const max = Math.max(...values, 1)
  const plotHeight = height - (showValues ? 34 : 22)

  return (
    <div className="bar-chart" role="img" aria-label="Bar chart">
      {data.map((item, index) => {
        const ratio = (Number(item.value) || 0) / max
        const barHeight = Math.max(Math.round(ratio * (plotHeight - 12)), 3)
        return (
          <div className="bar-chart-col" key={item.label}>
            {showValues && <span className="bar-chart-value">{valueFormatter ? valueFormatter(item.value) : `${item.value}${suffix}`}</span>}
            <div className="bar-chart-slot" style={{ height: plotHeight }}>
              <span
                className="bar-chart-bar"
                style={{ height: barHeight, background: item.color || colors?.[index % (colors?.length || CHART_COLORS.length)] || CHART_COLORS[index % CHART_COLORS.length] }}
                title={`${item.label}: ${item.value}${suffix}`}
              />
            </div>
            <span className="bar-chart-label">{item.label}</span>
          </div>
        )
      })}
    </div>
  )
}

export function LineChart({ data, series, height = 210, suffix = '', area = true, yTicks = 4 }) {
  const width = 640
  const padTop = 16
  const padBottom = 30
  const padLeft = 34
  const padRight = 12
  const plotW = width - padLeft - padRight
  const plotH = height - padTop - padBottom

  const allValues = series.flatMap(s => data.map(item => Number(item[s.key]) || 0))
  const rawMax = Math.max(...allValues, 1)
  const max = niceCeil(rawMax)
  const min = 0
  const x = index => padLeft + (data.length === 1 ? plotW / 2 : (index / (data.length - 1)) * plotW)
  const y = value => padTop + plotH - ((Number(value) - min) / (max - min || 1)) * plotH

  const ticks = Array.from({ length: yTicks + 1 }, (_, i) => min + ((max - min) / yTicks) * i)

  return (
    <div className="line-chart" role="img" aria-label="Trend chart">
      <svg viewBox={`0 0 ${width} ${height}`} className="line-chart-svg" preserveAspectRatio="none">
        {ticks.map((tick, index) => (
          <g key={index}>
            <line x1={padLeft} x2={width - padRight} y1={y(tick)} y2={y(tick)} className="chart-grid-line" />
            <text x={padLeft - 8} y={y(tick) + 4} textAnchor="end" className="chart-axis-text">
              {Math.round(tick * 10) / 10}
              {index === ticks.length - 1 ? suffix : ''}
            </text>
          </g>
        ))}
        {series.map((s, sIndex) => {
          const points = data.map((item, index) => `${x(index)},${y(item[s.key])}`)
          const line = `M ${points.join(' L ')}`
          const fill = `${line} L ${x(data.length - 1)},${padTop + plotH} L ${x(0)},${padTop + plotH} Z`
          const color = s.color || CHART_COLORS[sIndex % CHART_COLORS.length]
          return (
            <g key={s.key}>
              {area && sIndex === 0 && <path d={fill} fill="url(#chartAreaFill)" />}
              <path d={line} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="chart-line" />
              {data.map((item, index) => (
                <circle key={index} cx={x(index)} cy={y(item[s.key])} r="3.2" fill="#fff" stroke={color} strokeWidth="2" className="chart-point">
                  <title>{`${s.label} · ${item.label}: ${item[s.key]}${suffix}`}</title>
                </circle>
              ))}
            </g>
          )
        })}
        {data.map((item, index) => (
          <text key={item.label} x={x(index)} y={height - 10} textAnchor="middle" className="chart-axis-text">{item.label}</text>
        ))}
        <defs>
          <linearGradient id="chartAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F4E8C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1F4E8C" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

function niceCeil(value) {
  const magnitude = 10 ** Math.floor(Math.log10(value || 1))
  const normalised = value / magnitude
  const step = normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 5 ? 5 : 10
  return step * magnitude
}

export function ProgressBar({ value, tone = 'primary', size = 'md', showLabel = true, label }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0))
  return (
    <div className={`progress progress-${size}`}>
      {(showLabel || label) && (
        <div className="progress-head">
          {label && <span>{label}</span>}
          {showLabel && <strong>{Math.round(clamped)}%</strong>}
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <span className={`progress-fill tone-${tone}`} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  )
}

export function RadialProgress({ value, size = 108, thickness = 10, tone = 'primary', label, sublabel }) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0))
  const radius = (size - thickness) / 2
  const circumference = 2 * Math.PI * radius
  const colors = { primary: 'var(--primary-600)', success: 'var(--success-600)', warning: 'var(--warning-600)', accent: 'var(--accent-600)', danger: 'var(--danger-600)' }
  return (
    <div className="radial" style={{ width: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${label || 'Progress'}: ${Math.round(clamped)}%`}>
        <g transform={`translate(${size / 2} ${size / 2}) rotate(-90)`}>
          <circle r={radius} fill="none" stroke="var(--slate-100)" strokeWidth={thickness} />
          <circle
            r={radius}
            fill="none"
            stroke={colors[tone] || colors.primary}
            strokeWidth={thickness}
            strokeDasharray={`${(clamped / 100) * circumference} ${circumference}`}
            strokeLinecap="round"
            className="radial-value"
          />
        </g>
        <text x="50%" y="48%" textAnchor="middle" className="radial-text">{Math.round(clamped)}%</text>
        {sublabel && <text x="50%" y="64%" textAnchor="middle" className="radial-subtext">{sublabel}</text>}
      </svg>
      {label && <span className="radial-label">{label}</span>}
    </div>
  )
}

export function HorizontalBars({ data, suffix = '', max: providedMax }) {
  const max = providedMax ?? Math.max(...data.map(item => Number(item.value) || 0), 1)
  return (
    <ul className="hbar-list">
      {data.map((item, index) => (
        <li key={item.label}>
          <div className="hbar-head">
            <span className="hbar-label">{item.label}</span>
            <strong className="hbar-value">{item.display ?? `${item.value}${suffix}`}</strong>
          </div>
          <div className="hbar-track">
            <span
              className="hbar-fill"
              style={{ width: `${Math.max(((Number(item.value) || 0) / max) * 100, 2)}%`, background: item.color || CHART_COLORS[index % CHART_COLORS.length] }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

export function StackedBar({ segments, height = 12 }) {
  const total = segments.reduce((acc, item) => acc + (Number(item.value) || 0), 0) || 1
  return (
    <div className="stacked-bar" style={{ height }}>
      {segments.map((segment, index) => (
        <span
          key={segment.label}
          className="stacked-segment"
          style={{ width: `${((Number(segment.value) || 0) / total) * 100}%`, background: segment.color || CHART_COLORS[index % CHART_COLORS.length] }}
          title={`${segment.label}: ${segment.value}`}
        />
      ))}
    </div>
  )
}

export function Sparkline({ values, width = 108, height = 30, color = '#1F4E8C' }) {
  const max = Math.max(...values, 1)
  const min = Math.min(...values, 0)
  const span = max - min || 1
  const step = width / Math.max(values.length - 1, 1)
  const points = values.map((value, index) => `${index * step},${height - ((value - min) / span) * (height - 6) - 3}`)
  return (
    <svg width={width} height={height} className="sparkline" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline points={`0,${height} ${points.join(' ')} ${width},${height}`} fill="rgba(31,78,140,0.08)" stroke="none" />
      <polyline points={points.join(' ')} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ScoreDistribution({ data, height = 190 }) {
  return (
    <div className="score-distribution" role="img" aria-label="Score distribution">
      {data.map(bucket => (
        <div className="score-column" key={bucket.label}>
          <span className="score-count">{bucket.value}</span>
          <div className="score-slot" style={{ height: height - 34 }}>
            <span className="score-bar" style={{ height: `${Math.max((bucket.value / Math.max(...data.map(d => d.value), 1)) * 100, 4)}%` }} />
          </div>
          <span className="score-label">{bucket.label}</span>
        </div>
      ))}
    </div>
  )
}

export function HeatStrip({ data, title, columns = ['M', 'T', 'W', 'T', 'F'] }) {
  return (
    <div className="heat-strip">
      <span className="muted small">{title}</span>
      <div className="heat-cells">
        {columns.map((column, index) => (
          <span key={index} className={`heat-cell heat-${data[index]?.toLowerCase() || 'none'}`} title={`${column}: ${data[index] ?? 0}`}>
            {data[index] ?? 0}
          </span>
        ))}
      </div>
    </div>
  )
}

export function ChartEmptyState({ title = 'No chart data available', body, action }) {
  return (
    <div className="chart-empty">
      <Icon name="bar-chart" size={22} />
      <strong>{title}</strong>
      {body && <span className="muted small">{body}</span>}
      {action}
    </div>
  )
}

export { ChartFrame, Legend, toneColor }
