import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Badge, Button, Card, CardHeader, Field, Fieldset, FormActions, KeyValue, Notice, PageHeader, PrimaryButton, SelectInput, Switch, TextInput, downloadFile,
} from '../components/UI'
import { useApp } from '../context/AppContext'
import { ROLE_PERMISSIONS } from '../context/AppContext'

const DEFAULT_PREFS = { language: 'English (Malaysia)', density: 'comfortable', sidebarCollapsed: false, emailDigest: true, taskAlerts: true, attendanceAlerts: false, weeklyReport: true }
const PREFS_KEY = 'tms-demo-preferences'

export default function Settings() {
  const navigate = useNavigate()
  const { currentUser, updateCurrentUser, resetDemoData, addAudit, notify, confirm } = useApp()
  const [profile, setProfile] = useState({ name: currentUser.name, email: currentUser.email, division: currentUser.division || '', department: currentUser.department, role: currentUser.role, scope: currentUser.scope })
  const [prefs, setPrefs] = useState(() => {
    try {
      return { ...DEFAULT_PREFS, ...JSON.parse(window.localStorage.getItem(PREFS_KEY) || '{}') }
    } catch {
      return DEFAULT_PREFS
    }
  })
  const [saved, setSaved] = useState(false)

  const update = (key, value) => { setProfile(current => ({ ...current, [key]: value })); setSaved(false) }
  const toggle = key => { setPrefs(current => ({ ...current, [key]: !current[key] })); setSaved(false) }

  const saveProfile = event => {
    event.preventDefault()
    if (!profile.name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(profile.email)) {
      notify('Enter a name and a valid work email before saving.', { tone: 'error' })
      return
    }
    updateCurrentUser(profile)
    addAudit('Settings', 'Updated user profile', currentUser.id, 'Profile details updated from Settings.')
    notify('Profile settings saved')
    setSaved(true)
  }

  const savePreferences = () => {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
    addAudit('Settings', 'Updated interface preferences', currentUser.id, 'Interface and notification preferences saved.')
    notify('Preferences saved')
    setSaved(true)
  }

  const resetData = async () => {
    const confirmed = await confirm({
      title: 'Reset demonstration data?',
      message: 'This reloads the seeded dataset and clears local changes. This action cannot be undone.',
      confirmLabel: 'Reset data',
      tone: 'danger',
    })
    if (confirmed) {
      resetDemoData()
      window.localStorage.removeItem(PREFS_KEY)
      addAudit('Settings', 'Reset demonstration data', currentUser.id, 'Dataset reset to seeded records.')
      notify('Demonstration data reset', { tone: 'info' })
      navigate('/')
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Settings"
        description="User profile, interface preferences and workspace configuration."
        actions={<>
          {saved && <Badge tone="success">Saved</Badge>}
          <Button icon="download" onClick={() => {
            downloadFile('tms-settings.json', JSON.stringify({ profile, preferences: prefs }, null, 2), 'application/json;charset=utf-8')
            notify('Settings exported', { tone: 'info' })
          }}>Export</Button>
        </>}
      />

      <div className="grid-2-1">
        <div style={{ display: 'grid', gap: 18 }}>
          <Card id="settings-profile">
            <CardHeader title="User profile" description="Identity and role used across the Trainee Management System." icon="user" actions={<Badge>Administrator</Badge>} />
            <form className="form-grid" onSubmit={saveProfile} style={{ gap: 18 }} noValidate>
              <Field label="Full name" required htmlFor="s-name">
                <TextInput id="s-name" value={profile.name} onChange={event => update('name', event.target.value)} required />
              </Field>
              <Field label="Work email" required htmlFor="s-email">
                <TextInput id="s-email" type="email" value={profile.email} onChange={event => update('email', event.target.value)} required />
              </Field>
              <Field label="Role" htmlFor="s-role">
                <SelectInput id="s-role" value={profile.role} onChange={event => update('role', event.target.value)}>
                  {Object.keys(ROLE_PERMISSIONS).map(role => <option key={role}>{role}</option>)}
                </SelectInput>
              </Field>
              <Field label="Division" htmlFor="s-division">
                <TextInput id="s-division" value={profile.division} onChange={event => update('division', event.target.value)} />
              </Field>
              <Field label="Department" htmlFor="s-department">
                <TextInput id="s-department" value={profile.department} onChange={event => update('department', event.target.value)} />
              </Field>
              <Field label="Data scope" htmlFor="s-scope">
                <TextInput id="s-scope" value={profile.scope} onChange={event => update('scope', event.target.value)} />
              </Field>
              <FormActions>
                <PrimaryButton type="submit" icon="save">Save changes</PrimaryButton>
                <Button type="button" onClick={() => { setProfile({ name: currentUser.name, email: currentUser.email, division: currentUser.division || '', department: currentUser.department, role: currentUser.role, scope: currentUser.scope }); setSaved(false) }}>Reset</Button>
              </FormActions>
            </form>
          </Card>

          <Card id="settings-preferences">
            <CardHeader title="Interface preferences" description="Language, density and notification delivery." icon="sliders" />
            <div style={{ display: 'grid', gap: 16 }}>
              <Field label="Language" htmlFor="s-language" hint="Only English is implemented in this prototype.">
                <SelectInput id="s-language" value={prefs.language} onChange={event => setPrefs(current => ({ ...current, language: event.target.value }))}>
                  <option>English (Malaysia)</option>
                  <option disabled>Bahasa Melayu — not implemented</option>
                  <option disabled>中文 — not implemented</option>
                  <option disabled>Tamil — not implemented</option>
                </SelectInput>
              </Field>
              <Field label="Interface density" htmlFor="s-density" hint="Additional density modes are not implemented in this prototype.">
                <SelectInput id="s-density" value={prefs.density} onChange={event => setPrefs(current => ({ ...current, density: event.target.value }))}>
                  <option value="comfortable">Comfortable</option>
                  <option value="compact" disabled>Compact — not implemented</option>
                  <option value="spacious" disabled>Spacious — not implemented</option>
                </SelectInput>
              </Field>
              <Fieldset legend="Notifications">
                <div style={{ display: 'grid', gap: 12 }}>
                  <div className="setting-row"><div><div className="setting-name">Email digest</div><div className="muted small">Daily summary of pending HR actions</div></div><Switch checked={prefs.emailDigest} onChange={() => toggle('emailDigest')} ariaLabel="Email digest" /></div>
                  <div className="setting-row"><div><div className="setting-name">Task alerts</div><div className="muted small">Notify when an assigned task changes status</div></div><Switch checked={prefs.taskAlerts} onChange={() => toggle('taskAlerts')} ariaLabel="Task alerts" /></div>
                  <div className="setting-row"><div><div className="setting-name">Attendance alerts</div><div className="muted small">Notify on late arrivals and absences</div></div><Switch checked={prefs.attendanceAlerts} onChange={() => toggle('attendanceAlerts')} ariaLabel="Attendance alerts" /></div>
                  <div className="setting-row"><div><div className="setting-name">Weekly report</div><div className="muted small">Executive summary every Monday</div></div><Switch checked={prefs.weeklyReport} onChange={() => toggle('weeklyReport')} ariaLabel="Weekly report" /></div>
                </div>
              </Fieldset>
              <FormActions>
                <PrimaryButton icon="save" onClick={savePreferences}>Save preferences</PrimaryButton>
              </FormActions>
            </div>
          </Card>
        </div>

        <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
          <Card>
            <CardHeader title="Session" description="Current signed-in context." icon="key" />
            {[
              { label: 'Name', value: profile.name },
              { label: 'Role', value: profile.role },
              { label: 'Division', value: profile.division },
              { label: 'Department', value: profile.department },
              { label: 'Data scope', value: profile.scope },
              { label: 'Language', value: prefs.language },
            ].map(item => <KeyValue key={item.label} label={item.label} value={item.value} />)}
          </Card>

          <Card>
            <CardHeader title="Workspace" description="Maintenance and data controls." icon="database" />
            <div style={{ display: 'grid', gap: 12 }}>
              <Button icon="refresh" onClick={() => notify('Workspace refreshed', { tone: 'info' })}>Refresh workspace</Button>
              <Button icon="printer" onClick={() => window.print()}>Print configuration</Button>
              <Button icon="trash" variant="danger" onClick={resetData}>Reset demonstration data</Button>
            </div>
          </Card>

          <Notice tone="info" title="Change control">
            Profile and preference changes are recorded in the audit log with your user ID and a local timestamp.
          </Notice>
        </div>
      </div>
    </>
  )
}
