'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Analyzing, ErrorState } from '@/components/app/analyzing'
import { ChipGroup } from '@/components/app/form-bits'
import {
  APTITUDE_QUESTIONS,
  INTEREST_AREAS,
  WORK_STYLE_QUESTIONS,
  WORK_VALUES,
  type AptitudeCategory,
} from '@/lib/assessment-questions'
import { requestRecommendations } from '@/lib/ai-client'
import { logActivity, useAssessment, useProfile, useRecommendations } from '@/lib/store'
import type { Assessment } from '@/lib/schemas'
import { cn } from '@/lib/utils'

const STEPS = [
  { title: 'Interests', description: 'How much does each area appeal to you?' },
  { title: 'Work style', description: 'Pick the answer that feels most like you.' },
  { title: 'Aptitude', description: 'Quick reasoning questions — go with your best answer.' },
  { title: 'Values', description: 'Choose up to 3 things that matter most in your career.' },
]

const RATING_LABELS = ['Not for me', 'Slightly', 'Neutral', 'Interested', 'Love it']

function scoreAptitude(answers: Record<string, number>): Assessment['aptitude'] {
  const totals: Record<AptitudeCategory, { correct: number; total: number }> = {
    logical: { correct: 0, total: 0 },
    numerical: { correct: 0, total: 0 },
    verbal: { correct: 0, total: 0 },
    spatial: { correct: 0, total: 0 },
  }
  for (const q of APTITUDE_QUESTIONS) {
    totals[q.category].total += 1
    if (answers[q.id] === q.answer) totals[q.category].correct += 1
  }
  const pct = (c: AptitudeCategory) => Math.round((totals[c].correct / Math.max(1, totals[c].total)) * 100)
  return { logical: pct('logical'), numerical: pct('numerical'), verbal: pct('verbal'), spatial: pct('spatial') }
}

