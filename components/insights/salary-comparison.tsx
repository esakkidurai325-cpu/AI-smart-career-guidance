'use client'

import { useState } from 'react'
import { SALARY_LOCATIONS, SALARY_ROLES } from '@/lib/insights-data'
import { formatMoney } from '@/lib/format'
import { cn } from '@/lib/utils'

export function SalaryComparison() {
  const [locationId, setLocationId] = useState<string>('us')
  const location = SALARY_LOCATIONS.find((l) => l.id === locationId) ?? SALARY_LOCATIONS[0]
  const max = Math.max(...SALARY_ROLES.map((r) => r.senior))

  return (
    <section className="panel flex flex-col gap-5 p-5 md:p-6" aria-labelledby="salary-title">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-1">
          <h2 id="salary-title" className="text-base font-semibold text-foreground">
            Salary comparison
          </h2>
          <p className="text-sm text-muted-foreground">Annual pay from entry to senior level in {location.label}</p>
        </div>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Location
          <select
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            className="h-9 rounded-lg border border-input bg-secondary px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {SALARY_LOCATIONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label} ({l.currency})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-full bg-highlight" aria-hidden="true" />
          Entry
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-4 rounded-full bg-primary/50" aria-hidden="true" />
          Mid to senior range
        </span>
      </div>

      <ul className="flex flex-col gap-4">
        {SALARY_ROLES.map((r) => {
          const conv = (n: number) => Math.round(n * location.multiplier)
          return (
            <li key={r.role} className="grid gap-1.5 md:grid-cols-[200px_1fr_auto] md:items-center md:gap-4">
              <span className="text-sm font-medium text-foreground">{r.role}</span>
              <div className="relative h-3 rounded-full bg-secondary" aria-hidden="true">
                <div
                  className="absolute inset-y-0 rounded-full bg-primary/50"
                  style={{ left: `${(r.entry / max) * 100}%`, width: `${((r.senior - r.entry) / max) * 100}%` }}
                />
                <div className="absolute inset-y-0 left-0 rounded-full bg-highlight" style={{ width: `${(r.entry / max) * 100}%` }} />
              </div>
              <span className={cn('text-sm tabular-nums text-muted-foreground md:text-right')}>
                {formatMoney(conv(r.entry), location.currency)} – {formatMoney(conv(r.senior), location.currency)}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
