'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Save } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ChipGroup, FieldError, FormSection, TagInput, selectClass } from '@/components/app/form-bits'
import { SkillEditor } from '@/components/profile/skill-editor'
import { logActivity, useAssessment, useProfile } from '@/lib/store'
import type { Profile } from '@/lib/schemas'

const EDUCATION = [
  'High school',
  'Diploma',
  "Bachelor's (in progress)",
  "Bachelor's degree",
  "Master's degree",
  'PhD',
  'Self-taught / Bootcamp',
]
const INTEREST_SUGGESTIONS = ['Artificial Intelligence', 'Design', 'Finance', 'Healthcare', 'Climate', 'Gaming', 'Robotics', 'Entrepreneurship', 'Psychology', 'Writing']
const SOFT_SKILLS = ['Communication', 'Leadership', 'Teamwork', 'Problem solving', 'Creativity', 'Time management', 'Adaptability', 'Critical thinking', 'Empathy', 'Public speaking'] as const
const PERSONALITY = ['Analytical', 'Creative', 'Curious', 'Detail-oriented', 'Big-picture thinker', 'Introverted', 'Extroverted', 'Empathetic', 'Competitive', 'Calm under pressure'] as const
const ENVIRONMENTS = ['Remote', 'Hybrid', 'Office', 'Field / On-site', 'No preference']

const EMPTY: Profile = {
  name: '',
  location: '',
  educationLevel: '',
  fieldOfStudy: '',
  institution: '',
  graduationYear: '',
  interests: [],
  hobbies: '',
  technicalSkills: [],
  softSkills: [],
  careerGoals: '',
  workEnvironment: '',
  personality: [],
  updatedAt: '',
}

type Errors = Partial<Record<'name' | 'educationLevel' | 'interests' | 'skills', string>>

function validate(p: Profile): Errors {
  const errors: Errors = {}
  if (!p.name.trim()) errors.name = 'Please enter your name.'
  if (!p.educationLevel) errors.educationLevel = 'Select your education level.'
  if (p.interests.length === 0) errors.interests = 'Add at least one interest.'
  if (p.technicalSkills.length + p.softSkills.length === 0) errors.skills = 'Add at least one technical or soft skill.'
  return errors
}

