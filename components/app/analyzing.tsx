'use client'

import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Check, Loader2 } from 'lucide-react'
import { LogoMark } from '@/components/brand/logo'
import { cn } from '@/lib/utils'

const DEFAULT_STEPS = [
  'Reading your academic background',
  'Mapping interests and personality',
  'Scoring aptitude and work style',
  'Matching against career pathways',
  'Estimating skill gaps and salaries',
]

export function Analyzing({ title = 'Analyzing your profile', steps = DEFAULT_STEPS }: { title?: string; steps?: string[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((a) => Math.min(a + 1, steps.length - 1)), 2200)
    return () => clearInterval(id)
  }, [steps.length])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="panel relative mx-auto flex w-full max-w-lg flex-col items-center gap-8 overflow-hidden px-6 py-12"
      role="status"
      aria-live="polite"
    >
      <div aria-hidden="true" className="ambient-glow pointer-events-none absolute inset-0" />
      <div className="relative flex size-24 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/15 [animation-duration:2.4s]" />
        <span className="absolute inset-2 rounded-full border border-primary/40" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-highlight [animation-duration:1.6s]" />
        <LogoMark className="size-12" />
      </div>
      <div className="relative flex flex-col items-center gap-1 text-center">
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">This usually takes 10 to 30 seconds.</p>
      </div>
      <ol className="relative flex w-full flex-col gap-2.5">
        {steps.map((step, i) => (
          <li
            key={step}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              i === active ? 'bg-primary/10 text-foreground' : i < active ? 'text-foreground/80' : 'text-muted-foreground/60',
            )}
          >
            {i < active ? (
              <Check className="size-4 text-highlight" aria-hidden="true" />
            ) : i === active ? (
              <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
            ) : (
              <span className="size-4 rounded-full border border-border" aria-hidden="true" />
            )}
            {step}
          </li>
        ))}
      </ol>
    </motion.div>
  )
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="panel flex flex-col items-center gap-4 border-destructive/30 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-foreground">Something went wrong</h2>
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Try again
      </button>
    </div>
  )
}
