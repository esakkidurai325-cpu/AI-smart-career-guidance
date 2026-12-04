'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import {
  ArrowRight,
  BarChart3,
  Compass,
  ListChecks,
  MessageSquareText,
  Route,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { AnimatedCounter } from '@/components/landing/animated-counter'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    step: 'Step 1',
    title: 'Build your profile',
    body: 'Share your education, interests, skills, goals and personality preferences in a guided form.',
    icon: UserRound,
  },
  {
    step: 'Step 2',
    title: 'Take the AI assessment',
    body: 'A short multi-step questionnaire measures interests, work style, aptitude and the values you care about.',
    icon: ListChecks,
  },
  {
    step: 'Step 3',
    title: 'Get your career plan',
    body: 'Receive five ranked careers, a skill gap analysis and a step-by-step learning roadmap with free certifications.',
    icon: Route,
  },
]

const MODULES = [
  {
    title: 'AI Career Recommendations',
    body: 'Top 5 careers with compatibility scores, salary ranges, qualifications and a clear explanation of the fit.',
    icon: Sparkles,
    href: '/recommendations',
  },
  {
    title: 'Skill Gap Analyzer',
    body: 'See your current skills against what employers need, with charts and targeted improvement suggestions.',
    icon: Compass,
    href: '/skills',
  },
  {
    title: 'Learning Roadmaps',
    body: 'Beginner to advanced paths with real courses, free certifications and milestone progress tracking.',
    icon: Route,
    href: '/roadmap',
  },
  {
    title: 'Career Chat Advisor',
    body: 'Ask Nova anything about careers. Answers are personalized using your profile and assessment results.',
    icon: MessageSquareText,
    href: '/chat',
  },
  {
    title: 'Industry Insights',
    body: 'Trending fields, in-demand skills, emerging technologies and location-based salary comparisons.',
    icon: BarChart3,
    href: '/insights',
  },
]

const STATS = [
  { value: 18, suffix: '', label: 'Career paths in the explorer' },
  { value: 8, suffix: '', label: 'Intelligent modules' },
  { value: 5, suffix: '', label: 'Personalized matches per student' },
  { value: 3, suffix: ' min', label: 'To complete the assessment' },
]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
}

export function StatsStrip() {
  return (
    <section aria-label="Platform at a glance" className="border-y border-border bg-surface/60">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 md:grid-cols-4 md:px-8">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col gap-1">
            <span className="font-heading text-3xl font-semibold text-foreground md:text-4xl">
              <AnimatedCounter value={s.value} suffix={s.suffix} />
            </span>
            <span className="text-sm text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-24 md:px-8">
        <motion.div {...reveal} className="flex max-w-2xl flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-highlight">How it works</p>
          <h2 className="text-balance text-3xl font-semibold text-foreground md:text-4xl">
            From uncertainty to a clear plan in three steps
          </h2>
        </motion.div>

        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.1 }}
              className="panel group relative flex flex-col gap-5 p-6 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 ring-1 ring-primary/30">
                  <s.icon className="size-5 text-primary" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-muted-foreground">{s.step}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function ModulesGrid() {
  return (
    <section aria-labelledby="modules-title" className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-24 md:px-8">
        <motion.div {...reveal} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-highlight">The platform</p>
            <h2 id="modules-title" className="text-balance text-3xl font-semibold text-foreground md:text-4xl">
              Everything you need to choose and grow a career
            </h2>
          </div>
          <Link href="/dashboard" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'gap-2 px-4')}>
            Open dashboard
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-6">
          {MODULES.map((m, i) => (
            <motion.div
              key={m.title}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.06 }}
              className={cn(i < 2 ? 'md:col-span-3' : 'md:col-span-2')}
            >
              <Link
                href={m.href}
                className="panel group flex h-full flex-col gap-6 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40"
              >
                <m.icon className="size-5 text-primary" aria-hidden="true" />
                <div className="flex flex-1 flex-col gap-2">
                  <h3 className="text-base font-semibold text-foreground">{m.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{m.body}</p>
                </div>
                <span className="flex items-center gap-1.5 text-sm text-foreground/80 transition-colors group-hover:text-highlight">
                  Open
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-8 lg:grid-cols-2">
        <motion.div {...reveal} className="flex flex-col gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-highlight">About us</p>
          <h2 className="text-balance text-3xl font-semibold text-foreground md:text-4xl">
            Career counselling that actually knows you
          </h2>
        </motion.div>
        <motion.div {...reveal} className="flex flex-col gap-5 text-pretty leading-relaxed text-muted-foreground">
          <p>
            Traditional guidance rarely accounts for your interests, academic background, personality and ambitions at
            the same time — and industries are changing faster than syllabuses can keep up.
          </p>
          <p>
            CareerNova AI combines a structured assessment with large language models to turn who you are into
            concrete options: careers that fit, the exact skills you are missing, and a learning plan that closes the
            gap using courses and certifications you can start today.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="px-4 pb-24 md:px-8">
      <motion.div
        {...reveal}
        className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-3xl border border-primary/30 bg-card px-6 py-16 text-center"
      >
        <div aria-hidden="true" className="ambient-glow pointer-events-none absolute inset-0" />
        <h2 className="relative max-w-2xl text-balance text-3xl font-semibold text-foreground md:text-4xl">
          Your next move starts with a five-minute profile
        </h2>
        <p className="relative max-w-xl text-pretty text-muted-foreground">
          Tell us about yourself, take the assessment, and get your personalized career plan.
        </p>
        <Link href="/profile" className={cn(buttonVariants({ size: 'lg' }), 'relative h-12 gap-2 px-6')}>
          Get Started
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </motion.div>
    </section>
  )
}
