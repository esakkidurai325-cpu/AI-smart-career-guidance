import { generateText, Output } from 'ai'
import { z } from 'zod'
import { assessmentSchema, profileSchema, recommendationSchema } from '@/lib/schemas'
import { CAREER_MODEL, describeAssessment, describeProfile } from '@/lib/ai-context'
import { createServerSupabase } from './supabase-server'

export const maxDuration = 60

const bodySchema = z.object({
  profile: profileSchema,
  assessment: assessmentSchema,
  studentId: z.string().uuid().optional(),
})

export async function POST(req: Request) {
  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return Response.json({ error: 'Your profile or assessment data is incomplete.' }, { status: 400 })
  }

  const { profile, assessment, studentId } = parsed.data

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

    // Save top prediction & recommendations into Supabase
    try {
      const supabase = createServerSupabase()
      let resolvedStudentId = studentId

      if (!resolvedStudentId) {
        const { data: studentRow } = await supabase
          .from('student_details')
          .select('id')
          .limit(1)
          .maybeSingle()
        resolvedStudentId = studentRow?.id
      }

      if (resolvedStudentId && careers.length > 0) {
        const topCareer = careers[0]
        const { data: catalogRow } = await supabase
          .from('career_catalog')
          .select('id')
          .ilike('career_name', topCareer.title)
          .limit(1)
          .maybeSingle()

        const careerId = catalogRow?.id ?? crypto.randomUUID()

        const { data: predRow } = await supabase
          .from('career_predictions')
          .insert({
            student_id: resolvedStudentId,
            career_id: careerId,
            prediction_score: topCareer.match,
            ai_explanation: topCareer.reasoning,
          })
          .select('id')
          .single()

        if (predRow?.id) {
          await supabase.from('career_recommendations').insert(
            careers.map((c, idx) => ({
              student_id: resolvedStudentId,
              career_id: idx === 0 ? String(careerId) : c.title,
              prediction_id: String(predRow.id),
              match_score: c.match,
              recommendation_reason: c.reasoning,
              priority: idx + 1,
              is_viewed: false,
            })),
          )
        }

        await supabase.from('ai_prediction_logs').insert({
          student_id: resolvedStudentId,
          input_data: { profile, assessment },
          predicidion_result: {
            overallSummary: output.overallSummary,
            topCareers: careers.map((c) => ({ title: c.title, match: c.match })),
          },
          confidence_source: topCareer.match,
        })
      }
    } catch (dbErr) {
      // Do not fail the UI response if logging to Supabase fails
      console.error('[analyze] supabase save skipped:', dbErr)
    }

    return Response.json({ ...output, careers, generatedAt: new Date().toISOString() })
  } catch (error) {
    console.error('[analyze] generation failed', error)
    return Response.json(
      { error: 'The AI could not generate recommendations right now. Please try again.' },
      { status: 502 },
    )
  }
}