'use client'

import { motion } from 'motion/react'
import { Brain, TrendingUp } from 'lucide-react'

const BARS = [
  { skill: 'Python', have: 72, need: 85 },
  { skill: 'Statistics', have: 58, need: 75 },
  { skill: 'MLOps', have: 24, need: 70 },
  { skill: 'SQL', have: 80, need: 70 },
]

const MATCHES = [
  { title: 'ML Engineer', match: 94 },
  { title: 'Data Scientist', match: 89 },
  { title: 'AI Product Manager', match: 82 },
]

export function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative overflow-hidden rounded-2xl p-5 shadow-2xl shadow-primary/10"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-16 animate-scan bg-gradient-to-b from-transparent via-highlight/15 to-transparent" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-destructive/70" />
            <span className="size-2.5 rounded-full bg-highlight/50" />
            <span className="size-2.5 rounded-full bg-primary/60" />
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-highlight/10 px-2.5 py-1 text-[11px] font-medium text-highlight ring-1 ring-highlight/30">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-highlight" />
            AI analyzing profile
          </span>
        </div>

        <div className="mt-5 grid grid-cols-5 gap-4">
          <div className="col-span-2 flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface/70 p-4">
            <svg viewBox="0 0 100 100" className="size-24 -rotate-90">
              <circle cx="50" cy="50" r="42" strokeWidth="9" className="fill-none stroke-secondary" />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                strokeWidth="9"
                strokeLinecap="round"
                className="fill-none stroke-primary"
                strokeDasharray={264}
                initial={{ strokeDashoffset: 264 }}
                animate={{ strokeDashoffset: 264 * 0.06 }}
                transition={{ duration: 1.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="-mt-[4.6rem] mb-8 flex flex-col items-center">
              <span className="font-heading text-xl font-semibold text-foreground">94%</span>
              <span className="text-[10px] text-muted-foreground">Top match</span>
            </div>
          </div>

          <div className="col-span-3 flex flex-col gap-3 rounded-xl border border-border bg-surface/70 p-4">
            <p className="text-xs font-medium text-muted-foreground">Skill gap</p>
            {BARS.map((bar, i) => (
              <div key={bar.skill} className="flex flex-col gap-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-foreground">{bar.skill}</span>
                  <span className="text-muted-foreground">{bar.have}%</span>
                </div>
                <div className="relative h-1.5 rounded-full bg-secondary">
                  <span
                    className="absolute top-1/2 h-3 w-px -translate-y-1/2 bg-highlight"
                    style={{ left: `${bar.need}%` }}
                  />
                  <motion.span
                    className="block h-full rounded-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${bar.have}%` }}
                    transition={{ duration: 1, delay: 0.8 + i * 0.12 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-border bg-surface/70 p-4">
          <p className="text-xs font-medium text-muted-foreground">Recommended careers</p>
          {MATCHES.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.15 }}
              className="flex items-center justify-between rounded-lg bg-secondary/60 px-3 py-2"
            >
              <span className="text-sm text-foreground">{m.title}</span>
              <span className="text-xs font-semibold tabular-nums text-highlight">{m.match}%</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="glass absolute -left-6 top-1/3 hidden animate-float items-center gap-3 rounded-xl px-4 py-3 shadow-xl sm:flex"
      >
        <span className="flex size-9 items-center justify-center rounded-lg bg-violet/20 ring-1 ring-violet/40">
          <Brain className="size-4.5 text-violet" />
        </span>
        <span className="flex flex-col">
          <span className="text-xs text-muted-foreground">Personality fit</span>
          <span className="text-sm font-medium text-foreground">Analytical builder</span>
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{ animationDelay: '1.5s' }}
        className="glass absolute -bottom-5 -right-4 hidden animate-float items-center gap-3 rounded-xl px-4 py-3 shadow-xl sm:flex"
      >
        <span className="flex size-9 items-center justify-center rounded-lg bg-highlight/15 ring-1 ring-highlight/30">
          <TrendingUp className="size-4.5 text-highlight" />
        </span>
        <span className="flex flex-col">
          <span className="text-xs text-muted-foreground">Market demand</span>
          <span className="text-sm font-medium text-foreground">+36% by 2030</span>
        </span>
      </motion.div>
    </div>
  )
}
