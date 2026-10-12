import React, { useState } from 'react'

import { Card, Badge, PrimaryButton, SecondaryButton, Field, TextInput, TextArea, Timeline } from '../components/UI'




const TASKS = [

  { id: 'handover', title: 'Job handover', description: 'Complete the structured handover document.' },

  { id: 'declaration', title: 'Exit Declaration', description: 'Declare all company properties and data access.' },

  { id: 'survey', title: 'Exit Survey', description: 'Provide feedback on your trainee experience.' },

  { id: 'termination', title: 'Exit Termination', description: 'Final confirmation of service termination.' },

]



const DECLARATION_SECTION_A = [

  'I have returned all Company property, including documents, devices, access card, and any other assets belonging to SAINS.',

  'I have submitted all outstanding claims (if any).',

  'I have settled all leave applications and fulfilled all employment-related obligations.',

  'I acknowledge and agree to the settlement of any monies owed to or by the Company.',

]



const DECLARATION_SECTION_B = [

  {

    title: 'Continuing Confidentiality Obligation',

    intro: 'I remain bound by a continuing duty of confidentiality and shall not disclose, use, exploit, or permit the use of any Confidential Information obtained during my employment, whether directly or indirectly, for personal benefit or for the benefit of any third party.'

  },

  {

    title: 'Return and Non-Retention of Information',

    intro: 'I confirm that:',

    points: [

      'I have returned all documents, records, files, and materials belonging to SAINS.',

      'I have permanently deleted all Company information from any personal devices, email accounts, and cloud storage.',

      'I do not retain any copies, extracts, summaries, or reproductions of Confidential Information in any form.'

    ]

  },

  {

    title: 'No Unauthorized Use Post-Employment',

    intro: 'I undertake that I shall not, at any time after my employment:',

    points: [

      'Use or disclose any Confidential Information, trade secrets, or proprietary information of SAINS.',

      'Replicate, reverse engineer, or reuse any systems, processes, methodologies, or materials developed during my employment.',

      'Use such information in any future employment, business, or engagement.'

    ]

  },

  {

    title: 'Intellectual Property Acknowledgement',

    intro: 'I acknowledge and agree that all Intellectual Property created, developed, or contributed to during my employment shall remain the sole and exclusive property of SAINS, and I shall have no ownership, rights, or claims over such Intellectual Property.'

  },

  {

    title: 'Legal and Regulatory Compliance',

    intro: 'I understand that my obligations are governed by applicable Malaysian laws, including but not limited to:',

    points: [

      'Official Secrets Act 1972;',

      'Personal Data Protection Act 2010 and the Personal Data Protection (Amendment) Act 2024 (Act A1727);',

      'Cyber Security Act 2024.'

    ],

    outro: 'I agree to comply with all applicable legal, regulatory, and Company requirements relating to confidentiality, data protection, and information security.'

  },

  {

    title: 'Legal Consequences of Breach',

    intro: 'I acknowledge that any breach of this Declaration:',

    points: [

      'Constitutes serious misconduct;',

      'May result in civil liability and/or criminal prosecution; and',

      'Entitles SAINS to pursue all available legal remedies, including injunctive relief, damages, or other actions without the need to prove actual loss.'

    ]

  }

]



const DECLARATION_SECTION_C = [

  'I confirm that no Company data is retained on any personal device, account, or storage medium.',

  'I confirm that all system, application, and physical access has been relinquished.',

  'I confirm that I will not use SAINS confidential information in any future employment or engagement.',

  'I acknowledge that my confidentiality and legal obligations continue after my employment ends.',

]



const SURVEY_REASONS = [

  'Better prospects/ pay',

  'Work-life balance',

  'Lack of career development',

  'Health concerns',

  'Conflict with superiors',

  'Pressure/ stress',

  'Conflict with colleagues',

  'Family circumstances',

  'Change of career path',

  'Further studies',

  'Retirement'

]



const RATING_OPTIONS = [

  { value: '4', label: 'Excellent (4)' },

  { value: '3', label: 'Good (3)' },

  { value: '2', label: 'Fair (2)' },

  { value: '1', label: 'Poor (1)' }

]



const SURVEY_JOB = [

  'Trainings provided to meet job expectations',

  'Workload delegation',

  'Freedom of ideas generation and adopted for improvement of processes and operations',

  'Learning and growth opportunities',

  'Effective utilisation of skills/expertise',

  'Advancement opportunities'

]



