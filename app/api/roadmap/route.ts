import { generateText, Output } from 'ai'
import { z } from 'zod'
import { profileSchema, roadmapSchema } from '@/lib/schemas'
import { CAREER_MODEL, describeProfile } from '@/lib/ai-context'

export const maxDuration = 60

const bodySchema = z.object({
  career: z.string().trim().min(2).max(120),
  missingSkills: z.array(z.string().max(80)).max(12).default([]),
  profile: profileSchema,
})

export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: 'A career and a completed profile are required.' }, { status: 400 })
  }

  const { career, missingSkills, profile } = parsed.data

  try {
    const { output } = await generateText({
      model: CAREER_MODEL,
      output: Output.object({ schema: roadmapSchema }),
      instructions:
        'You are CareerNova, an expert learning designer. Build practical beginner-to-advanced learning roadmaps. ' +
        'Only recommend real, existing courses and certifications from reputable providers. Prefer free options where they exist.',
      prompt: `Target career: ${career}\nSkills the student still needs: ${
        missingSkills.join(', ') || 'Not analyzed yet'
      }\n\nStudent profile:\n${describeProfile(profile)}\n\nCreate a 3-stage learning roadmap tailored to this student.`,
    })

    return Response.json({ ...output, career, generatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('[roadmap] generation failed', error)
    return Response.json(
      { error: 'The AI could not build this roadmap right now. Please try again.' },
      { status: 502 },
    )
  }
}
