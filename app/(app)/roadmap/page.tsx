'use client'

import { useState } from 'react'
import { RefreshCw, Route } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { EmptyState, LoadingPanel, PageHeader } from '@/components/app/page-header'
import { Analyzing, ErrorState } from '@/components/app/analyzing'
import { CareerSelector, useSelectedCareer } from '@/components/app/career-selector'
import { ProgressRing } from '@/components/app/progress-ring'
import { RoadmapStage } from '@/components/roadmap/roadmap-stage'
import { requestRoadmap } from '@/lib/ai-client'
import {
  logActivity,
  milestoneId,
  useFocusCareer,
  useProfile,
  useProgress,
  useRecommendations,
  useRoadmaps,
} from '@/lib/store'

const ROADMAP_STEPS = [
  'Reviewing your skill gaps',
  'Sequencing beginner to advanced stages',
  'Selecting courses and certifications',
  'Setting milestones',
]

export default function RoadmapPage() {
  const { data: profile } = useProfile()
  const { data: recs, ready } = useRecommendations()
  const { data: focus, save: setFocus } = useFocusCareer()
  const { data: roadmaps, save: saveRoadmaps } = useRoadmaps()
  const { data: progress, save: saveProgress } = useProgress()
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [error, setError] = useState('')
  const career = useSelectedCareer(recs?.careers, focus)

  if (!ready) return <LoadingPanel lines={5} />

  if (!recs || !career || !profile) {
    return (
      <>
        <PageHeader eyebrow="Module 5" title="Learning roadmap" />
        <EmptyState
          icon={Route}
          title="Pick a career to plan for"
          description="Once you have career recommendations, we'll build a step-by-step learning path for any of them."
          href="/recommendations"
          cta="View recommendations"
        />
      </>
    )
  }

  const roadmap = roadmaps?.[career.title]

  const generate = async () => {
    setStatus('loading')
    try {
      const missing = career.skillGap.filter((s) => s.current < s.required).map((s) => s.skill)
      const result = await requestRoadmap(career.title, missing, profile)
      saveRoadmaps((prev) => ({ ...prev, [career.title]: result }))
      logActivity('roadmap', `Built a roadmap for ${career.title}`)
      setStatus('idle')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  const allIds = roadmap
    ? roadmap.stages.flatMap((stage, si) => stage.milestones.map((_, mi) => milestoneId(career.title, si, mi)))
    : []
  const done = allIds.filter((id) => progress?.[id]).length
  const percent = allIds.length ? Math.round((done / allIds.length) * 100) : 0

  const toggle = (id: string, title: string) => {
    const next = !progress?.[id]
    saveProgress((prev) => ({ ...prev, [id]: next }))
    if (next) {
      logActivity('milestone', `Completed "${title}"`)
      toast.success('Milestone completed')
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Module 5"
        title="Learning roadmap"
        description="A beginner-to-advanced path with real courses, certifications, and milestones you can check off."
        actions={
          roadmap && status !== 'loading' ? (
            <Button variant="outline" className="gap-2" onClick={generate}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Regenerate
            </Button>
          ) : null
        }
      />
      <CareerSelector careers={recs.careers} value={career.title} onChange={setFocus} />

      {status === 'loading' ? (
        <Analyzing title={`Building your ${career.title} roadmap`} steps={ROADMAP_STEPS} />
      ) : status === 'error' ? (
        <ErrorState message={error} onRetry={generate} />
      ) : roadmap ? (
        <>
          <section className="panel flex flex-col items-center gap-5 p-5 md:flex-row md:p-6">
            <ProgressRing value={percent} size={104} stroke={9} label="complete" tone="highlight" />
            <div className="flex flex-1 flex-col gap-1.5 text-center md:text-left">
              <h2 className="font-heading text-lg font-semibold text-foreground">Path to {career.title}</h2>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{roadmap.overview}</p>
              <p className="text-xs text-muted-foreground">
                {done} of {allIds.length} milestones complete
              </p>
            </div>
          </section>
          <ol className="flex flex-col gap-4">
            {roadmap.stages.map((stage, si) => (
              <RoadmapStage
                key={stage.level}
                stage={stage}
                index={si}
                isLast={si === roadmap.stages.length - 1}
                isDone={(mi) => !!progress?.[milestoneId(career.title, si, mi)]}
                onToggle={(mi, title) => toggle(milestoneId(career.title, si, mi), title)}
              />
            ))}
          </ol>
        </>
      ) : (
        <div className="panel flex flex-col items-center gap-4 px-6 py-14 text-center">
          <Route className="size-8 text-primary" aria-hidden="true" />
          <h2 className="text-balance text-lg font-semibold text-foreground">No roadmap for {career.title} yet</h2>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
            We&apos;ll focus the plan on the{' '}
            {career.skillGap.filter((s) => s.current < s.required).length} skills where you have a gap.
          </p>
          <Button size="lg" className="px-5" onClick={generate}>
            Generate roadmap
          </Button>
        </div>
      )}
    </>
  )
}
