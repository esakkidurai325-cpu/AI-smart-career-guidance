'use client'

import { useCallback } from 'react'
import useSWR, { mutate as globalMutate } from 'swr'
import type { UIMessage } from 'ai'
import type {
  ActivityEntry,
  Assessment,
  Profile,
  StoredRecommendations,
  StoredRoadmap,
} from '@/lib/schemas'

const PREFIX = 'careernova:'

const KEYS = {
  profile: 'profile',
  assessment: 'assessment',
  recommendations: 'recommendations',
  roadmaps: 'roadmaps',
  progress: 'progress',
  activity: 'activity',
  focus: 'focus-career',
  conversations: 'conversations',
} as const

export interface Conversation {
  id: string
  title: string
  messages: UIMessage[]
  updatedAt: string
}

function read<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

function write<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Storage can be full or disabled (private mode); the in-memory cache still updates.
  }
}

type Updater<T> = T | ((prev: T) => T)

function useStored<T>(key: string, fallback: T) {
  const { data } = useSWR<T>(PREFIX + key, () => read<T>(key) ?? fallback, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    revalidateOnReconnect: false,
  })

  const save = useCallback(
    (next: Updater<T>) => {
      const current = read<T>(key) ?? fallback
      const value = typeof next === 'function' ? (next as (prev: T) => T)(current) : next
      write(key, value)
      globalMutate(PREFIX + key, value, { revalidate: false })
      return value
    },
    // fallback values are module-level constants
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )

  return { data, ready: data !== undefined, save }
}

const EMPTY_ROADMAPS: Record<string, StoredRoadmap> = {}
const EMPTY_PROGRESS: Record<string, boolean> = {}
const EMPTY_ACTIVITY: ActivityEntry[] = []
const EMPTY_CONVERSATIONS: Conversation[] = []

export const useProfile = () => useStored<Profile | null>(KEYS.profile, null)
export const useAssessment = () => useStored<Assessment | null>(KEYS.assessment, null)
export const useRecommendations = () =>
  useStored<StoredRecommendations | null>(KEYS.recommendations, null)
export const useRoadmaps = () => useStored<Record<string, StoredRoadmap>>(KEYS.roadmaps, EMPTY_ROADMAPS)
export const useProgress = () => useStored<Record<string, boolean>>(KEYS.progress, EMPTY_PROGRESS)
export const useActivity = () => useStored<ActivityEntry[]>(KEYS.activity, EMPTY_ACTIVITY)
export const useFocusCareer = () => useStored<string | null>(KEYS.focus, null)
export const useConversations = () =>
  useStored<Conversation[]>(KEYS.conversations, EMPTY_CONVERSATIONS)

export function logActivity(kind: ActivityEntry['kind'], label: string) {
  const current = read<ActivityEntry[]>(KEYS.activity) ?? []
  const entry: ActivityEntry = { id: crypto.randomUUID(), kind, label, at: new Date().toISOString() }
  const next = [entry, ...current].slice(0, 40)
  write(KEYS.activity, next)
  globalMutate(PREFIX + KEYS.activity, next, { revalidate: false })
}

export function clearAllData() {
  for (const key of Object.values(KEYS)) {
    window.localStorage.removeItem(PREFIX + key)
    globalMutate(PREFIX + key, undefined, { revalidate: true })
  }
}

export function milestoneId(career: string, stage: number, index: number) {
  return `${career}::${stage}::${index}`
}
