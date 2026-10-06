import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Onboarding from './pages/Onboarding'
import Trainees from './pages/Trainees'
import TraineeProfile from './pages/TraineeProfile'
import Departments from './pages/Departments'
import Supervisors from './pages/Supervisors'
import Attendance from './pages/Attendance'
import Tasks from './pages/Tasks'
import Assessments from './pages/Assessments'
import Performance from './pages/Performance'
import Quiz from './pages/Quiz'
import TrainingPrograms from './pages/TrainingPrograms'
import Leave from './pages/Leave'
import Claims from './pages/Claims'
import Allowance from './pages/Allowance'
import TrainingPeriod from './pages/TrainingPeriod'
import Offboarding from './pages/Offboarding'
import Documents from './pages/Documents'
import Reports from './pages/Reports'
import Notifications from './pages/Notifications'
import UserManagement from './pages/UserManagement'
import AuditLog from './pages/AuditLog'
import Settings from './pages/Settings'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="trainees" element={<Trainees />} />
        <Route path="trainees/:id" element={<TraineeProfile />} />
        <Route path="departments" element={<Departments />} />
        <Route path="supervisors" element={<Supervisors />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="assessments" element={<Assessments />} />
        <Route path="performance" element={<Performance />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="programs" element={<TrainingPrograms />} />
        <Route path="onboarding" element={<Onboarding />} />
        <Route path="training-period" element={<TrainingPeriod />} />
        <Route path="leave" element={<Leave />} />
        <Route path="claims" element={<Claims />} />
        <Route path="allowance" element={<Allowance />} />
        <Route path="offboarding" element={<Offboarding />} />
        <Route path="documents" element={<Documents />} />
        <Route path="reports" element={<Reports />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="user-management" element={<UserManagement />} />
        <Route path="audit-log" element={<AuditLog />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
