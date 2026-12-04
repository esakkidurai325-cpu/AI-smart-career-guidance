import type { Assessment, Profile, StoredRecommendations, StoredRoadmap } from '@/lib/schemas'

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error ?? 'Something went wrong. Please try again.')
  return data as T
}

export function requestRecommendations(profile: Profile, assessment: Assessment) {
  return postJson<StoredRecommendations>('/api/analyze', { profile, assessment })
}

export function requestRoadmap(career: string, missingSkills: string[], profile: Profile) {
  return postJson<StoredRoadmap>('/api/roadmap', { career, missingSkills, profile })
}
