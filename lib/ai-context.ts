import type { Assessment, Profile } from '@/lib/schemas'

export const CAREER_MODEL = 'openai/gpt-5.4-mini'

const LEVEL_LABEL = ['', 'Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert']

export function describeProfile(profile: Profile) {
  const skills = profile.technicalSkills.length
    ? profile.technicalSkills.map((s) => `${s.name} (${LEVEL_LABEL[s.level] ?? s.level})`).join(', ')
    : 'None listed'

  return [
    `Name: ${profile.name}`,
    `Location: ${profile.location || 'Not specified'}`,
    `Education: ${profile.educationLevel || 'Not specified'} in ${profile.fieldOfStudy || 'unspecified field'}${
      profile.institution ? ` at ${profile.institution}` : ''
    }${profile.graduationYear ? `, graduating ${profile.graduationYear}` : ''}`,
    `Interests: ${profile.interests.join(', ') || 'Not specified'}`,
    `Hobbies: ${profile.hobbies || 'Not specified'}`,
    `Technical skills: ${skills}`,
    `Soft skills: ${profile.softSkills.join(', ') || 'Not specified'}`,
    `Career goals: ${profile.careerGoals || 'Not specified'}`,
    `Preferred work environment: ${profile.workEnvironment || 'Not specified'}`,
    `Personality traits: ${profile.personality.join(', ') || 'Not specified'}`,
  ].join('\n')
}

export function describeAssessment(assessment: Assessment) {
  const interests = Object.entries(assessment.interests)
    .sort((a, b) => b[1] - a[1])
    .map(([area, score]) => `${area}: ${score}/5`)
    .join(', ')
  const style = Object.entries(assessment.workStyle)
    .map(([q, a]) => `${q} -> ${a}`)
    .join('; ')
  const { logical, numerical, verbal, spatial } = assessment.aptitude

  return [
    `Interest ratings: ${interests}`,
    `Work style answers: ${style}`,
    `Aptitude scores: logical ${logical}%, numerical ${numerical}%, verbal ${verbal}%, spatial ${spatial}%`,
    `Top work values: ${assessment.values.join(', ') || 'Not specified'}`,
  ].join('\n')
}
