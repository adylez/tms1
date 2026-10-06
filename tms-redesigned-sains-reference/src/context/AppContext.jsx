import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { initialAuditLogs, initialUsers, notifications as seedNotifications } from '../mockData'
import { ConfirmDialog, Toast } from '../components/UI'

const AppContext = createContext(null)

const nowLabel = () => new Date().toLocaleString('en-MY', {
  day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
})

export const ROLE_PERMISSIONS = {
  'HR Admin': ['dashboard:view', 'trainees:manage', 'attendance:view', 'allowance:manage', 'documents:view', 'reports:view', 'users:manage'],
  Supervisor: ['dashboard:view', 'trainees:view', 'attendance:view', 'tasks:manage', 'assessments:manage'],
  Trainee: ['dashboard:view', 'tasks:view', 'attendance:view'],
  Finance: ['dashboard:view', 'allowance:view', 'reports:view'],
  'Section Head': ['dashboard:view', 'trainees:view', 'attendance:view', 'reports:view'],
  'CTD Director': ['dashboard:view', 'reports:view', 'allowance:view'],
  'System Administrator': ['dashboard:view', 'users:manage', 'audit:view'],
}

export const currentUser = {
  id: 'USR-001',
  name: 'Emily Lim',
  initials: 'EL',
  title: 'HR Administrator',
  role: 'HR Admin',
  division: 'Corporate Transformation & Talent Development',
  department: 'Talent Development',
  scope: 'All authorised trainees',
  email: 'emily.lim@sains.com.my',
  lastLogin: '02 Oct 2026, 08:14 AM',
  permissions: ROLE_PERMISSIONS['HR Admin'],
}

export function AppProvider({ children }) {
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs)
  const [users, setUsers] = useState(initialUsers)
  const [notifications, setNotifications] = useState(seedNotifications)
  const [sessionUser, setSessionUser] = useState(currentUser)
  const [toast, setToast] = useState(null)
  const [confirmState, setConfirmState] = useState(null)
  const timerRef = useRef(null)

  const dismissToast = useCallback(() => {
    setToast(null)
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  const notify = useCallback((message, options = {}) => {
    const { tone = 'success', title, duration = 3200 } = typeof options === 'string' ? { tone: options } : options
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setToast({ tone, title, message: typeof message === 'string' ? message : undefined, id: Date.now() })
    if (duration) timerRef.current = window.setTimeout(() => setToast(null), duration)
  }, [])

  useEffect(() => () => { if (timerRef.current) window.clearTimeout(timerRef.current) }, [])

  const confirm = useCallback(options => new Promise(resolve => {
    setConfirmState(current => {
      current?.resolve?.(false)
      return { ...(typeof options === 'string' ? { message: options } : options), resolve }
    })
  }), [])

  const settleConfirm = useCallback(result => {
    setConfirmState(current => {
      current?.resolve?.(result)
      return null
    })
  }, [])

  const addAudit = useCallback((module, action, record, details, options = {}) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      time: nowLabel(),
      actor: options.actor || sessionUser.name,
      role: options.role || sessionUser.role,
      module,
      action,
      record,
      result: options.result || 'Success',
      details,
    }
    setAuditLogs(existing => [entry, ...existing])
    return entry
  }, [sessionUser])

  const pushNotification = useCallback((title, module = '/notifications', meta = 'Just now') => {
    setNotifications(existing => [{ title, meta, status: 'New', module }, ...existing])
  }, [])

  const markNotificationsRead = useCallback(() => {
    setNotifications(existing => existing.map(entry => ({ ...entry, status: 'Read' })))
  }, [])

  const updateCurrentUser = useCallback(changes => {
    setSessionUser(existing => {
      const next = { ...existing, ...changes }
      const initials = String(next.name || '').split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase()
      return { ...next, initials, permissions: ROLE_PERMISSIONS[next.role] || [] }
    })
  }, [])

  const resetDemoData = useCallback(() => {
    setAuditLogs(initialAuditLogs)
    setUsers(initialUsers)
    setNotifications(seedNotifications)
    setSessionUser(currentUser)
  }, [])

  const value = useMemo(() => ({
    auditLogs, setAuditLogs, users, setUsers, notifications,
    addAudit, pushNotification, markNotificationsRead, notify, dismissToast, toast, confirm,
    currentUser: sessionUser, updateCurrentUser, resetDemoData,
  }), [auditLogs, users, notifications, toast, notify, dismissToast, confirm, addAudit, pushNotification, markNotificationsRead, sessionUser, updateCurrentUser, resetDemoData])

  return (
    <AppContext.Provider value={value}>
      {children}
      <Toast toast={toast} onDismiss={dismissToast} />
      <ConfirmDialog
        open={!!confirmState}
        title={confirmState?.title || 'Confirm action'}
        message={confirmState?.message || 'This action cannot be undone.'}
        confirmLabel={confirmState?.confirmLabel || 'Confirm'}
        tone={confirmState?.tone || 'danger'}
        onConfirm={() => settleConfirm(true)}
        onCancel={() => settleConfirm(false)}
      />
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