export function ProfileForm({ initial }: { initial: Profile | null }) {
  const router = useRouter()
  const { save } = useProfile()
  const { data: assessment } = useAssessment()
  const [form, setForm] = useState<Profile>(initial ?? EMPTY)
  const [errors, setErrors] = useState<Errors>({})

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) => setForm((f) => ({ ...f, [key]: value }))

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      toast.error('Please complete the highlighted fields.')
      return
    }
    save({ ...form, name: form.name.trim(), updatedAt: new Date().toISOString() })
    logActivity('profile', initial ? 'Updated student profile' : 'Created student profile')
    toast.success('Profile saved', { description: 'Your details are ready for AI analysis.' })
    router.push(assessment ? '/recommendations' : '/assessment')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <FormSection title="About you" description="Basic details help tailor salary and location insights.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              value={form.name}
              maxLength={80}
              autoComplete="name"
              aria-invalid={!!errors.name}
              onChange={(e) => set('name', e.target.value)}
              className="h-10"
            />
            <FieldError message={errors.name} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="location">City or country</Label>
            <Input
              id="location"
              value={form.location}
              maxLength={80}
              placeholder="e.g. Bengaluru, India"
              onChange={(e) => set('location', e.target.value)}
              className="h-10"
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Academic background" description="Your current or highest qualification.">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="education">Education level</Label>
            <select
              id="education"
              value={form.educationLevel}
              aria-invalid={!!errors.educationLevel}
              onChange={(e) => set('educationLevel', e.target.value)}
              className={selectClass}
            >
              <option value="">Select level</option>
              {EDUCATION.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <FieldError message={errors.educationLevel} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="field">Field of study</Label>
            <Input
              id="field"
              value={form.fieldOfStudy}
              maxLength={120}
              placeholder="e.g. Computer Science"
              onChange={(e) => set('fieldOfStudy', e.target.value)}
              className="h-10"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="institution">Institution</Label>
            <Input
              id="institution"
              value={form.institution}
              maxLength={120}
              onChange={(e) => set('institution', e.target.value)}
              className="h-10"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="grad">Graduation year</Label>
            <Input
              id="grad"
              inputMode="numeric"
              value={form.graduationYear}
              maxLength={4}
              placeholder="2027"
              onChange={(e) => set('graduationYear', e.target.value.replace(/\D/g, ''))}
              className="h-10"
            />
          </div>
        </div>
      </FormSection>

      <FormSection title="Interests and hobbies" description="What genuinely excites you, in and outside class.">
        <div className="flex flex-col gap-1.5">
          <TagInput
            label="Interests"
            placeholder="Type and press Enter"
            value={form.interests}
            onChange={(v) => set('interests', v)}
            suggestions={INTEREST_SUGGESTIONS}
          />
          <FieldError message={errors.interests} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="hobbies">Hobbies</Label>
          <Textarea
            id="hobbies"
            value={form.hobbies}
            maxLength={400}
            placeholder="e.g. Building small games, photography, debating club"
            onChange={(e) => set('hobbies', e.target.value)}
          />
        </div>
      </FormSection>

      <FormSection title="Skills" description="Rate yourself honestly — this powers the skill gap analysis.">
        <SkillEditor value={form.technicalSkills} onChange={(v) => set('technicalSkills', v)} />
        <ChipGroup label="Soft skills" options={SOFT_SKILLS} value={form.softSkills} onChange={(v) => set('softSkills', v)} />
        <FieldError message={errors.skills} />
      </FormSection>

      <FormSection title="Goals and personality" description="Where you want to go and how you like to work.">
        <div className="flex flex-col gap-2">
          <Label htmlFor="goals">Career goals</Label>
          <Textarea
            id="goals"
            value={form.careerGoals}
            maxLength={800}
            placeholder="e.g. I want to work on AI products that help people, ideally at a fast-growing company."
            onChange={(e) => set('careerGoals', e.target.value)}
          />
        </div>
        <ChipGroup
          label="Personality traits (up to 5)"
          options={PERSONALITY}
          value={form.personality}
          onChange={(v) => set('personality', v)}
          max={5}
        />
        <div className="flex flex-col gap-2.5">
          <span className="text-sm font-medium text-foreground" id="env-label">
            Preferred work environment
          </span>
          <div role="radiogroup" aria-labelledby="env-label" className="flex flex-wrap gap-2">
            {ENVIRONMENTS.map((env) => (
              <button
                key={env}
                type="button"
                role="radio"
                aria-checked={form.workEnvironment === env}
                onClick={() => set('workEnvironment', env)}
                className={
                  form.workEnvironment === env
                    ? 'rounded-lg border border-primary/60 bg-primary/15 px-3 py-2 text-sm text-foreground'
                    : 'rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm text-muted-foreground hover:text-foreground'
                }
              >
                {env}
              </button>
            ))}
          </div>
        </div>
      </FormSection>

      <div className="sticky bottom-4 z-10 flex flex-col gap-3 rounded-2xl border border-border bg-popover/90 p-3 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <p className="px-2 text-xs text-muted-foreground">Saved securely in this browser.</p>
        <div className="flex gap-2">
          {initial ? (
            <Button type="button" variant="outline" size="lg" className="h-11 gap-2 px-4" onClick={() => {
              const found = validate(form)
              setErrors(found)
              if (Object.keys(found).length) return toast.error('Please complete the highlighted fields.')
              save({ ...form, updatedAt: new Date().toISOString() })
              logActivity('profile', 'Updated student profile')
              toast.success('Profile updated')
            }}>
              <Save className="size-4" aria-hidden="true" />
              Save only
            </Button>
          ) : null}
          <Button type="submit" size="lg" className="h-11 gap-2 px-5">
            {assessment ? 'Save and view careers' : 'Save and start assessment'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </form>
  )
}