const SURVEY_SUPERVISOR = [

  'Clear communication on expectations',

  'Guidance and mentorship',

  'Provision of constant and regular feedback',

  'Acceptance of suggestions, opinions and concerns',

  'Recognition of accomplishments'

]



const SURVEY_COMPENSATION = [

  'Salary Package (Basic, Increment & Bonus)',

  'Healthcare and Dental Benefits',

  'Insurance Coverage',

  'Housing and Loan Assistance'

]



const SURVEY_COMPANY = [

  'Clear communication of company’s vision, mission and objectives',

  'Cross departments communication, collaboration and cooperation',

  'Consistent application of policies and procedures throughout the company',

  'Company culture encourage respect and safety for all employees',

  'Fair treatment of all employees'

]



const TERMINATION_CHECKLIST = [

  'Returned/Transferred all Company items/property including documentation.',

  'Duties are properly handed over to the supervisor or his/her designated representative. Please attach any additional sheets if required.',

  'Applied leave balances. (If applicable)',

  'Settled reimbursement of all monies owed by me to the Company. (If any)',

  'Submitted all outstanding claims for payment. (If any)'

]




function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  const paths = {
    handover: (
      <>
        <path d="M8 3h8l2 3v15H6V6l2-3Z" />
        <path d="M9 3v4h6V3" />
        <path d="M9 12h6M9 16h4" />
      </>
    ),
    declaration: (
      <>
        <path d="M7 3h8l3 3v15H7z" />
        <path d="M15 3v4h4" />
        <path d="m10 14 1.5 1.5L15 12" />
      </>
    ),
    survey: (
      <>
        <path d="M5 4h14v16H5z" />
        <path d="M8 8h8M8 12h5M8 16h7" />
      </>
    ),
    termination: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    lock: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    unlock: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 7.5-2" />
      </>
    ),
    arrow: <path d="m9 18 6-6-6-6" />,
    back: <path d="m15 18-6-6 6-6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
  }

  return <svg {...common}>{paths[name]}</svg>
}

function FormSection({ number, title, description, children, tone = 'default' }) {
  return (
    <section className={`ob-form-section ${tone === 'legal' ? 'ob-form-section--legal' : ''}`}>
      <div className="ob-section-heading">
        {number && <span className="ob-section-number">{number}</span>}
        <div>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
      </div>
      <div className="ob-section-body">{children}</div>
    </section>
  )
}

