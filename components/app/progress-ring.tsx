'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

export function ProgressRing({
  value,
  size = 120,
  stroke = 10,
  label,
  className,
  tone = 'primary',
}: {
  value: number
  size?: number
  stroke?: number
  label?: string
  className?: string
  tone?: 'primary' | 'highlight' | 'violet'
}) {
  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const toneClass = { primary: 'stroke-primary', highlight: 'stroke-highlight', violet: 'stroke-violet' }[tone]

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label ?? 'Progress'}: ${clamped}%`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          className="fill-none stroke-secondary"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeLinecap="round"
          className={cn('fill-none', toneClass)}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (clamped / 100) * circumference }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-2xl font-semibold tabular-nums text-foreground">{clamped}%</span>
        {label ? <span className="text-xs text-muted-foreground">{label}</span> : null}
      </div>
    </div>
  )
}
