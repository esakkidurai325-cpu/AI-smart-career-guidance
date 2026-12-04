'use client'

import { PageHeader, LoadingPanel } from '@/components/app/page-header'
import { ProfileForm } from '@/components/profile/profile-form'
import { useProfile } from '@/lib/store'

export default function ProfilePage() {
  const { data: profile, ready } = useProfile()

  return (
    <>
      <PageHeader
        eyebrow="Module 1"
        title={profile ? 'Your student profile' : 'Build your student profile'}
        description="Tell us about your education, interests, skills and goals. The more honest and detailed you are, the more accurate your AI recommendations will be."
      />
      {ready ? <ProfileForm initial={profile ?? null} /> : <LoadingPanel lines={6} />}
    </>
  )
}
