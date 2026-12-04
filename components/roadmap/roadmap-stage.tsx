'use client'

import { motion } from 'motion/react'
import { Award, BookOpen, Check, Clock } from 'lucide-react'
import type { Roadmap } from '@/lib/schemas'
import { cn } from '@/lib/utils'

type Stage = Roadmap['stages'][number]

const LEVEL_TONE: Record<Stage['level'], string> = {
  Beginner: 'bg-highlight text-background',
  Intermediate: 'bg-primary text-primary-foreground',
  Advanced: 'bg-violet text-primary-foreground',
}

export function RoadmapStage({
  stage,
  index,
  isLast,
  isDone,
  onToggle,
}: {
  stage: Stage
  index: number
  isLast: boolean
  isDone: (milestoneIndex: number) => boolean
  onToggle: (milestoneIndex: number, title: string) => void
}) {
  const completed = stage.milestones.filter((_, i) => isDone(i)).length

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="relative flex gap-4"
    >
      <div className="flex flex-col items-center">
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full font-heading text-sm font-semibold',
            LEVEL_TONE[stage.level],
          )}
        >
          {index + 1}
        </span>
        {!isLast ? <span className="w-px flex-1 bg-border" aria-hidden="true" /> : null}
      </div>

      <article className="panel mb-2 flex min-w-0 flex-1 flex-col gap-5 p-5 md:p-6">
        <header className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium uppercase tracking-[0.14em] text-highlight">{stage.level}</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock className="size-3.5" aria-hidden="true" />
              {stage.duration}
            </span>
            <span className="text-muted-foreground">
              · {completed}/{stage.milestones.length} done
            </span>
          </div>
          <h3 className="text-balance font-heading text-lg font-semibold text-foreground">{stage.title}</h3>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{stage.focus}</p>
        </header>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium text-foreground">Milestones</legend>
          {stage.milestones.map((m, mi) => {
            const done = isDone(mi)
            return (
              <button
                key={m.title}
                type="button"
                role="checkbox"
                aria-checked={done}
                onClick={() => onToggle(mi, m.title)}
                className={cn(
                  'flex items-start gap-3 rounded-xl border p-3 text-left transition-colors',
                  done ? 'border-highlight/40 bg-highlight/8' : 'border-border bg-secondary/40 hover:border-primary/40',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border',
                    done ? 'border-highlight bg-highlight text-background' : 'border-muted-foreground/50',
                  )}
                  aria-hidden="true"
                >
                  {done ? <Check className="size-3.5" /> : null}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className={cn('text-sm font-medium', done ? 'text-muted-foreground line-through' : 'text-foreground')}>
                    {m.title}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{m.description}</span>
                </span>
              </button>
            )
          })}
        </fieldset>

        <div className="grid gap-4 md:grid-cols-2">
          <ResourceList
            icon={BookOpen}
            title="Courses"
            items={stage.courses.map((c) => ({ name: c.title, provider: c.provider, free: c.free }))}
          />
          <ResourceList
            icon={Award}
            title="Certifications"
            items={stage.certifications.map((c) => ({ name: c.name, provider: c.provider, free: c.free }))}
          />
        </div>
      </article>
    </motion.li>
  )
}

function ResourceList({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof BookOpen
  title: string
  items: { name: string; provider: string; free: boolean }[]
}) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Icon className="size-4 text-primary" aria-hidden="true" />
        {title}
      </h4>
      <ul className="flex flex-col gap-2">
        {items.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-3 rounded-lg bg-surface/70 p-2.5">
            <span className="flex flex-col">
              <span className="text-sm text-foreground">{item.name}</span>
              <span className="text-xs text-muted-foreground">{item.provider}</span>
            </span>
            <span
              className={cn(
                'shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
                item.free ? 'bg-highlight/15 text-highlight' : 'bg-secondary text-muted-foreground',
              )}
            >
              {item.free ? 'Free' : 'Paid'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
