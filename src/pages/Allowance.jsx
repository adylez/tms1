import React, { useState } from 'react'

import {

  Card,

  SectionHeader,

  Badge,

  SecondaryButton

} from '../components/UI'

import { allowanceDetails } from '../mockData'


export default function Allowance({ persona }) {

  const detail = allowanceDetails[persona.key]

  const isProtege = persona.key === 'protege'

  const unrecorded = persona.leaveBalances?.unrecorded ?? 0

  const currentDeductions = detail.deductions.reduce(

    (sum, deduction) => sum + deduction.amount,

    0

  )

  const money = (value) =>

    `RM ${Number(value || 0).toLocaleString('en-MY', {

      minimumFractionDigits: 2,

      maximumFractionDigits: 2

    })}`

  const deductionCell = (value) =>

    value > 0 ? `− ${money(value)}` : '—'

  // UI prototype only: reports are held in component state, not submitted anywhere.
  // Include the persona key to keep reports separate when switching trainee views.
  const [reportRow, setReportRow] = useState(null)
  const [reportReason, setReportReason] = useState('')
  const [reportNotice, setReportNotice] = useState('')
  const [submittedReports, setSubmittedReports] = useState({})

  // Selecting a paid month swaps the top-level view to that month's recorded data.
  // Keep the persona in the selection so another trainee never sees the wrong period.
  const [selectedPeriod, setSelectedPeriod] = useState(null)
  const selectedHistoryRow = selectedPeriod?.personaKey === persona.key
    ? detail.history.find(row => row.month === selectedPeriod.month)
    : null
  const viewingHistory = Boolean(selectedHistoryRow)
  const displayedMonth = viewingHistory ? selectedHistoryRow.month : detail.currentMonth
  const displayedGross = viewingHistory ? selectedHistoryRow.gross : detail.base
  const displayedDeductions = viewingHistory ? selectedHistoryRow.deductions : currentDeductions
  const displayedNet = viewingHistory ? selectedHistoryRow.net : persona.allowanceEstimate
  const displayedAttendanceDays = viewingHistory ? selectedHistoryRow.daysPresent : detail.daysPresent
  const displayedWorkingDays = viewingHistory ? selectedHistoryRow.workingDays : detail.workingDays
  const hasAttendanceData = !viewingHistory || (
    selectedHistoryRow?.daysPresent != null && selectedHistoryRow?.workingDays != null
  )
  const displayedUnrecorded = viewingHistory
    ? (selectedHistoryRow.unrecordedLeave ?? selectedHistoryRow.unrecorded)
    : unrecorded
  const deductionItems = viewingHistory
    ? (Array.isArray(selectedHistoryRow.deductionItems)
        ? selectedHistoryRow.deductionItems
        : Array.isArray(selectedHistoryRow.deductionDetails)
          ? selectedHistoryRow.deductionDetails
          : [])
    : detail.deductions

  function viewMonth(month) {
    if (month === detail.currentMonth) {
      setSelectedPeriod(null)
    } else {
      setSelectedPeriod({ personaKey: persona.key, month })
    }
    // Keep this within the existing allowance page; no route or backend is needed.
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try { window.scrollTo({ top: 0, behavior: 'smooth' }) } catch { /* non-browser test environments */ }
    }
  }

  const reportKey = (month) => `${persona.key}:${month}`

  function openReport(row) {
    setReportRow(row)
    setReportReason(submittedReports[reportKey(row.month)]?.reason || '')
    setReportNotice('')
  }

  function closeReport() {
    setReportRow(null)
  }

  function submitReport(event) {
    event.preventDefault()
    if (!reportRow || !reportReason.trim()) return

    const month = reportRow.month
    setSubmittedReports(previous => ({
      ...previous,
      [reportKey(month)]: { ...reportRow, reason: reportReason.trim() }
    }))
    setReportNotice(`Report for ${month} recorded in this UI demo. No report was sent.`)
    setReportRow(null)
    setReportReason('')
  }

  return (

    <div className="allowance-page">

      

      {/* HERO */}

      <Card className="allowance-summary-card">

        <div className="allowance-summary-main">

          <div className="allowance-summary-copy">

            <span className="eyebrow">

              {viewingHistory ? 'NET ALLOWANCE PAID' : 'ESTIMATED NET ALLOWANCE'}

            </span>

            <div className="allowance-main-amount">

              {money(displayedNet)}

            </div>

            <div className="allowance-month">

              {displayedMonth}

            </div>

            <div className="allowance-status-line">


              <span className="muted small">
                {viewingHistory
                  ? 'Recorded payment for this month.'
                  : 'Final amount may change after attendance and payroll processing.'}
              </span>

            </div>

          </div>

          <div className="allowance-calculation">

            <AllowanceFlowItem

              label={

                detail.flat

                  ? 'Gross allowance'

                  : 'Gross / prorated allowance'

              }

              value={money(displayedGross)}

              type="positive"

            />

            <div className="allowance-flow-operator">

              −

            </div>

            <AllowanceFlowItem

              label="Deductions"

              value={money(displayedDeductions)}

              type={

                displayedDeductions > 0

                  ? 'negative'

                  : 'neutral'

              }

            />

            <div className="allowance-flow-operator">

              =

            </div>

            <AllowanceFlowItem

              label={viewingHistory ? 'Net paid' : 'Estimated net'}

              value={money(displayedNet)}

              type="net"

            />

          </div>

        </div>

        <div className="allowance-summary-footer">

          <div className="allowance-summary-footer-item">

            <span>Allowance type</span>

            <strong>

              {detail.flat

                ? 'Fixed monthly'

                : 'Attendance-based'}

            </strong>

          </div>

          {!detail.flat && hasAttendanceData && (

            <>

              <div className="allowance-summary-footer-divider" />

              <div className="allowance-summary-footer-item">

                <span>Days present</span>

                <strong>

                  {displayedAttendanceDays} / {displayedWorkingDays}

                </strong>

              </div>

            </>

          )}

          <div className="allowance-summary-footer-divider" />

          <div className="allowance-summary-footer-item">

            <span>Total deductions</span>

            <strong

              className={

                displayedDeductions > 0

                  ? 'negative-value'

                  : ''

              }

            >

              {displayedDeductions > 0

                ? `− ${money(displayedDeductions)}`

                : money(0)}

            </strong>

          </div>

        </div>

      </Card>

      {/* SECONDARY SECTION */}

      <div className="allowance-detail-grid">

        {/* BREAKDOWN */}

        <Card>

          <SectionHeader

            title="Allowance breakdown"

            description={`Calculation inputs for ${displayedMonth}.`}

          />

          <div className="allowance-breakdown-list">

            <BreakdownRow

              label={viewingHistory ? 'Gross allowance' : 'Category base'}

              value={viewingHistory ? money(displayedGross) : `${money(detail.base)} / month`}

            />

            {detail.flat ? (
              <BreakdownRow
                label="Proration"
                value="None"
                helper="Fixed monthly allowance"
              />
            ) : hasAttendanceData ? (
              <>
                <BreakdownRow
                  label="Working days"
                  value={`${displayedWorkingDays} days`}
                />
                <BreakdownRow
                  label="Days present"
                  value={`${displayedAttendanceDays} days`}
                  helper={displayedWorkingDays > 0
                    ? `${Math.round((displayedAttendanceDays / displayedWorkingDays) * 100)}% attendance basis`
                    : ''}
                />
                {displayedUnrecorded != null && (
                  <BreakdownRow
                    label="Unrecorded leave"
                    value={`${displayedUnrecorded} ${displayedUnrecorded === 1 ? 'day' : 'days'}`}
                    warning={displayedUnrecorded > 0}
                  />
                )}
              </>
            ) : (
              <BreakdownRow
                label="Attendance details"
                value="Not available"
                helper="Attendance figures are not included in this month's history data."
              />
            )}

          </div>

          {(deductionItems.length > 0 || (viewingHistory && displayedDeductions > 0)) && (
            <>
              <div className="allowance-section-divider" />
              <div className="allowance-deductions-header">
                <div>
                  <span className="eyebrow">DEDUCTIONS</span>
                  <strong>{viewingHistory ? 'Paid month deductions' : 'Current month deductions'}</strong>
                </div>
                <strong className="negative-value">− {money(displayedDeductions)}</strong>
              </div>
              {deductionItems.length > 0 ? (
                <div className="deduction-list">
                  {deductionItems.map((deduction, index) => (
                    <div className="deduction-row" key={`${deduction.label}-${index}`}>
                      <span>{deduction.label}</span>
                      <strong>− {money(deduction.amount)}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="allowance-history-data-note">
                  An itemised deduction breakdown is not available for this month in the demo data.
                </p>
              )}
            </>
          )}

          <div

            className={`allowance-rule-card ${

              detail.flat ? 'fixed' : 'prorated'

            }`}

          >

            <div className="allowance-rule-icon">

              {detail.flat ? '✓' : '↕'}

            </div>

            <div>

              <span className="eyebrow">

                {detail.flat

                  ? 'FIXED ALLOWANCE'

                  : 'PRORATED ALLOWANCE'}

              </span>

              <strong>

                {detail.flat

                  ? 'Not adjusted for attendance'

                  : 'Adjusted based on attendance and applicable leave'}

              </strong>

              <p>

                {detail.flat

                  ? 'Your monthly allowance remains fixed unless another payroll adjustment applies.'

                  : viewingHistory
                    ? 'The allowance is attendance-based. Historical attendance details are shown only when recorded.'
                    : 'Attendance and unrecorded leave may affect the final payable amount.'}

              </p>

            </div>

          </div>

        </Card>

        {/* PAYMENT TREND */}

        <Card>

          <SectionHeader

            title="Payment trend"

            description="Net allowance by month."

          />

          <AllowanceTrend

            history={detail.history}

            currentMonth={detail.currentMonth}

            currentNet={persona.allowanceEstimate}
            selectedMonth={displayedMonth}
            money={money}

          />

          <div className="allowance-trend-summary">

            <div>

              <span className="eyebrow">

                LATEST PAID

              </span>

              <strong>

                {detail.history.length

                  ? money(

                      detail.history[

                        detail.history.length - 1

                      ].net

                    )

                  : '—'}

              </strong>

            </div>

            <div>

              <span className="eyebrow">

                CURRENT ESTIMATE

              </span>

              <strong>

                {money(persona.allowanceEstimate)}

              </strong>

            </div>

          </div>

        </Card>

      </div>

      {/* MONTHLY HISTORY */}

      <Card className="allowance-history-card">

        <SectionHeader

          title="Monthly breakdown"

          description="Select any month to view its allowance summary and breakdown."

        />

        {reportNotice && (
          <p className="allowance-report-notice" role="status">{reportNotice}</p>
        )}

        <div className="table-wrap allowance-table-wrap">

          <table className="allowance-table">

            <thead>

              <tr>

                <th>Month</th>

                <th>Gross</th>

                <th>Deductions</th>

                <th>Net</th>

                <th>Status</th>

                {isProtege && (

                  <th>Payslip</th>

                )}

                <th className="allowance-report-column">Action</th>

              </tr>

            </thead>

            <tbody>

              <tr className={`allowance-current-row ${!viewingHistory ? 'allowance-selected-period-row' : ''}`}>

                <td>

                  <div className="allowance-month-cell">

                    <button
                      type="button"
                      className={`allowance-month-link ${!viewingHistory ? 'is-active' : ''}`}
                      onClick={() => viewMonth(detail.currentMonth)}
                      aria-label={`View allowance details for ${detail.currentMonth}`}
                      aria-current={!viewingHistory ? 'page' : undefined}
                    >{detail.currentMonth}</button>
                    <span>Current month</span>

                  </div>

                </td>

                <td>

                  {money(detail.base)}

                </td>

                <td className={

                  currentDeductions > 0

                    ? 'negative-value'

                    : ''

                }>

                  {deductionCell(currentDeductions)}

                </td>

                <td className="allowance-net-cell">

                  {money(persona.allowanceEstimate)}

                </td>

                <td>

                  <Badge tone="info">

                    Estimate

                  </Badge>

                </td>

                {isProtege && (

                  <td>

                    <span className="muted small">

                      Not published yet

                    </span>

                  </td>

                )}
                <td className="allowance-report-cell">
                  <button
                    type="button"
                    className={`allowance-report-button ${submittedReports[reportKey(detail.currentMonth)] ? 'is-reported' : ''}`}
                    onClick={() => openReport({
                      month: detail.currentMonth,
                      gross: detail.base,
                      deductions: currentDeductions,
                      net: persona.allowanceEstimate,
                      status: 'Estimate'
                    })}
                    aria-label={`${submittedReports[reportKey(detail.currentMonth)] ? 'Edit demo report for' : 'Report an issue with'} ${detail.currentMonth} allowance`}
                  >
                    {submittedReports[reportKey(detail.currentMonth)] ? '✓ Reported' : 'Report'}
                  </button>
                </td>

              </tr>

              {[...detail.history]

                .reverse()

                .map(row => (

                  <tr key={row.month} className={displayedMonth === row.month ? 'allowance-selected-period-row' : ''}>

                    <td>
                      <button
                        type="button"
                        className={`allowance-month-link ${displayedMonth === row.month ? 'is-active' : ''}`}
                        onClick={() => viewMonth(row.month)}
                        aria-label={`View allowance details for ${row.month}`}
                        aria-current={displayedMonth === row.month ? 'page' : undefined}
                      >{row.month}</button>

                    </td>

                    <td>

                      {money(row.gross)}

                    </td>

                    <td

                      className={

                        row.deductions > 0

                          ? 'negative-value'

                          : ''

                      }

                    >

                      {deductionCell(row.deductions)}

                    </td>

                    <td className="allowance-net-cell">

                      {money(row.net)}

                    </td>

                    <td>

                      <Badge tone="success">

                        Paid

                      </Badge>

                    </td>

                    {isProtege && (

                      <td>

                        <SecondaryButton>

                          Download

                        </SecondaryButton>

                      </td>

                    )}
                      <td className="allowance-report-cell">
                        <button
                          type="button"
                          className={`allowance-report-button ${submittedReports[reportKey(row.month)] ? 'is-reported' : ''}`}
                          onClick={() => openReport({ ...row, status: 'Paid' })}
                          aria-label={`${submittedReports[reportKey(row.month)] ? 'Edit demo report for' : 'Report an issue with'} ${row.month} allowance`}
                        >
                          {submittedReports[reportKey(row.month)] ? '✓ Reported' : 'Report'}
                        </button>
                      </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </Card>

      {reportRow && (
        <div className="allowance-report-overlay" onMouseDown={closeReport}>
          <div
            className="allowance-report-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="allowance-report-title"
            onMouseDown={event => event.stopPropagation()}
            onKeyDown={event => {
              if (event.key === 'Escape') closeReport()
            }}
          >
            <div className="allowance-report-dialog-header">
              <div>
                <h3 id="allowance-report-title">Report allowance issue</h3>
                <p>{reportRow.month} · {reportRow.status} · {money(reportRow.net)}</p>
              </div>
              <button type="button" className="allowance-report-close" onClick={closeReport} aria-label="Close report dialog">×</button>
            </div>
            <form onSubmit={submitReport}>
              <label htmlFor="allowance-report-reason">Remarks</label>
              <textarea
                id="allowance-report-reason"
                value={reportReason}
                onChange={event => setReportReason(event.target.value)}
                placeholder="Describe the expected amount or the discrepancy..."
                rows={4}
                required
                maxLength={2000}
                autoFocus
              />
              <div className="allowance-report-dialog-actions">
                <button type="button" className="allowance-report-cancel" onClick={closeReport}>Cancel</button>
                <button type="submit" className="allowance-report-submit" disabled={!reportReason.trim()}>
                  Submit report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>

  )

}

function AllowanceFlowItem({

  label,

  value,

  type

}) {

  return (

    <div

      className={`allowance-flow-item ${type}`}

    >

      <span>{label}</span>

      <strong>{value}</strong>

    </div>

  )

}

function BreakdownRow({

  label,

  value,

  helper,

  warning = false

}) {

  return (

    <div className="allowance-breakdown-row">

      <div>

        <span>{label}</span>

        {helper && (

          <small className="muted">

            {helper}

          </small>

        )}

      </div>

      <strong

        className={

          warning

            ? 'warning-value'

            : ''

        }

      >

        {value}

      </strong>

    </div>

  )

}

function AllowanceTrend({ history, currentMonth, currentNet, selectedMonth, money }) {
  const rows = [
    ...history.slice(-5).map(row => ({
      month: row.month,
      value: Number(row.net) || 0,
      current: false
    })),
    {
      month: currentMonth,
      value: Number(currentNet) || 0,
      current: true
    }
  ]

  // Show a meaningful change in amounts without implying that the
  // estimated month is a confirmed payment.
  const values = rows.map(row => row.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const padding = Math.max((max - min) * 0.2, max * 0.05, 25)
  const lower = Math.max(0, min - padding)
  const upper = max + padding
  const scale = Math.max(upper - lower, 1)

  const width = 760
  const height = 280
  const left = 76
  const right = 30
  const top = 32
  const bottom = 50
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom

  const points = rows.map((row, index) => ({
    ...row,
    x: rows.length === 1
      ? left + plotWidth / 2
      : left + (index * plotWidth) / (rows.length - 1),
    y: top + (1 - (row.value - lower) / scale) * plotHeight
  }))
  const paid = points.filter(point => !point.current)
  const estimate = points[points.length - 1]
  const paidLine = paid.map(point => `${point.x},${point.y}`).join(' ')
  const estimateLine = paid.length
    ? `${paid[paid.length - 1].x},${paid[paid.length - 1].y} ${estimate.x},${estimate.y}`
    : ''
  const gridLines = Array.from({ length: 5 }, (_, index) => {
    const value = lower + (scale * (4 - index)) / 4
    return { value, y: top + (index * plotHeight) / 4 }
  })

  return (
    <div className="allowance-trend">
      <div className="allowance-line-chart-scroll">
        <svg
          className="allowance-line-chart"
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Net allowance trend, with paid months shown as a solid line and the current estimate as a dashed line. Viewing ${selectedMonth}.`}
        >
          {gridLines.map((tick, index) => (
            <g key={index}>
              <line
                x1={left} y1={tick.y}
                x2={width - right} y2={tick.y}
                className="allowance-line-grid"
              />
              <text
                x={left - 12} y={tick.y + 4}
                textAnchor="end"
                className="allowance-line-axis-label"
              >
                {money(tick.value).replace('.00', '')}
              </text>
            </g>
          ))}

          {paid.length > 1 && (
            <polyline points={paidLine} className="allowance-line-paid" />
          )}
          {estimateLine && (
            <polyline points={estimateLine} className="allowance-line-estimate" />
          )}

          {points.map(point => (
            <g key={`${point.month}-${point.current}`}>
              {point.month === selectedMonth && (
                <circle cx={point.x} cy={point.y} r={11} className="allowance-line-point-selected" />
              )}
              <circle
                cx={point.x} cy={point.y} r={6}
                className={point.current ? 'allowance-line-point-estimate' : 'allowance-line-point-paid'}
              >
                <title>{`${point.month}: ${money(point.value)}${point.current ? ' (estimate)' : ' (paid)'}`}</title>
              </circle>
              <text
                x={point.x} y={point.y - 15}
                textAnchor="middle"
                className={point.current ? 'allowance-line-value current' : 'allowance-line-value'}
              >
                {money(point.value).replace('.00', '')}
              </text>
              <text
                x={point.x} y={height - 19}
                textAnchor="middle"
                className={point.current ? 'allowance-line-month current' : 'allowance-line-month'}
              >
                {shortMonth(point.month)}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="allowance-chart-legend">
        <span><i className="allowance-legend-line paid" /> Paid</span>
        <span><i className="allowance-legend-line estimate" /> Current estimate</span>
      </div>
    </div>
  )
}

function shortMonth(value) {

  if (!value) return ''

  return value

    .replace(/\s+\d{4}$/, '')

    .slice(0, 3)

}