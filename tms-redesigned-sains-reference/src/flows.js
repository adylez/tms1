export const onboardingFlow = [
  { label: 'Candidate imported / shortlisted', owner: 'jobs@sains / HR Admin' },
  { label: 'Review trainee information', owner: 'HR Admin' },
  { label: 'Assign department & Section Head', owner: 'HR Admin' },
  { label: 'Placement decision', owner: 'Section Head' },
  { label: 'Review & finalise offer letter', owner: 'HR Admin' },
  { label: 'Send offer letter to CTD Director', owner: 'HR Admin' },
  { label: 'Sign offer letter & automatic send to trainee', owner: 'CTD Director / DSign → TMS' },
  { label: 'Record trainee response', owner: 'HR Admin / Trainee' },
  { label: 'Prepare & send onboarding documents', owner: 'HR Admin' },
  { label: 'Conduct orientation & update profile', owner: 'Trainee / HR Admin / SUMS' },
  { label: 'Onboarding closed', owner: 'TMS' },
]

export const attendanceFlow = [
  { label: 'Request monthly attendance records', owner: 'TMS' },
  { label: 'Provide attendance records', owner: 'BSMS / eTagMe' },
  { label: 'Check completeness', owner: 'TMS' },
  { label: 'Generate monthly summary', owner: 'TMS' },
  { label: 'Notify Supervisor', owner: 'TMS' },
  { label: 'Review & confirm attendance', owner: 'Supervisor' },
  { label: 'Record attendance as Verified', owner: 'TMS' },
  { label: 'Available to downstream processes', owner: 'TMS' },
]

export const leaveFlow = [
  { label: 'Open My Leave & select leave type', owner: 'Trainee / TMS' },
  { label: 'Enter leave details & supporting documents', owner: 'Trainee' },
  { label: 'Calculate days / check balance', owner: 'TMS' },
  { label: 'Submit application', owner: 'Trainee' },
  { label: 'Route to selected approver', owner: 'TMS' },
  { label: 'Approve or reject', owner: 'Supervisor / Delegate' },
  { label: 'Notify trainee', owner: 'TMS' },
  { label: 'Send approved leave to BSMS', owner: 'TMS / BSMS' },
]

export const claimFlow = [
  { label: 'Create & submit claim items', owner: 'Trainee' },
  { label: 'Validate claim rules & eligible amount', owner: 'TMS' },
  { label: 'HR review where required', owner: 'HR Admin' },
  { label: 'Supervisor decision', owner: 'Supervisor' },
  { label: 'Director decision', owner: 'Director' },
  { label: 'Update status & notify trainee', owner: 'TMS' },
]

export const allowanceFlow = [
  { label: 'Cut-off & calculate monthly allowance', owner: 'TMS' },
  { label: 'Notify HR Admin', owner: 'TMS' },
  { label: 'Edit monthly financial & attendance', owner: 'HR Admin' },
  { label: 'Finalise monthly financial & attendance', owner: 'HR Admin' },
  { label: 'Review full monthly allowance list', owner: 'HR Admin' },
  { label: 'Request payment batch export', owner: 'HR Admin' },
  { label: 'Generate / download export file', owner: 'TMS / HR Admin' },
  { label: 'Send finalised list to CTD Director', owner: 'HR Admin' },
  { label: 'Approve / reject finalised list', owner: 'CTD Director' },
  { label: 'Confirm approval & release to Finance', owner: 'HR Admin' },
  { label: 'Process payment & update TMS', owner: 'Finance' },
  { label: 'Mark Paid & publish payslips', owner: 'TMS' },
]

export const currentAllowanceFlow = [
  { label: 'Trainee requests current estimate', owner: 'Trainee' },
  { label: 'Retrieve latest attendance & trainee category', owner: 'TMS / BSMS' },
  { label: 'Retrieve effective-dated allowance rules', owner: 'TMS' },
  { label: 'Calculate gross / proration', owner: 'TMS' },
  { label: 'Apply EPF, SOCSO, EIS & deductions', owner: 'TMS' },
  { label: 'Calculate estimated net & daily breakdown', owner: 'TMS' },
  { label: 'Display estimate to trainee', owner: 'TMS' },
]

export const trainingPeriodFlow = [
  { label: 'Submit training-period change request', owner: 'Trainee' },
  { label: 'Validate request & documents', owner: 'TMS' },
  { label: 'Supervisor decision', owner: 'Supervisor' },
  { label: 'Notify HR of approved request', owner: 'TMS' },
  { label: 'Review approved change details', owner: 'HR Admin' },
  { label: 'Confirm HR processing', owner: 'HR Admin' },
  { label: 'Update dates, history & notifications', owner: 'TMS' },
]

export const performanceFlow = [
  { label: 'Create assessment near training end', owner: 'TMS' },
  { label: 'Complete self-assessment', owner: 'Trainee' },
  { label: 'Calculate self score', owner: 'TMS' },
  { label: 'Review objectives, evidence & quiz results', owner: 'Supervisor' },
  { label: 'Prepare ratings & feedback', owner: 'Supervisor' },
  { label: 'Validate / calculate Supervisor score', owner: 'TMS' },
  { label: 'Confirm official assessment', owner: 'Supervisor' },
  { label: 'Finalise & release result', owner: 'TMS' },
]

export const quizFlow = [
  { label: 'Review learning needs / select trainees', owner: 'Supervisor' },
  { label: 'Create or duplicate quiz', owner: 'Supervisor / TMS' },
  { label: 'Validate questions, dates & settings', owner: 'TMS' },
  { label: 'Save draft or publish', owner: 'Supervisor / TMS' },
  { label: 'Schedule & notify trainee', owner: 'TMS' },
  { label: 'Complete & submit quiz', owner: 'Trainee' },
  { label: 'Auto-score objective answers', owner: 'TMS' },
  { label: 'Manual marking & feedback', owner: 'Supervisor' },
  { label: 'Confirm result / authorise retake', owner: 'Supervisor' },
  { label: 'Release result & feedback', owner: 'TMS' },
]

export const offboardingFlow = [
  { label: 'Initiate offboarding & checklist', owner: 'TMS' },
  { label: 'Complete handover / property / exit documents', owner: 'Trainee' },
  { label: 'Verify handover & clearance', owner: 'Supervisor' },
  { label: 'Review system accounts & access checklist', owner: 'HR Admin' },
  { label: 'Review / edit final allowance information', owner: 'HR Admin' },
  { label: 'Verify / approve final allowance list', owner: 'CTD Director' },
  { label: 'Release payment to Finance', owner: 'HR Admin / Finance' },
  { label: 'Review, approve & issue completion certificate', owner: 'HR Admin / DSign' },
  { label: 'Record details in TMS & update SUMS', owner: 'HR Admin' },
  { label: 'Close lifecycle & notify parties', owner: 'TMS' },
]
