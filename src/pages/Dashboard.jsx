import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Card,
  SectionHeader,
  Badge
} from '../components/UI'
import { notificationRows } from '../mockData'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBell, faUser } from '@fortawesome/free-solid-svg-icons'
const attentionItems = [
  {
    to: '/quiz',
    title: 'Training Knowledge Quiz',
    meta: 'Available until 20 Oct',

    tone: 'warning',
    
  },
  {
    to: '/attendance',
    title: 'Monthly attendance ready',
    meta: 'View the latest attendance summary',
    
    tone: 'info',
   
  },
  {
    to: '/performance',
    title: 'Performance self-assessment',
    meta: 'Upcoming before your final assessment',
    //badge: 'Upcoming',
    tone: 'info',
    
  }
]

export default function Dashboard({ persona }) {
  const navigate = useNavigate()

  const hour = new Date().getHours()
  const greeting =
    hour < 12
      ? 'Good morning'
      : hour < 18
        ? 'Good afternoon'
        : 'Good evening'

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const newNotifications = notificationRows.filter(
    item => item.status === 'New'
  ).length

  const progress = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        ((persona.totalDays - persona.daysRemaining) /
          persona.totalDays) *
          100
      )
    )
  )

  const leave = persona.leaveBalances

  return (
    <div className="dashboard-page">
      {/* ================================
          PAGE HEADER
      ================================ */}

      <div className="page-heading dashboard-heading">
        <div>
          

          <h1>
            {greeting}, {persona.name.split(' ')[0]}
          </h1>

          <p className="muted">
            {today}
          </p>
        </div>

      </div>

      {/* ================================
          HERO / TRAINING PROGRESS
      ================================ */}

      <Card className="dashboard-hero">
        <div className="dashboard-hero-content">
          <div className="dashboard-progress-ring">
            <ProgressRing
              value={progress}
              size={152}
              strokeWidth={11}
            />
          </div>

          <div className="dashboard-hero-main">
            <div className="eyebrow">TRAINING PROGRESS</div>

            <div className="dashboard-hero-title">
              <h2>{persona.daysRemaining} days remaining</h2>
              
            </div>

            <p className="muted dashboard-hero-dates">
              {persona.startDate} — {persona.endDate}
            </p>

            <TrainingTimeline progress={progress} />
          </div>
        </div>
      </Card>

      {/* ================================
          MAIN DASHBOARD
      ================================ */}

      <div className="dashboard-main-grid">

        {/* LEFT */}
        <div className="dashboard-main-column">

          <Card>
            <SectionHeader
              title="Action required"
              description="Items requiring your attention or preparation."
            />

            <div className="attention-summary">
              <div className="attention-count">
                {attentionItems.length}
              </div>

              <div>
                <strong>Tasks to review</strong>
                <p className="muted">
                  Complete important items before their due dates.
                </p>
              </div>
            </div>

            <div className="dashboard-action-list">
              {attentionItems.map(item => (
                <button
                  className="dashboard-action-item"
                  key={item.to}
                  onClick={() => navigate(item.to)}
                >
                  <span
      
                  >
                    {item.icon}
                  </span>

                  <span className="dashboard-action-copy">
                    <strong>{item.title}</strong>
                    <small>{item.meta}</small>
                  </span>

                 

                  <span className="action-chevron">
                    ›
                  </span>
                </button>
              ))}
            </div>
          </Card>

        </div>

        {/* RIGHT */}
        <div className="dashboard-main-column">

          <Card>
            <SectionHeader
              title="This month"
              description="Your current training status."
            />

            <div className="dashboard-metrics">

              <MetricVisual
                label="Attendance"
                value={`${persona.attendanceRate}%`}
                helper="Current month"
              >
                <MiniGauge
                  value={persona.attendanceRate}
                />
              </MetricVisual>

              <MetricVisual
                label="Allowance"
                value={`RM ${persona.allowanceEstimate.toLocaleString()}`}
                helper="Estimated this month"
              >
                <AllowanceVisual />
              </MetricVisual>

            </div>

            <div className="dashboard-divider" />

            <LeaveOverview leave={leave} />
          </Card>

        </div>
      </div>

      {/* ================================
          BOTTOM STRIP
      ================================ */}

      
    </div>
  )
}


