import React, { useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Icon } from './Icons'
import { Avatar, Breadcrumbs, IconButton, Modal, SecondaryButton, DangerButton } from './UI'

export const navGroups = [
  {
    label: 'Workspace',
    items: [
      { to: '/', icon: 'dashboard', label: 'Dashboard', end: true },
      { to: '/trainees', icon: 'users', label: 'Trainees' },
      { to: '/departments', icon: 'building', label: 'Departments' },
      { to: '/supervisors', icon: 'shield-check', label: 'Supervisors' },
      { to: '/attendance', icon: 'calendar-check', label: 'Attendance' },
      { to: '/tasks', icon: 'tasks', label: 'Tasks & Assignments' },
      { to: '/assessments', icon: 'award', label: 'Assessments' },
      { to: '/programs', icon: 'book', label: 'Training Programs' },
      { to: '/reports', icon: 'bar-chart', label: 'Reports' },
      { to: '/documents', icon: 'folder', label: 'Documents' },
    ],
  },
  {
    label: 'Workflows',
    items: [
      { to: '/onboarding', icon: 'user-plus', label: 'Onboarding' },
      { to: '/training-period', icon: 'refresh', label: 'Training Changes' },
      { to: '/leave', icon: 'calendar', label: 'Leave Records' },
      { to: '/claims', icon: 'credit', label: 'Claims' },
      { to: '/allowance', icon: 'credit', label: 'Allowance' },
      { to: '/offboarding', icon: 'log-out', label: 'Offboarding' },
      { to: '/performance', icon: 'trending-up', label: 'Performance' },
      { to: '/quiz', icon: 'help-circle', label: 'Quiz Assessment' },
    ],
  },
  {
    label: 'Administration',
    items: [
      { to: '/user-management', icon: 'key', label: 'User Management' },
      { to: '/audit-log', icon: 'activity', label: 'Audit Log' },
    ],
  },
]

const routeMeta = {
  '/': { label: 'Dashboard', group: 'Workspace', title: 'Executive overview' },
  '/trainees': { label: 'Trainees', group: 'Workspace', title: 'Trainee register' },
  '/departments': { label: 'Departments', group: 'Workspace', title: 'Departments' },
  '/supervisors': { label: 'Supervisors', group: 'Workspace', title: 'Supervisors' },
  '/attendance': { label: 'Attendance', group: 'Workspace', title: 'Attendance' },
  '/tasks': { label: 'Tasks & Assignments', group: 'Workspace', title: 'Tasks & assignments' },
  '/assessments': { label: 'Assessments', group: 'Workspace', title: 'Assessments' },
  '/performance': { label: 'Performance', group: 'Workflows', title: 'Performance' },
  '/quiz': { label: 'Quiz Assessment', group: 'Workflows', title: 'Quiz assessment' },
  '/programs': { label: 'Training Programs', group: 'Workspace', title: 'Training programmes' },
  '/reports': { label: 'Reports', group: 'Workspace', title: 'Reports' },
  '/documents': { label: 'Documents', group: 'Workspace', title: 'Document centre' },
  '/onboarding': { label: 'Onboarding', group: 'Workflows', title: 'Onboarding' },
  '/training-period': { label: 'Training Changes', group: 'Workflows', title: 'Training period changes' },
  '/leave': { label: 'Leave Records', group: 'Workflows', title: 'Leave records' },
  '/claims': { label: 'Claims', group: 'Workflows', title: 'Claims' },
  '/allowance': { label: 'Allowance', group: 'Workflows', title: 'Allowance' },
  '/offboarding': { label: 'Offboarding', group: 'Workflows', title: 'Offboarding' },
  '/notifications': { label: 'Notifications', group: 'Workspace', title: 'Notifications' },
  '/user-management': { label: 'User Management', group: 'Administration', title: 'User management' },
  '/audit-log': { label: 'Audit Log', group: 'Administration', title: 'Audit log' },
  '/settings': { label: 'Settings', group: 'Workspace', title: 'Settings' },
}

