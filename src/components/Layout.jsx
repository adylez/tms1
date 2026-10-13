import React, { useEffect, useRef,  useState } from 'react'

import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {
  faBars,
  faBell,
  faXmark,
  faTableColumns,
  faIdCard,
  faClock,
  faClockRotateLeft,
  faCalendarDays,
  faMoneyBillWave,
  faReceipt,
  faStar,
  faClipboardQuestion,
  faArrowRightFromBracket,
  faFileLines,
  faChevronDown,
  faUser, 
  faRightFromBracket,

} from '@fortawesome/free-solid-svg-icons'

const navSections = [
  {
    label: 'Overview',
    items: [
      { to: '/', icon: faTableColumns, label: 'Dashboard' },
      
     
    ],
  },
  {
    label: 'Training',
    items: [
      { to: '/attendance', icon: faClock, label: 'Attendance' },
      { to: '/leave', icon: faCalendarDays, label: 'MyLeave' },
      { to: '/claims', icon: faReceipt, label: 'MyClaims' },
      { to: '/allowance', icon: faMoneyBillWave, label: 'Allowance' },
      { to: '/performance', icon: faStar, label: 'Performance' },
      { to: '/quiz', icon: faClipboardQuestion, label: 'Quiz Assessment' },
    ],
  },
  {
    label: 'Completion',
    items: [
      { to: '/offboarding', icon: faArrowRightFromBracket, label: 'Offboarding' },
    ],
  },
  {
    label: 'Others',
    items: [
      { to: '/documents', icon: faFileLines, label: 'Documents' },
     { to: '/activity', icon: faClockRotateLeft, label: 'My Activity' },
    ],
  },
]

const PAGE_TITLES = {
  '/': 'Dashboard',

  '/profile': 'My Profile',
  '/attendance': 'Attendance',
  '/leave': 'Leave',
  '/allowance': 'Allowance',
  '/claims': 'Claims',
  '/training-period': 'Training Period',
  '/performance': 'Performance',
  '/quiz': 'Quiz Assessment',
  '/offboarding': 'Offboarding',
  '/documents': 'Documents',
  '/notifications': 'Notifications',
    '/activity': 'My Activity',
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase() || 'U'
}

export default function Layout({ personaKey, setPersonaKey, persona, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const closeMobile = () => setMobileOpen(false)
  const pageTitle = PAGE_TITLES[location.pathname] || 'Trainee Portal'
  const personaName = persona?.name || 'Trainee'
  const initials = getInitials(personaName)

  
const [profileOpen, setProfileOpen] = useState(false)
const profileRef = useRef(null)

useEffect(() => {
  if (!profileOpen) return

  const handleClickOutside = (event) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target)
    ) {
      setProfileOpen(false)
    }
  }

  const handleEscape = (event) => {
    if (event.key === 'Escape') {
      setProfileOpen(false)
    }
  }

  document.addEventListener('pointerdown', handleClickOutside)
  document.addEventListener('keydown', handleEscape)

  return () => {
    document.removeEventListener('pointerdown', handleClickOutside)
    document.removeEventListener('keydown', handleEscape)
  }
}, [profileOpen])

useEffect(() => {
  setProfileOpen(false)
}, [location.pathname])

const handleProfileClick = () => {
  setProfileOpen(false)
  navigate('/profile')
}

const handleLogout = () => {
  setProfileOpen(false)
  onLogout?.()
}


  useEffect(() => {
    closeMobile()
  }, [location.pathname])

  useEffect(() => {
    if (!mobileOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMobile()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <div className="layout-shell">
      <aside className={`layout-sidebar ${mobileOpen ? 'is-open' : ''}`}>
        <div className="layout-sidebar-header">
          <div className="layout-brand">
            <div className="layout-brand-mark" aria-hidden="true">T</div>
            <div className="layout-brand-copy">
              <strong>TMS</strong>
              <span>Trainee Portal</span>
            </div>
          </div>

          <button
            type="button"
            className="layout-sidebar-close"
            onClick={closeMobile}
            aria-label="Close navigation"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="layout-sidebar-content">
          <nav className="layout-nav" aria-label="Main navigation">
            {navSections.map(section => (
              <div className="layout-nav-section" key={section.label}>
                <span className="layout-nav-section-label">{section.label}</span>

                <div className="layout-nav-list">
                  {section.items.map(item => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `layout-nav-link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      <span className="layout-nav-icon">
                        <FontAwesomeIcon icon={item.icon} />
                      </span>
                      <span className="layout-nav-label">{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          className="layout-backdrop"
          aria-label="Close navigation"
          onClick={closeMobile}
        />
      )}

      <main className="layout-main">
        <header className="layout-topbar">
          <div className="layout-topbar-left">
            <button
              type="button"
              className="layout-menu-button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              <FontAwesomeIcon icon={faBars} />
            </button>

            <div className="layout-page-context">
              <span>Trainee Management System</span>
              <strong>{pageTitle}</strong>
            </div>
          </div>

          <div className="layout-topbar-actions">
            <label className="layout-persona-select">
              <span>Demo Persona</span>
              <div className="layout-select-wrap">
                <select
                  value={personaKey}
                  onChange={(e) => setPersonaKey(e.target.value)}
                  aria-label="Select demo persona"
                >
                  <option value="protege">PROTÉGÉ</option>
                  <option value="industrial">Industrial</option>
                </select>
                <FontAwesomeIcon icon={faChevronDown} />
              </div>
            </label>

            <div className="layout-action-divider" />

            <button
              type="button"
              className="layout-icon-button"
              onClick={() => navigate('/notifications')}
              title="Notifications"
              aria-label="Notifications"
            >
              <FontAwesomeIcon icon={faBell} />
            </button>

            
<div className="layout-profile-wrapper" ref={profileRef}>
  <button
    type="button"
    className="layout-profile-button"
    onClick={() => setProfileOpen(prev => !prev)}
    title="Account"
    aria-label="Account menu"
    aria-expanded={profileOpen}
    aria-controls="layout-profile-dropdown"
  >
    <span className="layout-profile-avatar">
      {initials}
    </span>

    <span className="layout-profile-copy">
      <strong>{personaName}</strong>
      <small>
        {personaKey === 'protege' ? 'PROTÉGÉ' : 'Industrial'}
      </small>
    </span>

    <FontAwesomeIcon
      icon={faChevronDown}
      className={`layout-profile-chevron ${
        profileOpen ? 'is-open' : ''
      }`}
    />
  </button>

  {profileOpen && (
    <div
      id="layout-profile-dropdown"
      className="layout-profile-dropdown"
    >
      <button
        type="button"
        className="layout-profile-dropdown-item"
        onClick={handleProfileClick}
      >
        <FontAwesomeIcon icon={faUser} />
        <span>My Profile</span>
      </button>

      <div className="layout-profile-dropdown-divider" />

      <button
        type="button"
        className="layout-profile-dropdown-item is-danger"
        onClick={handleLogout}
      >
        <FontAwesomeIcon icon={faRightFromBracket} />
        <span>Log Out</span>
      </button>
    </div>
  )}
</div>

          </div>
        </header>

        <div className="layout-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
