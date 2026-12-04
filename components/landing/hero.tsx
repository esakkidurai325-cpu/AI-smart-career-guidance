'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { HeroPreview } from '@/components/landing/hero-preview'
import { cn } from '@/lib/utils'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ambient-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 pb-24 pt-16 md:px-8 lg:grid-cols-2 lg:gap-10 lg:pb-32 lg:pt-24">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-col items-start gap-6"
        >
          <motion.span
            variants={fadeUp}
            className="flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-highlight" aria-hidden="true" />
            Career intelligence for students and graduates
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-balance text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl"
          >
            <span className="text-gradient">Discover Your Future.</span>
            <br />
            <span className="text-foreground">Define Your Career.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            Unlock your potential with AI-powered career intelligence. Discover the right career, identify your skill
            gaps, and build a personalized roadmap to success.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
            <Link href="/profile" className={cn(buttonVariants({ size: 'lg' }), 'h-12 gap-2 px-6 text-sm')}>
              Explore My Career
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#how-it-works"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 px-6 text-sm')}
            >
              Discover How It Works
            </Link>
          </motion.div>

          <motion.p variants={fadeUp} className="text-xs text-muted-foreground">
            Free to use. No account needed — your progress is saved on this device.
          </motion.p>
        </motion.div>

        <HeroPreview />
      </div>
    </section>
  )
}
