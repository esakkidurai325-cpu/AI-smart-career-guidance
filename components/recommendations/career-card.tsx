'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import { BriefcaseBusiness, ChevronDown, Compass, GraduationCap, Route, TrendingUp, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProgressRing } from '@/components/app/progress-ring'
import { useFocusCareer } from '@/lib/store'
import { formatMoney, readiness } from '@/lib/format'
import type { Career } from '@/lib/schemas'
import { cn } from '@/lib/utils'

const DEMAND_STYLE: Record<Career['demand'], string> = {
  'Very High': 'bg-highlight/15 text-highlight ring-highlight/30',
  High: 'bg-primary/15 text-primary ring-primary/30',
  Moderate: 'bg-violet/15 text-violet ring-violet/30',
}

export function CareerCard({ career, rank, index }: { career: Career; rank: number; index: number }) {
  const router = useRouter()
  const { save: setFocus } = useFocusCareer()
  const [open, setOpen] = useState(rank === 1)
  const ready = readiness(career.skillGap)

  const goTo = (path: string) => {
    setFocus(career.title)
    router.push(path)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn('panel overflow-hidden', rank === 1 && 'ring-1 ring-primary/40')}
    >
      <div className="flex flex-col gap-5 p-5 md:flex-row md:items-center md:p-6">
        <ProgressRing value={career.match} size={92} stroke={8} label="match" tone={rank === 1 ? 'highlight' : 'primary'} />
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">#{rank}</span>
            <span className="text-xs text-muted-foreground">{career.field}</span>
            <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium ring-1', DEMAND_STYLE[career.demand])}>
              {career.demand} demand
            </span>
            {rank === 1 ? (
              <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">Best match</span>
            ) : null}
          </div>
          <h3 className="text-balance font-heading text-xl font-semibold text-foreground">{career.title}</h3>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{career.summary}</p>
        </div>
        <dl className="grid grid-cols-2 gap-4 md:w-56 md:grid-cols-1 md:gap-2 md:text-right">
          <div>
            <dt className="text-xs text-muted-foreground">Entry to senior salary</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">
              {formatMoney(career.salary.entry, career.salary.currency)} – {formatMoney(career.salary.senior, career.salary.currency)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Your readiness</dt>
            <dd className="text-sm font-semibold tabular-nums text-foreground">{ready}%</dd>
          </div>
        </dl>
      </div>

      <div className="border-t border-border bg-surface/40 px-5 py-4 md:px-6">
        <p className="text-pretty text-sm leading-relaxed text-foreground/90">
          <span className="font-medium text-highlight">Why it fits you: </span>
          {career.reasoning}
        </p>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="grid gap-5 border-t border-border p-5 md:grid-cols-2 md:p-6">
              <DetailList icon={GraduationCap} title="Qualifications" items={career.qualifications} />
              <DetailList icon={BriefcaseBusiness} title="Job roles to target" items={career.jobRoles} />
              <div className="flex flex-col gap-2.5">
                <h4 className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Wrench className="size-4 text-primary" aria-hidden="true" />
                  Key technical skills
                </h4>
                <ul className="flex flex-wrap gap-1.5">
                  {career.technicalSkills.map((s) => (
                    <li key={s} className="rounded-md bg-secondary px-2 py-1 text-xs text-foreground">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-2.5">
                <h4 className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <TrendingUp className="size-4 text-primary" aria-hidden="true" />
                  Salary and outlook
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {(['entry', 'mid', 'senior'] as const).map((level) => (
                    <div key={level} className="rounded-lg bg-secondary/60 p-2.5">
                      <p className="text-xs capitalize text-muted-foreground">{level}</p>
                      <p className="text-sm font-semibold tabular-nums text-foreground">
                        {formatMoney(career.salary[level], career.salary.currency)}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{career.outlook}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex flex-col gap-2 border-t border-border p-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 self-start text-muted-foreground"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
        >
          {open ? 'Hide details' : 'Show details'}
          <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => goTo('/skills')}>
            <Compass className="size-4" aria-hidden="true" />
            Skill gap
          </Button>
          <Button size="sm" className="gap-1.5" onClick={() => goTo('/roadmap')}>
            <Route className="size-4" aria-hidden="true" />
            Build roadmap
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

function DetailList({ icon: Icon, title, items }: { icon: typeof Wrench; title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      <h4 className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Icon className="size-4 text-primary" aria-hidden="true" />
        {title}
      </h4>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
