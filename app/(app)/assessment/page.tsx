'use client'

import Link from 'next/link'
import { Info } from 'lucide-react'
import { PageHeader } from '@/components/app/page-header'
import { AssessmentWizard } from '@/components/assessment/assessment-wizard'
import { useAssessment, useProfile } from '@/lib/store'
import { timeAgo } from '@/lib/format'

export default function AssessmentPage() {
  const { data: profile, ready } = useProfile()
  const { data: assessment } = useAssessment()

  return (
    <>
      <PageHeader
        eyebrow="Module 2"
        title="AI Career Assessment"
        description="Four short steps covering your interests, work style, aptitude and values. Takes about three minutes."
      />
      {ready && !profile ? (
        <div className="flex items-start gap-3 rounded-xl border border-highlight/30 bg-highlight/8 p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
          <p className="leading-relaxed text-foreground/90">
            You can take the assessment now, but recommendations need a profile.{' '}
            <Link href="/profile" className="font-medium text-highlight underline-offset-4 hover:underline">
              Create your profile first
            </Link>{' '}
            for the best results.
          </p>
        </div>
      ) : null}
      {assessment ? (
        <p className="text-sm text-muted-foreground">
          You last completed this assessment {timeAgo(assessment.completedAt)}. Retaking it will refresh your recommendations.
        </p>
      ) : null}
      <AssessmentWizard />
    </>
  )
}
