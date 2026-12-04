'use client'

import type { Career } from '@/lib/schemas'
import { cn } from '@/lib/utils'

export function CareerSelector({
  careers,
  value,
  onChange,
}: {
  careers: Career[]
  value: string
  onChange: (title: string) => void
}) {
  return (
    <div role="tablist" aria-label="Select a career" className="flex gap-2 overflow-x-auto pb-1">
      {careers.map((c) => {
        const active = c.title === value
        return (
          <button
            key={c.title}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(c.title)}
            className={cn(
              'flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors',
              active
                ? 'border-primary/60 bg-primary/15 text-foreground'
                : 'border-border bg-secondary/40 text-muted-foreground hover:text-foreground',
            )}
          >
            {c.title}
            <span className={cn('text-xs tabular-nums', active ? 'text-highlight' : 'text-muted-foreground')}>
              {c.match}%
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function useSelectedCareer(careers: Career[] | undefined, focus: string | null | undefined) {
  if (!careers?.length) return undefined
  return careers.find((c) => c.title === focus) ?? careers[0]
}