function ChecklistItem({ checked, onChange, children, compact = false }) {
  return (
    <label className={`ob-check-item ${compact ? 'ob-check-item--compact' : ''} ${checked ? 'is-checked' : ''}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="ob-custom-check" aria-hidden="true">
        {checked && <Icon name="check" size={14} />}
      </span>
      <span className="ob-check-copy">{children}</span>
    </label>
  )
}

function RatingGroup({ namePrefix, items, values, onRate }) {
  return (
    <div className="ob-rating-table">
      <div className="ob-rating-head" aria-hidden="true">
        <span>Criteria</span>
        {RATING_OPTIONS.map(option => (
          <span key={option.value}>{option.label.replace(/\s*\(\d\)/, '')}</span>
        ))}
      </div>

      {items.map((item, i) => (
        <div key={i} className="ob-rating-row">
          <div className="ob-rating-question">
            <span className="ob-rating-index">{i + 1}</span>
            <span>{item}</span>
          </div>

          <div className="ob-rating-options">
            {RATING_OPTIONS.map(option => {
              const selected = values[i] === option.value
              return (
                <label
                  key={option.value}
                  className={`ob-rating-choice ${selected ? 'is-selected' : ''}`}
                  title={option.label}
                >
                  <input
                    type="radio"
                    name={`${namePrefix}-${i}`}
                    value={option.value}
                    checked={selected}
                    onChange={() => onRate(i, option.value)}
                  />
                  <span className="ob-rating-mobile-label">{option.label.replace(/\s*\(\d\)/, '')}</span>
                  <span className="ob-rating-score">{option.value}</span>
                </label>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Offboarding({ persona }) {
  const [completedTasks, setCompletedTasks] = useState([])
  const [activeTask, setActiveTask] = useState(null)
  const [formData, setFormData] = useState({
    // Job handover
    employeeName: '',
    jobTitle: '',
    division: '',
    handoverDate: '',
    recipient: '',
    head: '',
    duties: '',
    projects: '',
    internalContacts: [{ name: '', role: '', contact: '' }],
    externalContacts: [{ name: '', org: '', role: '', contact: '' }],
    challenges: [{ desc: '', resolution: '' }],
    documents: [{ name: '', url: '' }],
    ktSessions: [{ date: '', topic: '' }],
    checklist: [false, false, false],
    notes: '',

    // Exit declaration
    declarationName: '',
    declarationNric: '',
    declarationMobile: '',
    declarationEmail: '',
    declarationAddress: '',
    declarationLastDutyDay: '',
    declarationLastEmploymentDay: '',
    declarationSectionA: [false, false, false, false],
    declarationSectionB: [false, false, false, false, false, false],
    declarationSectionC: [false, false, false, false],
    declarationAgree: false,
    declarationSignName: '',
    declarationSignDate: '',

    // Exit survey
    surveyName: '',
    surveyDateJoined: '',
    surveyPosition: '',
    surveyLastWorkingDay: '',
    surveyDivision: '',
    surveyReasons: [false, false, false, false, false, false, false, false, false, false, false, false],
    surveyReasonsOther: '',
    surveyJob: ['', '', '', '', '', ''],
    surveySupervisor: ['', '', '', '', ''],
    surveyCompensation: ['', '', '', '', ''],
    surveyCompany: ['', '', '', '', ''],
    surveyComments: '',

    // Exit termination
    terminationChecklist: [false, false, false, false, false],
    terminationConfirmed: false,
    terminationSignName: '',
    terminationSignDate: ''
  })

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleTableChange = (field, index, subField, value) => {
    const newList = [...formData[field]]
    newList[index] = { ...newList[index], [subField]: value }
    setFormData(prev => ({ ...prev, [field]: newList }))
  }

  const addRow = (field, template) => {
    setFormData(prev => ({ ...prev, [field]: [...prev[field], { ...template }] }))
  }

  const removeRow = (field, index) => {
    const newList = formData[field].filter((_, i) => i !== index)
    setFormData(prev => ({ ...prev, [field]: newList }))
  }

  const handleRatingChange = (field, index, value) => {
    setFormData(prev => {
      const next = [...prev[field]]
      next[index] = value
      return { ...prev, [field]: next }
    })
  }

  const handleSaveDraft = () => {
    setActiveTask(null)
  }

  const handleSubmit = () => {
    if (activeTask) {
      setCompletedTasks(prev => [...new Set([...prev, activeTask.id])])
      setActiveTask(null)
    }
  }

  const completedCount = completedTasks.length
  const progress = Math.round((completedCount / TASKS.length) * 100)
  const allDone = TASKS.every(t => completedTasks.includes(t.id))
  const activeIndex = activeTask ? TASKS.findIndex(t => t.id === activeTask.id) : -1

  const updateBooleanList = (field, index, checked) => {
    const next = [...formData[field]]
    next[index] = checked
    handleInputChange(field, next)
  }

  const renderTableRow = (field, row, i, columns) => (
    <div
      key={i}
      className="ob-dynamic-row"
      style={{ '--ob-columns': columns.length }}
    >
      {columns.map(col => (
        <input
          key={col.key}
          type={col.type || 'text'}
          placeholder={col.placeholder}
          value={row[col.key]}
          onChange={e => handleTableChange(field, i, col.key, e.target.value)}
          aria-label={col.placeholder}
        />
      ))}
      {formData[field].length > 1 && (
        <button
          type="button"
          className="ob-remove-row"
          onClick={() => removeRow(field, i)}
          aria-label={`Remove row ${i + 1}`}
          title="Remove row"
        >
          ×
        </button>
      )}
    </div>
  )

  if (activeTask) {
    return (
      <div className="ob-page">
        <div className="ob-form-shell">
          <button type="button" className="ob-back-link" onClick={() => setActiveTask(null)}>
            <Icon name="back" size={17} />
            Back to offboarding checklist
          </button>

          <div className="ob-form-hero">
            <div className="ob-task-icon ob-task-icon--large">
              <Icon name={activeTask.id} size={24} />
            </div>
            <div className="ob-form-hero-copy">
              <div className="ob-kicker">
                Step {activeIndex + 1} of {TASKS.length}
                {completedTasks.includes(activeTask.id) && <Badge tone="success">Submitted</Badge>}
              </div>
              <h1>{activeTask.title}</h1>
              <p>{activeTask.description}</p>
            </div>
          </div>

          <Card>
            <div className="ob-form-content">
              {activeTask.id === 'handover' && (
                <>
                  <FormSection
                    number="01"
                    title="General information"
                    description="Identify the employee, recipient and handover date."
                  >
                    <div className="ob-form-grid ob-form-grid--2">
                      <Field label="Employee Name"><TextInput value={formData.employeeName} onChange={e => handleInputChange('employeeName', e.target.value)} /></Field>
                      <Field label="Job Title"><TextInput value={formData.jobTitle} onChange={e => handleInputChange('jobTitle', e.target.value)} /></Field>
                      <Field label="Division / Section"><TextInput value={formData.division} onChange={e => handleInputChange('division', e.target.value)} /></Field>
                      <Field label="Date of Handover"><TextInput type="date" value={formData.handoverDate} onChange={e => handleInputChange('handoverDate', e.target.value)} /></Field>
                      <Field label="Handover Recipient"><TextInput value={formData.recipient} onChange={e => handleInputChange('recipient', e.target.value)} /></Field>
                      <Field label="Section Head / Director"><TextInput value={formData.head} onChange={e => handleInputChange('head', e.target.value)} /></Field>
                    </div>
                  </FormSection>

                  <FormSection
                    number="02"
                    title="Job responsibilities"
                    description="Capture the work that needs continuity after your departure."
                  >
                    <div className="ob-stack">
                      <Field label="Key Duties and Responsibilities"><TextArea rows={4} value={formData.duties} onChange={e => handleInputChange('duties', e.target.value)} /></Field>
                      <Field label="Current Projects / Tasks"><TextArea rows={4} value={formData.projects} onChange={e => handleInputChange('projects', e.target.value)} /></Field>
                    </div>
                  </FormSection>

                  <FormSection
                    number="03"
                    title="Important contacts"
                    description="List people the recipient may need to contact after handover."
                  >
                    <div className="ob-subsection">
                      <div className="ob-subsection-head">
                        <div>
                          <h4>Internal contacts</h4>
                          <p>SAINS colleagues or internal stakeholders.</p>
                        </div>
                        <button type="button" className="ob-add-btn" onClick={() => addRow('internalContacts', { name: '', role: '', contact: '' })}>+ Add contact</button>
                      </div>
                      <div className="ob-dynamic-table">
                        {formData.internalContacts.map((row, i) =>
                          renderTableRow('internalContacts', row, i, [
                            { key: 'name', placeholder: 'Name' },
                            { key: 'role', placeholder: 'Role' },
                            { key: 'contact', placeholder: 'Contact' },
                          ])
                        )}
                      </div>
                    </div>

                    <div className="ob-subsection">
                      <div className="ob-subsection-head">
                        <div>
                          <h4>External contacts</h4>
                          <p>Customers, partners, vendors or other external stakeholders.</p>
                        </div>
                        <button type="button" className="ob-add-btn" onClick={() => addRow('externalContacts', { name: '', org: '', role: '', contact: '' })}>+ Add contact</button>
                      </div>
                      <div className="ob-dynamic-table">
                        {formData.externalContacts.map((row, i) =>
                          renderTableRow('externalContacts', row, i, [
                            { key: 'name', placeholder: 'Name' },
                            { key: 'org', placeholder: 'Organisation' },
                            { key: 'role', placeholder: 'Role' },
                            { key: 'contact', placeholder: 'Contact' },
                          ])
                        )}
                      </div>
                    </div>
                  </FormSection>

                  <FormSection
                    number="04"
                    title="Ongoing issues"
                    description="Record unresolved items, dependencies and next actions."
                  >
                    <div className="ob-subsection-head">
                      <div>
                        <h4>Pending items</h4>
                        <p>Be specific enough for the next person to take action.</p>
                      </div>
                      <button type="button" className="ob-add-btn" onClick={() => addRow('challenges', { desc: '', resolution: '' })}>+ Add issue</button>
                    </div>
                    <div className="ob-dynamic-table">
                      {formData.challenges.map((row, i) =>
                        renderTableRow('challenges', row, i, [
                          { key: 'desc', placeholder: 'Project / task description' },
                          { key: 'resolution', placeholder: 'Pending resolution / next action' },
                        ])
                      )}
                    </div>
                  </FormSection>

                  <FormSection
                    number="05"
                    title="Documentation and resources"
                    description="Point the recipient to the documents and working files they will need."
                  >
                    <div className="ob-subsection-head">
                      <div>
                        <h4>Reference documents</h4>
                        <p>Add a filename and its shared location or URL.</p>
                      </div>
                      <button type="button" className="ob-add-btn" onClick={() => addRow('documents', { name: '', url: '' })}>+ Add document</button>
                    </div>
                    <div className="ob-dynamic-table">
                      {formData.documents.map((row, i) =>
                        renderTableRow('documents', row, i, [
                          { key: 'name', placeholder: 'Filename' },
                          { key: 'url', placeholder: 'Location / URL' },
                        ])
                      )}
                    </div>
                  </FormSection>

                  <FormSection
                    number="06"
                    title="Knowledge transfer sessions"
                    description="Record completed or planned knowledge-transfer sessions."
                  >
                    <div className="ob-subsection-head">
                      <div>
                        <h4>Sessions</h4>
                        <p>Capture the date and topic covered.</p>
                      </div>
                      <button type="button" className="ob-add-btn" onClick={() => addRow('ktSessions', { date: '', topic: '' })}>+ Add session</button>
                    </div>
                    <div className="ob-dynamic-table">
                      {formData.ktSessions.map((row, i) =>
                        renderTableRow('ktSessions', row, i, [
                          { key: 'date', placeholder: 'Session date', type: 'date' },
                          { key: 'topic', placeholder: 'Description / topics' },
                        ])
                      )}
                    </div>
                  </FormSection>

                  <FormSection
                    number="07"
                    title="Handover checklist"
                    description="Confirm the core handover controls before submission."
                  >
                    <div className="ob-check-grid">
                      {['Handover documents submitted', 'Company assets returned', 'Credentials revoked'].map((label, i) => (
                        <ChecklistItem
                          key={label}
                          checked={formData.checklist[i]}
                          onChange={e => updateBooleanList('checklist', i, e.target.checked)}
                          compact
                        >
                          {label}
                        </ChecklistItem>
                      ))}
                    </div>
                  </FormSection>

                  <FormSection
                    number="08"
                    title="Additional notes"
                    description="Add anything else the recipient or reviewer should know."
                  >
                    <TextArea rows={5} value={formData.notes} onChange={e => handleInputChange('notes', e.target.value)} />
                  </FormSection>
                </>
              )}

              {activeTask.id === 'declaration' && (
                <>
                  <div className="ob-notice">
                    <Icon name="info" size={19} />
                    <div>
                      <strong>Read each declaration carefully before confirming it.</strong>
                      <span>Your acknowledgement covers confidentiality, company information, intellectual property and post-employment obligations.</span>
                    </div>
                  </div>

                  <FormSection
                    number="01"
                    title="Employee details"
                    description="Provide the details used for the exit declaration record."
                  >
                    <div className="ob-form-grid ob-form-grid--2">
                      <Field label="Name"><TextInput value={formData.declarationName} onChange={e => handleInputChange('declarationName', e.target.value)} /></Field>
                      <Field label="NRIC No."><TextInput value={formData.declarationNric} onChange={e => handleInputChange('declarationNric', e.target.value)} /></Field>
                      <Field label="Mobile Phone No."><TextInput value={formData.declarationMobile} onChange={e => handleInputChange('declarationMobile', e.target.value)} /></Field>
                      <Field label="Email Address"><TextInput type="email" value={formData.declarationEmail} onChange={e => handleInputChange('declarationEmail', e.target.value)} /></Field>
                      <Field label="Current Address"><TextInput value={formData.declarationAddress} onChange={e => handleInputChange('declarationAddress', e.target.value)} /></Field>
                      <Field label="Last Day of Duty"><TextInput type="date" value={formData.declarationLastDutyDay} onChange={e => handleInputChange('declarationLastDutyDay', e.target.value)} /></Field>
                      <Field label="Last Day of Employment"><TextInput type="date" value={formData.declarationLastEmploymentDay} onChange={e => handleInputChange('declarationLastEmploymentDay', e.target.value)} /></Field>
                    </div>
                  </FormSection>

                  <FormSection
                    number="02"
                    title="Exit confirmation"
                    description="Confirm that employment-related administrative obligations have been completed."
                  >
                    <div className="ob-check-list">
                      {DECLARATION_SECTION_A.map((label, i) => (
                        <ChecklistItem
                          key={i}
                          checked={formData.declarationSectionA[i]}
                          onChange={e => updateBooleanList('declarationSectionA', i, e.target.checked)}
                        >
                          {label}
                        </ChecklistItem>
                      ))}
                    </div>
                  </FormSection>

                  <FormSection
                    number="03"
                    title="Confidentiality, intellectual property and data declaration"
                    description="Acknowledge each clause individually."
                    tone="legal"
                  >
                    <div className="ob-legal-list">
                      {DECLARATION_SECTION_B.map((clause, i) => (
                        <ChecklistItem
                          key={i}
                          checked={formData.declarationSectionB[i]}
                          onChange={e => updateBooleanList('declarationSectionB', i, e.target.checked)}
                        >
                          <span className="ob-legal-copy">
                            <strong>{i + 1}. {clause.title}</strong>
                            <span>{clause.intro}</span>
                            {clause.points && (
                              <ul>
                                {clause.points.map((point, j) => <li key={j}>{point}</li>)}
                              </ul>
                            )}
                            {clause.outro && <span>{clause.outro}</span>}
                          </span>
                        </ChecklistItem>
                      ))}
                    </div>
                  </FormSection>

                  <FormSection
                    number="04"
                    title="Final employee declaration"
                    description="Confirm that no company data, access or confidential information remains under your control."
                  >
                    <div className="ob-check-list">
                      {DECLARATION_SECTION_C.map((label, i) => (
                        <ChecklistItem
                          key={i}
                          checked={formData.declarationSectionC[i]}
                          onChange={e => updateBooleanList('declarationSectionC', i, e.target.checked)}
                        >
                          {label}
                        </ChecklistItem>
                      ))}
                    </div>
                  </FormSection>

                  <FormSection
                    number="05"
                    title="Employee acknowledgement"
                    description="Review the acknowledgement and sign off."
                    tone="legal"
                  >
                    <div className="ob-acknowledgement">
                      <p>I hereby declare that all information provided in this form is true, accurate, and complete. I fully understand and agree to comply with the obligations stated herein.</p>
                      <p>I further acknowledge that any breach of these obligations may result in legal proceedings and/or penalties in accordance with applicable laws.</p>
                      <div className="ob-pdpa">
                        <strong>Personal data notice</strong>
                        <span>
                          By signing this form, I hereby consent to Sarawak Information Systems Sdn. Bhd. (SAINS) Group of Companies collecting, processing and retaining my personal data for purposes related to employment cessation and administrative processing, in accordance with the Personal Data Protection Act 2010, the Personal Data Protection (Amendment) Act 2024 (Act A1727), and SAINS' Human Resources Privacy Notice.
                        </span>
                      </div>
                    </div>

                    <div className="ob-check-list ob-check-list--spaced">
                      <ChecklistItem
                        checked={formData.declarationAgree}
                        onChange={e => handleInputChange('declarationAgree', e.target.checked)}
                      >
                        <strong>I have read and agree to the obligations stated in Sections A to C and the personal data notice above.</strong>
                      </ChecklistItem>
                    </div>

                    <div className="ob-form-grid ob-form-grid--2 ob-signoff-grid">
                      <Field label="Name (Sign-off)"><TextInput value={formData.declarationSignName} onChange={e => handleInputChange('declarationSignName', e.target.value)} /></Field>
                      <Field label="Date"><TextInput type="date" value={formData.declarationSignDate} onChange={e => handleInputChange('declarationSignDate', e.target.value)} /></Field>
                    </div>
                  </FormSection>
                </>
              )}

              {activeTask.id === 'survey' && (
                <>
                  <div className="ob-notice ob-notice--neutral">
                    <Icon name="info" size={19} />
                    <div>
                      <strong>Your feedback is confidential.</strong>
                      <span>Responses are intended to support improvements to the trainee and employee experience.</span>
                    </div>
                  </div>

                  <FormSection
                    number="01"
                    title="Employee details"
                    description="Provide basic employment information for the exit survey."
                  >
                    <div className="ob-form-grid ob-form-grid--2">
                      <Field label="Name"><TextInput value={formData.surveyName} onChange={e => handleInputChange('surveyName', e.target.value)} /></Field>
                      <Field label="Date Joined"><TextInput type="date" value={formData.surveyDateJoined} onChange={e => handleInputChange('surveyDateJoined', e.target.value)} /></Field>
                      <Field label="Position"><TextInput value={formData.surveyPosition} onChange={e => handleInputChange('surveyPosition', e.target.value)} /></Field>
                      <Field label="Last Working Day"><TextInput type="date" value={formData.surveyLastWorkingDay} onChange={e => handleInputChange('surveyLastWorkingDay', e.target.value)} /></Field>
                      <Field label="Company Division / Section / Unit"><TextInput value={formData.surveyDivision} onChange={e => handleInputChange('surveyDivision', e.target.value)} /></Field>
                    </div>
                  </FormSection>

                  <FormSection
                    number="02"
                    title="Reason for leaving"
                    description="Select all factors that contributed to your decision."
                  >
                    <div className="ob-choice-grid">
                      {SURVEY_REASONS.map((reason, i) => (
                        <ChecklistItem
                          key={reason}
                          checked={formData.surveyReasons[i]}
                          onChange={e => updateBooleanList('surveyReasons', i, e.target.checked)}
                          compact
                        >
                          {reason}
                        </ChecklistItem>
                      ))}
                      <ChecklistItem
                        checked={formData.surveyReasons[11]}
                        onChange={e => updateBooleanList('surveyReasons', 11, e.target.checked)}
                        compact
                      >
                        Others
                      </ChecklistItem>
                    </div>
                    {formData.surveyReasons[11] && (
                      <div className="ob-other-field">
                        <Field label="Please specify">
                          <TextInput value={formData.surveyReasonsOther} onChange={e => handleInputChange('surveyReasonsOther', e.target.value)} placeholder="Tell us the other reason" />
                        </Field>
                      </div>
                    )}
                  </FormSection>

                  <FormSection
                    number="03"
                    title="Your job"
                    description="Rate each statement from Poor (1) to Excellent (4)."
                  >
                    <RatingGroup namePrefix="job" items={SURVEY_JOB} values={formData.surveyJob} onRate={(i, v) => handleRatingChange('surveyJob', i, v)} />
                  </FormSection>

                  <FormSection
                    number="04"
                    title="Direct supervisory authority"
                    description="Rate your experience with your direct supervisor."
                  >
                    <RatingGroup namePrefix="supervisor" items={SURVEY_SUPERVISOR} values={formData.surveySupervisor} onRate={(i, v) => handleRatingChange('surveySupervisor', i, v)} />
                  </FormSection>

                  <FormSection
                    number="05"
                    title="Compensation and benefits"
                    description="Rate the items that were applicable to you."
                  >
                    <RatingGroup namePrefix="compensation" items={SURVEY_COMPENSATION} values={formData.surveyCompensation} onRate={(i, v) => handleRatingChange('surveyCompensation', i, v)} />
                  </FormSection>

                  <FormSection
                    number="06"
                    title="Company experience"
                    description="Rate the company on the following areas."
                  >
                    <RatingGroup namePrefix="company" items={SURVEY_COMPANY} values={formData.surveyCompany} onRate={(i, v) => handleRatingChange('surveyCompany', i, v)} />
                  </FormSection>

                  <FormSection
                    number="07"
                    title="Further comments"
                    description="Share any additional feedback you would like HR to consider."
                  >
                    <TextArea rows={5} value={formData.surveyComments} onChange={e => handleInputChange('surveyComments', e.target.value)} />
                  </FormSection>
                </>
              )}

              {activeTask.id === 'termination' && (
                <>
                  <FormSection
                    number="01"
                    title="Termination checklist"
                    description="Confirm the final administrative items have been completed."
                  >
                    <div className="ob-check-list">
                      {TERMINATION_CHECKLIST.map((label, i) => (
                        <ChecklistItem
                          key={i}
                          checked={formData.terminationChecklist[i]}
                          onChange={e => updateBooleanList('terminationChecklist', i, e.target.checked)}
                        >
                          {label}
                        </ChecklistItem>
                      ))}
                    </div>
                  </FormSection>

                  <FormSection
                    number="02"
                    title="Final confirmation"
                    description="Confirm completion and sign off."
                  >
                    <ChecklistItem
                      checked={formData.terminationConfirmed}
                      onChange={e => handleInputChange('terminationConfirmed', e.target.checked)}
                    >
                      <strong>I have ensured that the above-mentioned items have been duly completed.</strong>
                    </ChecklistItem>

                    <div className="ob-form-grid ob-form-grid--2 ob-signoff-grid">
                      <Field label="Name (Sign-off)"><TextInput value={formData.terminationSignName} onChange={e => handleInputChange('terminationSignName', e.target.value)} /></Field>
                      <Field label="Date"><TextInput type="date" value={formData.terminationSignDate} onChange={e => handleInputChange('terminationSignDate', e.target.value)} /></Field>
                    </div>
                  </FormSection>
                </>
              )}
            </div>

            <div className="ob-form-actions">
              <div className="ob-form-actions-note">
                <span className="ob-status-dot" />
                Your entries remain available while this page is open.
              </div>
              <div className="ob-form-actions-buttons">
                <SecondaryButton onClick={handleSaveDraft}>Save & close</SecondaryButton>
                <PrimaryButton onClick={handleSubmit}>
                  {completedTasks.includes(activeTask.id) ? 'Update submission' : 'Submit document'}
                </PrimaryButton>
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="ob-page">
      <section className="ob-overview">
        

        <div className="ob-progress-card">
          <div className="ob-progress-top">
            <div>
              <strong>{completedCount} of {TASKS.length}</strong>
              <span>documents submitted</span>
            </div>
            <span className="ob-progress-percent">{progress}%</span>
          </div>
          <div className="ob-progress-track" aria-label={`${progress}% complete`}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <small>
            {allDone
              ? 'All required documents are complete. HR final processing can proceed.'
              : `${TASKS.length - completedCount} document${TASKS.length - completedCount === 1 ? '' : 's'} remaining.`}
          </small>
        </div>
      </section>

      <div className="ob-dashboard-grid">
        <Card>
          <div className="ob-card-heading">
            <div>
              <span className="ob-eyebrow">Required documents</span>
              <h2>Complete your checklist</h2>
              <p>Work through each item. You can reopen a submitted document if changes are needed.</p>
            </div>
          </div>

          <div className="ob-task-list">
            {TASKS.map((task, index) => {
              const isDone = completedTasks.includes(task.id)
              return (
                <button
                  type="button"
                  key={task.id}
                  className={`ob-task-row ${isDone ? 'is-done' : ''}`}
                  onClick={() => setActiveTask(task)}
                >
                  <span className="ob-task-step">{String(index + 1).padStart(2, '0')}</span>
                  <span className="ob-task-icon">
                    <Icon name={task.id} size={20} />
                  </span>
                  <span className="ob-task-copy">
                    <strong>{task.title}</strong>
                    <small>{task.description}</small>
                  </span>
                  <span className="ob-task-status">
                    {isDone ? <Badge tone="success">Submitted</Badge> : <Badge>Pending</Badge>}
                    <Icon name="arrow" size={17} />
                  </span>
                </button>
              )
            })}
            <SecondaryButton disabled={!allDone}>
                {allDone ? 'Download Letter' : 'Awaiting clearance'}
              </SecondaryButton>
          </div>
        </Card>

        <div className="ob-side-stack">
          <Card>
            <div className="ob-letter-card">
              <span className={`ob-letter-icon ${allDone ? 'is-ready' : ''}`}>
                <Icon name={allDone ? 'unlock' : 'lock'} size={22} />
              </span>

              <div>
                <span className="ob-eyebrow">Final document</span>
                <h2>Completion Letter</h2>
                <p>
                  {allDone
                    ? 'Your document checklist is complete. HR final processing is the next step.'
                    : 'The letter is issued after all required documents and clearance steps are completed.'}
                </p>
              </div>

              <Timeline steps={[
                { label: 'Mandatory clearance complete', state: allDone ? 'done' : 'pending' },
                { label: 'HR final processing', state: allDone ? 'active' : 'pending' },
                { label: 'Completion Letter prepared', state: 'pending' },
                { label: 'Authorised signing', state: 'pending' },
                { label: 'Completion Letter issued', state: 'pending' },
              ]} />

              
            </div>
            
          </Card>

          <div className="ob-help-card">
            <div className="ob-help-icon"><Icon name="info" size={19} /></div>
            <div>
              <strong>Before you submit</strong>
              <p>Check that names, dates, handover details and declarations are complete and accurate.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
