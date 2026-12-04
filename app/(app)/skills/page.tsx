'use client'

import { useRouter } from 'next/navigation'
import { ArrowRight, CheckCircle2, Compass, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { EmptyState, LoadingPanel, PageHeader } from '@/components/app/page-header'
import { CareerSelector, useSelectedCareer } from '@/components/app/career-selector'
import { ProgressRing } from '@/components/app/progress-ring'
import { SkillRadar } from '@/components/skills/skill-radar'
import { useFocusCareer, useRecommendations } from '@/lib/store'
import { readiness } from '@/lib/format'
import { cn } from '@/lib/utils'

export default function SkillsPage() {
  const router = useRouter()
  const { data: recs, ready } = useRecommendations()
  const { data: focus, save: setFocus } = useFocusCareer()
  const career = useSelectedCareer(recs?.careers, focus)

  if (!ready) return <LoadingPanel lines={5} />

  if (!recs || !career) {
    return (
      <>
        <PageHeader eyebrow="Module 4" title="Skill gap analysis" />
        <EmptyState
          icon={Compass}
          title="No careers to analyze yet"
          description="Generate your career recommendations first and we'll compare your current skills against each role."
          href="/recommendations"
          cta="View recommendations"
        />
      </>
    )
  }

  const score = readiness(career.skillGap)
  const sorted = [...career.skillGap].sort((a, b) => b.required - b.current - (a.required - a.current))
  const missing = sorted.filter((s) => s.current < s.required)
  const strong = sorted.filter((s) => s.current >= s.required)

  return (
    <>
      <PageHeader
        eyebrow="Module 4"
        title="Skill gap analysis"
        description="See how your current skills compare with what entry-level roles require, and where to focus first."
      />
      <CareerSelector careers={recs.careers} value={career.title} onChange={setFocus} />

      <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        <section className="panel flex flex-col items-center gap-5 p-6 text-center" aria-labelledby="readiness-title">
          <h2 id="readiness-title" className="text-sm font-medium text-muted-foreground">
            Career readiness for {career.title}
          </h2>
          <ProgressRing value={score} size={168} stroke={12} label="ready" tone="highlight" />
          <p className="max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
            {score >= 75
              ? 'You are close to job-ready. Polish a few skills and start applying.'
              : score >= 45
                ? 'Solid foundation. Closing the top gaps will make you competitive.'
                : 'You are early in the journey. A focused roadmap will get you there.'}
          </p>
          <dl className="grid w-full grid-cols-2 gap-3">
            <div className="rounded-xl bg-secondary/60 p-3">
              <dt className="text-xs text-muted-foreground">Skills to build</dt>
              <dd className="font-heading text-2xl font-semibold text-foreground">{missing.length}</dd>
            </div>
            <div className="rounded-xl bg-secondary/60 p-3">
              <dt className="text-xs text-muted-foreground">Already strong</dt>
              <dd className="font-heading text-2xl font-semibold text-foreground">{strong.length}</dd>
            </div>
          </dl>
        </section>

        <section className="panel flex flex-col gap-2 p-5" aria-labelledby="radar-title">
          <div className="flex items-center justify-between">
            <h2 id="radar-title" className="text-sm font-medium text-foreground">
              Current vs required proficiency
            </h2>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-highlight" aria-hidden="true" />
                You
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
                Required
              </span>
            </div>
          </div>
          <SkillRadar data={career.skillGap} />
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <section className="panel flex flex-col gap-4 p-5 md:p-6" aria-labelledby="breakdown-title">
          <h2 id="breakdown-title" className="text-base font-semibold text-foreground">
            Skill breakdown
          </h2>
          <ul className="flex flex-col gap-4">
            {sorted.map((s) => {
              const gap = s.required - s.current
              return (
                <li key={s.skill} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="flex items-center gap-2 font-medium text-foreground">
                      {gap <= 0 ? <CheckCircle2 className="size-4 text-highlight" aria-label="Met" /> : null}
                      {s.skill}
                    </span>
                    <span className={cn('text-xs tabular-nums', gap > 0 ? 'text-muted-foreground' : 'text-highlight')}>
                      {gap > 0 ? `${gap} pts to go` : 'Requirement met'}
                    </span>
                  </div>
                  <div className="relative h-2.5 rounded-full bg-secondary" aria-hidden="true">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-highlight/80"
                      style={{ width: `${Math.min(100, s.current)}%` }}
                    />
                    <div
                      className="absolute -top-1 h-4.5 w-0.5 rounded-full bg-primary"
                      style={{ left: `${Math.min(100, s.required)}%` }}
                    />
                  </div>
                  <span className="sr-only">
                    Current {s.current} of 100, required {s.required}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="panel flex flex-col gap-4 p-5 md:p-6" aria-labelledby="improve-title">
          <h2 id="improve-title" className="flex items-center gap-2 text-base font-semibold text-foreground">
            <Lightbulb className="size-4 text-highlight" aria-hidden="true" />
            How to improve
          </h2>
          <ol className="flex flex-col gap-3">
            {career.improvements.map((tip, i) => (
              <li key={tip} className="flex gap-3 rounded-xl bg-secondary/50 p-3 text-sm leading-relaxed text-foreground/90">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-primary">
                  {i + 1}
                </span>
                {tip}
              </li>
            ))}
          </ol>
          <Button className="mt-auto gap-2" size="lg" onClick={() => router.push('/roadmap')}>
            Build my learning roadmap
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </section>
      </div>
    </>
  )
}
