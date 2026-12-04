'use client'

import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import { IN_DEMAND_SKILLS, type SkillCategory } from '@/lib/insights-data'
import { cn } from '@/lib/utils'

const FILTERS: ('All' | SkillCategory)[] = ['All', 'Technical', 'AI', 'Business', 'Human']

export function InDemandSkills() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const skills = IN_DEMAND_SKILLS.filter((s) => filter === 'All' || s.category === filter)
    .sort((a, b) => b.demand - a.demand)
    .slice(0, 8)

  return (
    <section className="panel flex flex-col gap-4 p-5" aria-labelledby="skills-title">
      <div className="flex flex-col gap-1">
        <h2 id="skills-title" className="text-base font-semibold text-foreground">
          Most in-demand skills
        </h2>
        <p className="text-sm text-muted-foreground">Employer demand index and year-over-year change</p>
      </div>
      <div role="tablist" aria-label="Filter skills by category" className="flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium transition-colors',
              filter === f ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground hover:text-foreground',
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="flex flex-col gap-3">
        {skills.map((s) => (
          <li key={s.skill} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="text-foreground">{s.skill}</span>
              <span className="flex items-center gap-1 text-xs tabular-nums text-highlight">
                <TrendingUp className="size-3.5" aria-hidden="true" />+{s.change}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-secondary" aria-hidden="true">
              <div className="h-full rounded-full bg-primary" style={{ width: `${s.demand}%` }} />
            </div>
            <span className="sr-only">Demand index {s.demand} of 100</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
