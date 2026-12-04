'use client'

import { useState } from 'react'
import { RefreshCw, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { EmptyState, LoadingPanel, PageHeader } from '@/components/app/page-header'
import { Analyzing, ErrorState } from '@/components/app/analyzing'
import { CareerCard } from '@/components/recommendations/career-card'
import { requestRecommendations } from '@/lib/ai-client'
import { logActivity, useAssessment, useProfile, useRecommendations } from '@/lib/store'
import { timeAgo } from '@/lib/format'

export default function RecommendationsPage() {
  const { data: profile, ready: profileReady } = useProfile()
  const { data: assessment, ready: assessmentReady } = useAssessment()
  const { data: recs, ready, save } = useRecommendations()
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [error, setError] = useState('')

  const generate = async () => {
    if (!profile || !assessment) return
    setStatus('loading')
    try {
      const result = await requestRecommendations(profile, assessment)
      save(result)
      logActivity('recommendations', `Generated ${result.careers.length} career matches`)
      toast.success('Recommendations refreshed')
      setStatus('idle')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  const canGenerate = !!profile && !!assessment

  return (
    <>
      <PageHeader
        eyebrow="Module 3"
        title="Your career recommendations"
        description="Top five careers matched to your profile and assessment, with the reasoning behind each match."
        actions={
          recs && canGenerate && status !== 'loading' ? (
            <Button variant="outline" className="gap-2" onClick={generate}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Regenerate
            </Button>
          ) : null
        }
      />

      {status === 'loading' ? (
        <Analyzing />
      ) : status === 'error' ? (
        <ErrorState message={error} onRetry={generate} />
      ) : !ready || !profileReady || !assessmentReady ? (
        <LoadingPanel lines={5} />
      ) : recs ? (
        <div className="flex flex-col gap-4">
          <div className="panel relative flex flex-col gap-2 overflow-hidden p-5 md:p-6">
            <div aria-hidden="true" className="ambient-glow pointer-events-none absolute inset-0 opacity-60" />
            <p className="relative flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-highlight">
              <Sparkles className="size-3.5" aria-hidden="true" />
              AI summary · {timeAgo(recs.generatedAt)}
            </p>
            <p className="relative text-pretty leading-relaxed text-foreground">{recs.overallSummary}</p>
          </div>
          {recs.careers.map((career, i) => (
            <CareerCard key={career.title} career={career} rank={i + 1} index={i} />
          ))}
        </div>
      ) : canGenerate ? (
        <div className="panel flex flex-col items-center gap-4 px-6 py-14 text-center">
          <Sparkles className="size-8 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-foreground">Ready to discover your matches</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Your profile and assessment are complete. Generate your personalized career recommendations.
          </p>
          <Button size="lg" className="px-5" onClick={generate}>
            Generate recommendations
          </Button>
        </div>
      ) : (
        <EmptyState
          icon={Sparkles}
          title={profile ? 'Take the assessment first' : 'Complete your profile first'}
          description="Recommendations are generated from your student profile and the AI career assessment."
          href={profile ? '/assessment' : '/profile'}
          cta={profile ? 'Start assessment' : 'Create profile'}
        />
      )}
    </>
  )
}
