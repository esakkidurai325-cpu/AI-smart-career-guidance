import { z } from 'zod'

export const profileSchema = z.object({
  name: z.string().trim().min(1).max(80),
  location: z.string().trim().max(80),
  educationLevel: z.string().trim().max(80),
  fieldOfStudy: z.string().trim().max(120),
  institution: z.string().trim().max(120),
  graduationYear: z.string().trim().max(10),
  interests: z.array(z.string().max(60)).max(20),
  hobbies: z.string().max(400),
  technicalSkills: z
    .array(z.object({ name: z.string().max(60), level: z.number().int().min(1).max(5) }))
    .max(30),
  softSkills: z.array(z.string().max(60)).max(20),
  careerGoals: z.string().max(800),
  workEnvironment: z.string().max(40),
  personality: z.array(z.string().max(60)).max(12),
  updatedAt: z.string(),
})

export const assessmentSchema = z.object({
  completedAt: z.string(),
  interests: z.record(z.string(), z.number().min(1).max(5)),
  workStyle: z.record(z.string(), z.string().max(160)),
  aptitude: z.object({
    logical: z.number().min(0).max(100),
    numerical: z.number().min(0).max(100),
    verbal: z.number().min(0).max(100),
    spatial: z.number().min(0).max(100),
  }),
  values: z.array(z.string().max(60)).max(6),
})

export const recommendationSchema = z.object({
  overallSummary: z
    .string()
    .describe('Two to three sentences summarizing the student profile and the direction of the recommendations.'),
  careers: z
    .array(
      z.object({
        title: z.string().describe('Specific career title, e.g. "Machine Learning Engineer"'),
        field: z.string().describe('Broad industry field, e.g. "Technology"'),
        match: z.number().describe('Compatibility percentage from 0 to 100, unique per career, sorted descending'),
        summary: z.string().describe('One sentence describing the role'),
        reasoning: z
          .string()
          .describe('Two to three sentences explaining why this fits the student, referencing their actual inputs'),
        qualifications: z.array(z.string()).describe('3-4 required qualifications or degrees'),
        technicalSkills: z.array(z.string()).describe('5-7 key technical skills required'),
        jobRoles: z.array(z.string()).describe('3-4 concrete job titles to apply for'),
        salary: z.object({
          currency: z.string().describe('ISO currency code appropriate for the student location, e.g. USD, INR, GBP'),
          entry: z.number().describe('Typical annual entry-level salary as a whole number'),
          mid: z.number().describe('Typical annual mid-level salary as a whole number'),
          senior: z.number().describe('Typical annual senior-level salary as a whole number'),
        }),
        demand: z.enum(['Very High', 'High', 'Moderate']),
        outlook: z.string().describe('One sentence on the 5-year job market outlook'),
        skillGap: z
          .array(
            z.object({
              skill: z.string(),
              required: z.number().describe('Proficiency required for an entry role, 0-100'),
              current: z
                .number()
                .describe('Estimated current proficiency of the student based on their profile, 0-100'),
            }),
          )
          .describe('Exactly 6 skills most critical for this career'),
        improvements: z.array(z.string()).describe('3-4 concrete, actionable improvement suggestions'),
      }),
    )
    .describe('Exactly 5 careers'),
})

export const roadmapSchema = z.object({
  overview: z.string().describe('Two sentences describing the learning journey'),
  stages: z
    .array(
      z.object({
        level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
        title: z.string(),
        duration: z.string().describe('Estimated duration, e.g. "6-8 weeks"'),
        focus: z.string().describe('One sentence on the focus of this stage'),
        milestones: z
          .array(z.object({ title: z.string(), description: z.string().describe('One short sentence') }))
          .describe('3-4 concrete milestones'),
        courses: z
          .array(
            z.object({
              title: z.string().describe('Real, well-known course name'),
              provider: z.string().describe('e.g. Coursera, freeCodeCamp, edX, Google, Microsoft Learn'),
              free: z.boolean(),
            }),
          )
          .describe('2-3 real courses'),
        certifications: z
          .array(z.object({ name: z.string(), provider: z.string(), free: z.boolean() }))
          .describe('1-2 real certifications, prefer free ones'),
      }),
    )
    .describe('Exactly 3 stages: Beginner, Intermediate, Advanced'),
})

export type Profile = z.infer<typeof profileSchema>
export type Assessment = z.infer<typeof assessmentSchema>
export type RecommendationResult = z.infer<typeof recommendationSchema>
export type Career = RecommendationResult['careers'][number]
export type Roadmap = z.infer<typeof roadmapSchema>

export interface StoredRecommendations extends RecommendationResult {
  generatedAt: string
}

export interface StoredRoadmap extends Roadmap {
  career: string
  generatedAt: string
}

export interface ActivityEntry {
  id: string
  kind: 'profile' | 'assessment' | 'recommendations' | 'roadmap' | 'milestone' | 'chat'
  label: string
  at: string
}
