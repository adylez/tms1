import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ActivityLog from './pages/ActivityLog'
import Profile from './pages/Profile'
import Attendance from './pages/Attendance'
import Leave from './pages/Leave'
import Allowance from './pages/Allowance'
import Claims from './pages/Claims'
import TrainingPeriod from './pages/TrainingPeriod'
import Performance from './pages/Performance'
import Quiz from './pages/Quiz'
import Offboarding from './pages/Offboarding'
import Documents from './pages/Documents'
import Notifications from './pages/Notifications'
import { personas } from './mockData'

export default function App() {
  const [personaKey, setPersonaKey] = useState('protege')
  const persona = personas[personaKey]

  return (
    <Routes>
      <Route element={<Layout personaKey={personaKey} setPersonaKey={setPersonaKey} persona={persona} />}>
        <Route index element={<Dashboard persona={persona} />} />
        <Route path="activity" element={<ActivityLog persona={persona} />} />
        <Route path="profile" element={<Profile persona={persona} />} />
        <Route path="attendance" element={<Attendance persona={persona} />} />
        <Route path="leave" element={<Leave persona={persona} />} />
        <Route path="allowance" element={<Allowance persona={persona} />} />
        <Route path="claims" element={<Claims persona={persona} />} />
        <Route path="training-period" element={<TrainingPeriod persona={persona} />} />
        <Route path="performance" element={<Performance persona={persona} />} />
        <Route path="quiz" element={<Quiz persona={persona} />} />
        <Route path="offboarding" element={<Offboarding persona={persona} />} />
        <Route path="documents" element={<Documents persona={persona} />} />
        <Route path="notifications" element={<Notifications persona={persona} />} />
      </Route>
    </Routes>
  )
}
