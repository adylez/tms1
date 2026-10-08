import React, { useMemo, useState } from 'react'
import {
  Card,
  SectionHeader,
  Badge,
  PrimaryButton,
  SecondaryButton,
  Field,
  TextArea
} from '../components/UI'


const QUIZ = {
  title: 'Training Knowledge Quiz',
  description: 'Assess your understanding of the trainee programme, responsibilities and workplace expectations.',
  due: '20 Oct',
  passingMark: 60,
  maxAttempts: 2,
  duration: '15 min',
  questionCount: 5,
}

const QUESTIONS = [
  {
    id: 1,
    type: 'Long answer',
    title: 'Describe one important responsibility of a trainee during the training period.',
    hint: 'Give a concise answer and include an example where relevant.',
  },
  {
    id: 2,
    type: 'Long answer',
    title: 'How should a trainee respond when assigned a task they do not fully understand?',
    hint: 'Consider communication, clarification and accountability.',
  },
  {
    id: 3,
    type: 'Long answer',
    title: 'Why is confidentiality important during the training period?',
    hint: 'Think about company information, customer data and professional conduct.',
  },
  {
    id: 4,
    type: 'Long answer',
    title: 'Give one example of professional workplace behaviour expected from a trainee.',
    hint: 'You may refer to punctuality, communication, teamwork or responsibility.',
  },
  {
    id: 5,
    type: 'Long answer',
    title: 'What is one key learning outcome you hope to achieve from this training programme?',
    hint: 'Explain the outcome and why it matters to your development.',
  },
]

const PREVIOUS_ATTEMPTS = [
  {
    title: 'Orientation Quiz',
    meta: 'Completed 08 Oct 2026',
    score: '84%',
    
    tone: 'success',
  },
  {
    title: 'Policy Quiz',
    meta: 'Completed 02 Oct 2026 · Feedback available',
    score: '76%',
    
    tone: 'success',
  },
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

  const icons = {
    quiz: (
      <>
        <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 4V2M12 22v-2M4 12H2M22 12h-2" />
      </>
    ),
    attempts: (
      <>
        <path d="M8 6h11v13H8z" />
        <path d="M5 3h11v3M5 3v13h3" />
      </>
    ),
    arrow: <path d="m9 18 6-6-6-6" />,
    back: <path d="m15 18-6-6 6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5M12 7v5l3 2" />
      </>
    ),
    save: (
      <>
        <path d="M5 4h12l2 2v14H5z" />
        <path d="M8 4v5h8V4M8 15h8" />
      </>
    ),
  }

  return <svg {...common}>{icons[name]}</svg>
}

function MetaItem({ icon, label, value }) {
  return (
    <div className="qa-meta-item">
      <span className="qa-meta-icon"><Icon name={icon} size={17} /></span>
      <span>
        <small>{label}</small>
        <strong>{value}</strong>
      </span>
    </div>
  )
}

