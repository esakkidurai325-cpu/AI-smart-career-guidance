import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import { z } from 'zod'
import { assessmentSchema, profileSchema } from '@/lib/schemas'
import { CAREER_MODEL, describeAssessment, describeProfile } from '@/lib/ai-context'

export const maxDuration = 60

const contextSchema = z.object({
  profile: profileSchema.nullable().optional(),
  assessment: assessmentSchema.nullable().optional(),
  topCareers: z.array(z.string().max(120)).max(5).optional(),
})

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const messages = (body?.messages ?? []) as UIMessage[]
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 80) {
    return Response.json({ error: 'Invalid conversation.' }, { status: 400 })
  }

  const context = contextSchema.safeParse(body?.context ?? {})
  const ctx = context.success ? context.data : {}

  const studentContext = [
    ctx.profile ? `Student profile:\n${describeProfile(ctx.profile)}` : 'The student has not completed a profile yet.',
    ctx.assessment ? `Assessment results:\n${describeAssessment(ctx.assessment)}` : '',
    ctx.topCareers?.length ? `Their AI-recommended careers: ${ctx.topCareers.join(', ')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n')

  const result = streamText({
    model: CAREER_MODEL,
    instructions:
      'You are Nova, the AI career advisor inside CareerNova AI. Give personalized, practical and honest career guidance ' +
      'to students and graduates. Reference their profile when relevant. Keep answers concise and well structured: ' +
      'short paragraphs and bullet lists using "-" where helpful. Avoid markdown headings and tables. ' +
      'If the student has no profile, gently suggest completing it for better guidance.\n\n' +
      studentContext,
    messages: await convertToModelMessages(messages),
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
