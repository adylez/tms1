import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, EmptyState, PageHeader } from '../components/UI'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <>
      <PageHeader eyebrow="Navigation" title="Page not found" description="The page you are looking for does not exist or has been moved." />
      <Card>
        <EmptyState
          icon="alert-circle"
          title="404 — page not found"
          body="The link may be outdated or the route may have been renamed. Return to the dashboard to continue."
          action={<Button icon="dashboard" onClick={() => navigate('/')}>Back to dashboard</Button>}
        />
      </Card>
    </>
  )
}