export default function Quiz() {
  const [attempt, setAttempt] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(''))

  const currentQuestion = QUESTIONS[questionIndex]
  const answeredCount = useMemo(
    () => answers.filter(answer => answer.trim().length > 0).length,
    [answers]
  )
  const progress = Math.round(((questionIndex + 1) / QUESTIONS.length) * 100)

  const updateAnswer = (value) => {
    setAnswers(prev => {
      const next = [...prev]
      next[questionIndex] = value
      return next
    })
  }

  const startQuiz = () => {
    setQuestionIndex(0)
    setAttempt(true)
  }

  const exitQuiz = () => setAttempt(false)

  if (attempt) {
    return (
      <div className="qa-page">
        <div className="qa-attempt-shell">
          <button type="button" className="qa-back-link" onClick={exitQuiz}>
            <Icon name="back" size={17} />
            Exit assessment
          </button>

          <div className="qa-attempt-header">
            <div>
              <div className="qa-eyebrow">Quiz assessment</div>
              <h1>{QUIZ.title}</h1>
              <p>{QUIZ.questionCount} questions · Passing mark {QUIZ.passingMark}% · {QUIZ.duration}</p>
            </div>

            <div className="qa-answer-status">
              <strong>{answeredCount}/{QUESTIONS.length}</strong>
              <span>answered</span>
            </div>
          </div>

          <Card>
            <div className="qa-progress-strip">
              <div className="qa-progress-copy">
                <span>Question {questionIndex + 1} of {QUESTIONS.length}</span>
                <strong>{progress}%</strong>
              </div>
              <div className="qa-progress-track">
                <span style={{ width: `${progress}%` }} />
              </div>

              <div className="qa-question-nav" aria-label="Quiz question navigation">
                {QUESTIONS.map((question, index) => {
                  const isAnswered = answers[index].trim().length > 0
                  const isCurrent = index === questionIndex

                  return (
                    <button
                      type="button"
                      key={question.id}
                      className={[
                        'qa-question-dot',
                        isCurrent ? 'is-current' : '',
                        isAnswered ? 'is-answered' : ''
                      ].filter(Boolean).join(' ')}
                      onClick={() => setQuestionIndex(index)}
                      aria-label={`Go to question ${index + 1}${isAnswered ? ', answered' : ''}`}
                    >
                      {isAnswered && !isCurrent ? <Icon name="check" size={13} /> : index + 1}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="qa-question-panel">
              <div className="qa-question-meta">
                <Badge tone="info">{currentQuestion.type}</Badge>
                <span>Question {questionIndex + 1}</span>
              </div>

              <h2>{currentQuestion.title}</h2>

              <div className="qa-hint">
                <Icon name="info" size={17} />
                <span>{currentQuestion.hint}</span>
              </div>

              <Field label="Your answer">
                <TextArea
                  rows="8"
                  value={answers[questionIndex]}
                  onChange={(e) => updateAnswer(e.target.value)}
                  placeholder="Type your answer here..."
                />
              </Field>

              <div className="qa-save-status">
                <Icon name="save" size={15} />
                <span>Answer saved in this session</span>
              </div>
            </div>

            <div className="qa-attempt-actions">
              <SecondaryButton
                disabled={questionIndex === 0}
                onClick={() => setQuestionIndex(index => Math.max(0, index - 1))}
              >
                Previous
              </SecondaryButton>

              <div className="qa-attempt-actions-right">
                {questionIndex < QUESTIONS.length - 1 ? (
                  <PrimaryButton
                    onClick={() => setQuestionIndex(index => Math.min(QUESTIONS.length - 1, index + 1))}
                  >
                    Next question
                  </PrimaryButton>
                ) : (
                  <PrimaryButton onClick={exitQuiz}>
                    Submit quiz
                  </PrimaryButton>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="qa-page">
      

      <section className="qa-summary-grid">
        <div className="qa-summary-card">
          <span className="qa-summary-icon">
            <Icon name="quiz" size={20} />
          </span>
          <span className="dashboard-action-copy">
            <small>Available</small>
            <strong>1 quiz</strong>
          </span>
        </div>

        <div className="qa-summary-card">
          <span className="qa-summary-icon">
            <Icon name="history" size={20} />
          </span>
          <span className= "dashboard-action-copy">
            <small>Completed</small>
            <strong>2 quizzes</strong>
          </span>
        </div>

        <div className="qa-summary-card">
          <span className="qa-summary-icon">
            <Icon name="target" size={20} />
          </span>
          <span className= "dashboard-action-copy">
            <small>Pass rate</small>
            <strong>100%</strong>
          </span>
        </div>
      </section>

      <div className="qa-dashboard-grid">
        <Card>
          <SectionHeader
            title="Available quiz"
            description="Complete the assessment before the due date."
          />

          <article className="qa-available-card">
            <div className="qa-available-top">
              <div className="qa-quiz-icon">
                <Icon name="quiz" size={24} />
              </div>

              <div className="qa-available-copy">
                <div className="qa-title-row">
                  <h2>{QUIZ.title}</h2>
                  <Badge tone="info">Available</Badge>
                </div>
                <p>{QUIZ.description}</p>
              </div>
            </div>

            <div className="qa-meta-grid">
              <MetaItem icon="clock" label="Due date" value={QUIZ.due} />
              <MetaItem icon="target" label="Passing mark" value={`${QUIZ.passingMark}%`} />
              <MetaItem icon="attempts" label="Attempts" value={`0 / ${QUIZ.maxAttempts}`} />
              <MetaItem icon="quiz" label="Questions" value={`${QUIZ.questionCount}`} />
            </div>

            <div className="qa-callout">
              <Icon name="info" size={18} />
              <div>
                <strong>Before you start</strong>
                <span>Allow approximately {QUIZ.duration}. Your attempt is counted only when the quiz is submitted.</span>
              </div>
            </div>

            <div className="qa-start-row">
              <div>
                <strong>Ready to begin?</strong>
                <span>You can move between questions before submitting.</span>
              </div>
              <PrimaryButton onClick={startQuiz}>Start quiz</PrimaryButton>
            </div>
          </article>
        </Card>

        <Card>
          <SectionHeader
            title="Previous attempts"
            description="Review your completed assessments and results."
          />

          <div className="qa-history-list">
            {PREVIOUS_ATTEMPTS.map((item) => (
              <button type="button" className="qa-history-row" key={item.title}>
                <span className="qa-history-icon">
                  <Icon name="check" size={17} />
                </span>

                <span className="qa-history-copy">
                  <strong>{item.title}</strong>
                  <small>{item.meta}</small>
                </span>

                <span className="qa-history-result">
                  <strong>{item.score}</strong>
                  
                </span>

                <Icon name="arrow" size={16} />
              </button>
            ))}
          </div>

          <div className="qa-history-footer">
            <span>2 completed assessments</span>
            <SecondaryButton>View all results</SecondaryButton>
          </div>
        </Card>
      </div>
    </div>
  )
}
