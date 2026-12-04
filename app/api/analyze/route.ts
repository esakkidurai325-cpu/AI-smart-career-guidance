import { generateText, Output } from 'ai'
import { z } from 'zod'
import { assessmentSchema, profileSchema, recommendationSchema } from '@/lib/schemas'
import { CAREER_MODEL, describeAssessment, describeProfile } from '@/lib/ai-context'

export const maxDuration = 60

const bodySchema = z.object({ profile: profileSchema, assessment: assessmentSchema })

export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: 'Your profile or assessment data is incomplete.' }, { status: 400 })
  }

  const { profile, assessment } = parsed.data

  try {
    const { output } = await generateText({
      model: CAREER_MODEL,
      output: Output.object({ schema: recommendationSchema }),
      instructions:
        'You are CareerNova, an expert career counsellor with deep knowledge of global labour markets in 2026. ' +
        'Recommend realistic careers grounded in the student data. Be specific, honest and encouraging. ' +
        'Salaries must be realistic for the student location and currency. ' +
        'Current proficiency estimates must reflect the listed skill levels (Beginner≈20, Basic≈35, Intermediate≈55, Advanced≈75, Expert≈90; unlisted skills ≈5-15).',
      prompt: `Student profile:\n${describeProfile(profile)}\n\nAssessment results:\n${describeAssessment(
        assessment,
      )}\n\nReturn the top 5 personalized career recommendations sorted by match.`,
    })

    const careers = [...output.careers]
      .sort((a, b) => b.match - a.match)
      .slice(0, 5)
      .map((c) => ({ ...c, match: Math.round(Math.min(99, Math.max(1, c.match))) }))

    return Response.json({ ...output, careers, generatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('[analyze] generation failed', error)
    return Response.json(
      { error: 'The AI could not generate recommendations right now. Please try again.' },
      { status: 502 },
    )
  }
}