function SidebarContent({ collapsed, onNavigate }) {
  return (
    <>
      {navGroups.map(group => (
        <div className="nav-section" key={group.label}>
          <p className="nav-section-label">{group.label}</p>
          <ul className="nav-section-items">
            {group.items.map(item => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  onClick={onNavigate}
                >
                  <span className="nav-icon" aria-hidden="true"><Icon name={item.icon} size={17} /></span>
                  <span className="nav-label">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [logoutOpen, setLogoutOpen] = useState(false)
  const profileRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { notifications, currentUser, notify, addAudit } = useApp()

  const unread = notifications.filter(entry => entry.status !== 'Read').length
  const closeMobile = () => setMobileOpen(false)
  const meta = useMemo(() => routeMeta[location.pathname] || { label: 'Workspace', group: 'TMS', title: 'Workspace' }, [location.pathname])
  const isDetail = /^\/trainees\/[^/]+$/.test(location.pathname)

  useEffect(() => { closeMobile(); setProfileOpen(false) }, [location.pathname])

  useEffect(() => {
    if (!profileOpen) return undefined
    const close = event => {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false)
    }
    const onKey = event => event.key === 'Escape' && setProfileOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [profileOpen])

  const submitSearch = event => {
    event.preventDefault()
    const value = search.trim()
    navigate(value ? `/trainees?q=${encodeURIComponent(value)}` : '/trainees')
    setSearchOpen(false)
  }

  const breadcrumbItems = [{ label: 'Home', to: '/' }]
  if (isDetail) breadcrumbItems.push({ label: 'Trainees', to: '/trainees' }, { label: 'Trainee profile' })
  else if (location.pathname !== '/') breadcrumbItems.push({ label: meta.group }, { label: meta.label })

  return (
    <div className={`app-shell ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'nav-open' : ''}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <aside className="sidebar" aria-label="Primary navigation">
        <div className="sidebar-brand">
          <NavLink to="/" className="brand" onClick={closeMobile} aria-label="TMS dashboard home">
            <span className="brand-mark" aria-hidden="true"><Icon name="layers" size={19} /></span>
            <span className="brand-copy">
              <strong>TMS</strong>
              <small>Trainee Management</small>
            </span>
          </NavLink>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={() => setCollapsed(value => !value)}
            aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
            aria-pressed={collapsed}
            title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          >
            <Icon name="panel-left" size={16} />
          </button>
          <button type="button" className="sidebar-close-btn" onClick={closeMobile} aria-label="Close navigation">
            <Icon name="x" size={18} />
          </button>
        </div>

        <nav className="nav-scroll">
          <SidebarContent collapsed={collapsed} onNavigate={closeMobile} />
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/notifications" className={({ isActive }) => `sidebar-utility ${isActive ? 'active' : ''}`} title="Notifications">
            <span className="nav-icon" aria-hidden="true"><Icon name="bell" size={17} /></span>
            <span className="nav-label">Notifications</span>
            {unread > 0 && <span className="sidebar-count">{unread}</span>}
          </NavLink>
          <NavLink to="/settings" className={({ isActive }) => `sidebar-utility ${isActive ? 'active' : ''}`} title="Settings">
            <span className="nav-icon" aria-hidden="true"><Icon name="settings" size={17} /></span>
            <span className="nav-label">Settings</span>
          </NavLink>
          <button type="button" className="sidebar-utility danger" onClick={() => setLogoutOpen(true)} title="Log out">
            <span className="nav-icon" aria-hidden="true"><Icon name="log-out" size={17} /></span>
            <span className="nav-label">Log out</span>
          </button>
          <div className="sidebar-user">
            <Avatar name={currentUser.name} size={32} />
            <span className="sidebar-user-copy">
              <strong>{currentUser.name}</strong>
              <small>{currentUser.role}</small>
            </span>
          </div>
        </div>
      </aside>

      {mobileOpen && <button type="button" className="backdrop" aria-label="Close navigation" onClick={closeMobile} />}

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-leading">
            <IconButton icon="menu" label="Open navigation" className="menu-btn" onClick={() => setMobileOpen(true)} />
            <div className="topbar-context">
              <span className="topbar-title">{meta.title}</span>
              <Breadcrumbs items={breadcrumbItems} />
            </div>
          </div>

          <div className="topbar-actions">
            <form className={`topbar-search ${searchOpen ? 'open' : ''}`} onSubmit={submitSearch} role="search">
              <Icon name="search" size={16} className="topbar-search-icon" />
              <input
                type="search"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search trainees, ID or department"
                aria-label="Search trainees"
                onFocus={() => setSearchOpen(true)}
              />
            </form>
            <IconButton icon="search" label="Search" className="topbar-search-trigger" onClick={() => setSearchOpen(value => !value)} />

            <span className="topbar-scope" title="Authorised data scope">
              <span className="dot dot-success" aria-hidden="true" />
              {currentUser.scope}
            </span>

            <div className="topbar-notifications">
              <IconButton icon="bell" label={`Notifications${unread ? `, ${unread} unread` : ''}`} onClick={() => navigate('/notifications')} />
              {unread > 0 && <span className="notification-dot" aria-hidden="true" />}
            </div>

            <div className="profile-menu" ref={profileRef}>
              <button type="button" className="profile-trigger" onClick={() => setProfileOpen(value => !value)} aria-expanded={profileOpen} aria-haspopup="menu">
                <Avatar name={currentUser.name} size={34} />
                <span className="profile-trigger-copy">
                  <strong>{currentUser.name}</strong>
                  <small>{currentUser.role} · {currentUser.department.split(' & ')[0]}</small>
                </span>
                <Icon name="chevron-down" size={15} className={profileOpen ? 'rotated' : ''} />
              </button>
              {profileOpen && (
                <div className="profile-pop" role="menu">
                  <div className="profile-pop-head">
                    <Avatar name={currentUser.name} size={40} />
                    <div>
                      <strong>{currentUser.name}</strong>
                      <span className="muted small">{currentUser.email}</span>
                      <span className="profile-role">{currentUser.role}</span>
                    </div>
                  </div>
                  <div className="profile-pop-meta">
                    <div><span>Department</span><strong>{currentUser.department}</strong></div>
                    <div><span>Authorised scope</span><strong>{currentUser.scope}</strong></div>
                    <div><span>Last sign-in</span><strong>{currentUser.lastLogin}</strong></div>
                  </div>
                  <div className="profile-pop-items">
                    <button type="button" role="menuitem" onClick={() => navigate('/user-management')}><Icon name="user" size={16} />My access</button>
                    <button type="button" role="menuitem" onClick={() => navigate('/settings')}><Icon name="settings" size={16} />Settings</button>
                    <button type="button" role="menuitem" onClick={() => navigate('/audit-log')}><Icon name="activity" size={16} />Activity log</button>
                    <button type="button" role="menuitem" onClick={() => navigate('/documents')}><Icon name="folder" size={16} />Documents</button>
                  </div>
                  <button type="button" className="profile-pop-signout" onClick={() => { setProfileOpen(false); setLogoutOpen(true) }}>
                    <Icon name="log-out" size={16} />Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main id="main-content" className="page-wrap" tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <Modal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        title="Log out of TMS"
        icon="log-out"
        size="sm"
        footer={
          <>
            <SecondaryButton onClick={() => setLogoutOpen(false)}>Stay signed in</SecondaryButton>
            <DangerButton
              onClick={() => {
                setLogoutOpen(false)
                addAudit('Authentication', 'Sign out', 'SESSION-8841', 'HR Admin ended the TMS session from the application shell.')
                notify('Demo session ended. Authentication is not connected in this prototype.', { tone: 'info' })
                navigate('/')
              }}
            >Log out</DangerButton>
          </>
        }
      >
        <p className="modal-text">This prototype does not include a connected sign-in screen, so ending the demo session returns you to the dashboard. Unsaved form entries on the current page will be discarded.</p>
      </Modal>
    </div>
  )
}