/* ===================================
   PROGRESS RING
=================================== */

function ProgressRing({
  value,
  size = 140,
  strokeWidth = 10
}) {
  const radius =
    (size - strokeWidth) / 2

  const circumference =
    2 * Math.PI * radius

  const offset =
    circumference -
    (value / 100) * circumference

  return (
    <div
      className="progress-ring"
      style={{
        width: size,
        height: size
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className="progress-ring-background"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
        />

        <circle
          className="progress-ring-value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>

      <div className="progress-ring-label">
        <strong>{value}%</strong>
        <span>complete</span>
      </div>
    </div>
  )
}


/* ===================================
   TRAINING TIMELINE
=================================== */

function TrainingTimeline({ progress }) {
  const milestones = [
    {
      label: 'Joined',
      position: 0
    },
    {
      label: 'Today',
      position: progress
    },
    {
      label: 'Assessment',
      position: 82
    },
    {
      label: 'Offboarding',
      position: 100
    }
  ]

  return (
    <div className="training-timeline">
      <div className="training-timeline-track">
        <div
          className="training-timeline-progress"
          style={{
            width: `${progress}%`
          }}
        />

        {milestones.map((item, index) => (
          <span
            key={item.label}
            className={`training-milestone ${
              index === 1 ? 'current' : ''
            }`}
            style={{
              left: `${item.position}%`
            }}
          />
        ))}
      </div>

      <div className="training-timeline-labels">
        <span>Joined</span>

        <span className="timeline-today">
          Today
        </span>

        <span>Assessment</span>
        <span>Offboarding</span>
      </div>
    </div>
  )
}


/* ===================================
   METRIC
=================================== */

function MetricVisual({
  label,
  value,
  helper,
  children
}) {
  return (
    <div className="dashboard-metric">
      <div className="dashboard-metric-copy">
        <span className="eyebrow">
          {label}
        </span>

        <strong className="dashboard-metric-value">
          {value}
        </strong>

        <small className="muted">
          {helper}
        </small>
      </div>

      <div className="dashboard-metric-chart">
        {children}
      </div>
    </div>
  )
}


/* ===================================
   ATTENDANCE GAUGE
=================================== */

function MiniGauge({ value }) {
  const safeValue = Math.min(
    100,
    Math.max(0, value)
  )

  return (
    <div className="mini-gauge">
      <div
        className="mini-gauge-value"
        style={{
          '--value': `${safeValue * 3.6}deg`
        }}
      >
        <span>
          {safeValue}%
        </span>
      </div>
    </div>
  )
}


/* ===================================
   ALLOWANCE VISUAL
=================================== */

function AllowanceVisual() {
  return (
    <div className="allowance-bars">
      <span style={{ height: '35%' }} />
      <span style={{ height: '55%' }} />
      <span style={{ height: '42%' }} />
      <span style={{ height: '70%' }} />
      <span style={{ height: '62%' }} />
      <span style={{ height: '82%' }} />
      <span style={{ height: '72%' }} />
    </div>
  )
}


/* ===================================
   LEAVE OVERVIEW
=================================== */

function LeaveOverview({ leave }) {
  if (!leave) {
    return (
      <div className="leave-empty muted">
        Leave information is not available.
      </div>
    )
  }

  return (
    <div className="leave-overview">
      <div className="leave-overview-header">
        <div>
          <span className="eyebrow">
            LEAVE BALANCE
          </span>

          <strong>
            {leave.annual} days available
          </strong>
        </div>

       
      </div>

      <div className="leave-visual">
        <div className="leave-bar">
          <span
            style={{
              width: `${Math.min(
                100,
                (leave.annual / 14) * 100
              )}%`
            }}
          />
        </div>

        <div className="leave-scale">
          <span>0</span>
          <span>Annual leave</span>
          <span>14d</span>
        </div>
      </div>
    </div>
  )
}