export function AssessmentWizard() {
  const router = useRouter()
  const { data: profile } = useProfile()
  const { save: saveAssessment } = useAssessment()
  const { save: saveRecs } = useRecommendations()

  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [interests, setInterests] = useState<Record<string, number>>({})
  const [workStyle, setWorkStyle] = useState<Record<string, string>>({})
  const [aptitude, setAptitude] = useState<Record<string, number>>({})
  const [values, setValues] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'error'>('idle')
  const [error, setError] = useState('')
  const [pending, setPending] = useState<Assessment | null>(null)

  const complete = [
    Object.keys(interests).length === INTEREST_AREAS.length,
    Object.keys(workStyle).length === WORK_STYLE_QUESTIONS.length,
    Object.keys(aptitude).length === APTITUDE_QUESTIONS.length,
    values.length > 0,
  ]
  const answered =
    Object.keys(interests).length + Object.keys(workStyle).length + Object.keys(aptitude).length + (values.length ? 1 : 0)
  const totalQuestions = INTEREST_AREAS.length + WORK_STYLE_QUESTIONS.length + APTITUDE_QUESTIONS.length + 1
  const progress = Math.round((answered / totalQuestions) * 100)

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1)
    setStep(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const analyze = async (assessment: Assessment) => {
    if (!profile) {
      toast.message('Assessment saved', { description: 'Complete your profile to generate recommendations.' })
      router.push('/profile')
      return
    }
    setStatus('analyzing')
    try {
      const recs = await requestRecommendations(profile, assessment)
      saveRecs(recs)
      logActivity('recommendations', `Generated ${recs.careers.length} career matches`)
      toast.success('Your career matches are ready')
      router.push('/recommendations')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  const submit = () => {
    const assessment: Assessment = {
      completedAt: new Date().toISOString(),
      interests,
      workStyle,
      aptitude: scoreAptitude(aptitude),
      values,
    }
    saveAssessment(assessment)
    logActivity('assessment', 'Completed AI career assessment')
    setPending(assessment)
    analyze(assessment)
  }

  if (status === 'analyzing') return <Analyzing />
  if (status === 'error' && pending)
    return <ErrorState message={error} onRetry={() => analyze(pending)} />

  return (
    <div className="flex flex-col gap-6">
      <div className="panel flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Step {step + 1} of {STEPS.length}
          </span>
          <span className="font-medium tabular-nums text-foreground">{progress}% complete</span>
        </div>
        <div
          className="h-1.5 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Assessment progress"
        >
          <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${progress}%` }} />
        </div>
        <ol className="grid grid-cols-4 gap-2">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === step ? 'step' : undefined}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors sm:text-sm',
                  i === step ? 'bg-primary/12 text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold',
                    complete[i] ? 'bg-highlight/20 text-highlight' : i === step ? 'bg-primary text-primary-foreground' : 'bg-secondary',
                  )}
                >
                  {complete[i] ? <Check className="size-3" aria-hidden="true" /> : i + 1}
                </span>
                <span className="hidden truncate sm:inline">{s.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.section
          key={step}
          custom={direction}
          initial={{ opacity: 0, x: direction * 32 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -32 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4"
          aria-labelledby="step-title"
        >
          <div className="flex flex-col gap-1">
            <h2 id="step-title" className="text-xl font-semibold text-foreground">
              {STEPS[step].title}
            </h2>
            <p className="text-sm text-muted-foreground">{STEPS[step].description}</p>
          </div>

          {step === 0 ? (
            <div className="grid gap-3 md:grid-cols-2">
              {INTEREST_AREAS.map((area) => (
                <fieldset key={area.id} className="panel flex flex-col gap-3 p-4">
                  <legend className="sr-only">{area.id}</legend>
                  <div>
                    <p className="text-sm font-medium text-foreground">{area.id}</p>
                    <p className="text-xs text-muted-foreground">{area.hint}</p>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {RATING_LABELS.map((label, i) => {
                      const value = i + 1
                      const selected = interests[area.id] === value
                      return (
                        <button
                          key={label}
                          type="button"
                          aria-pressed={selected}
                          aria-label={`${area.id}: ${label}`}
                          title={label}
                          onClick={() => setInterests((s) => ({ ...s, [area.id]: value }))}
                          className={cn(
                            'h-9 rounded-md border text-xs font-medium transition-colors',
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                          )}
                        >
                          {value}
                        </button>
                      )
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {interests[area.id] ? RATING_LABELS[interests[area.id] - 1] : '1 = Not for me, 5 = Love it'}
                  </p>
                </fieldset>
              ))}
            </div>
          ) : null}

          {step === 1 ? (
            <div className="flex flex-col gap-3">
              {WORK_STYLE_QUESTIONS.map((q) => (
                <QuestionCard
                  key={q.id}
                  question={q.question}
                  options={q.options}
                  selected={q.options.findIndex((o) => o === workStyle[q.id])}
                  onSelect={(i) => setWorkStyle((s) => ({ ...s, [q.id]: q.options[i] }))}
                />
              ))}
            </div>
          ) : null}

          {step === 2 ? (
            <div className="flex flex-col gap-3">
              {APTITUDE_QUESTIONS.map((q, i) => (
                <QuestionCard
                  key={q.id}
                  eyebrow={`Question ${i + 1} · ${q.category}`}
                  question={q.question}
                  options={q.options}
                  selected={aptitude[q.id] ?? -1}
                  onSelect={(idx) => setAptitude((s) => ({ ...s, [q.id]: idx }))}
                />
              ))}
            </div>
          ) : null}

          {step === 3 ? (
            <div className="panel p-5">
              <ChipGroup label="Career values" options={WORK_VALUES} value={values} onChange={setValues} max={3} />
            </div>
          ) : null}
        </motion.section>
      </AnimatePresence>

      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="h-11 gap-2 px-4"
          onClick={() => go(step - 1)}
          disabled={step === 0}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button
            type="button"
            size="lg"
            className="h-11 gap-2 px-5"
            onClick={() => {
              if (!complete[step]) return toast.error('Please answer every question in this step.')
              go(step + 1)
            }}
          >
            Continue
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button
            type="button"
            size="lg"
            className="h-11 gap-2 px-5"
            onClick={() => {
              const missing = complete.findIndex((c) => !c)
              if (missing !== -1) {
                toast.error(`Please complete the ${STEPS[missing].title} step.`)
                return go(missing)
              }
              submit()
            }}
          >
            Get my career matches
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  )
}

function QuestionCard({
  eyebrow,
  question,
  options,
  selected,
  onSelect,
}: {
  eyebrow?: string
  question: string
  options: readonly string[]
  selected: number
  onSelect: (index: number) => void
}) {
  return (
    <fieldset className="panel flex flex-col gap-3 p-4 md:p-5">
      <legend className="sr-only">{question}</legend>
      {eyebrow ? <p className="text-xs font-medium capitalize text-highlight">{eyebrow}</p> : null}
      <p className="text-pretty text-sm font-medium leading-relaxed text-foreground md:text-base">{question}</p>
      <div role="radiogroup" aria-label={question} className="grid gap-2 sm:grid-cols-2">
        {options.map((option, i) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected === i}
            onClick={() => onSelect(i)}
            className={cn(
              'flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors',
              selected === i
                ? 'border-primary/60 bg-primary/12 text-foreground'
                : 'border-border bg-secondary/30 text-muted-foreground hover:border-primary/30 hover:text-foreground',
            )}
          >
            <span
              className={cn(
                'flex size-4 shrink-0 items-center justify-center rounded-full border',
                selected === i ? 'border-primary bg-primary' : 'border-muted-foreground/50',
              )}
              aria-hidden="true"
            >
              {selected === i ? <span className="size-1.5 rounded-full bg-primary-foreground" /> : null}
            </span>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
