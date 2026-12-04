import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        {eyebrow ? (
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-highlight">{eyebrow}</p>
        ) : null}
        <h1 className="text-balance text-2xl font-semibold text-foreground md:text-3xl">{title}</h1>
        {description ? (
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  )
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  href,
  cta,
}: {
  icon: LucideIcon
  title: string
  description: string
  href: string
  cta: string
}) {
  return (
    <div className="panel flex flex-col items-center gap-4 px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-xl bg-primary/12 ring-1 ring-primary/30">
        <Icon className="size-6 text-primary" aria-hidden="true" />
      </span>
      <div className="flex max-w-md flex-col gap-1.5">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <Link href={href} className={cn(buttonVariants({ size: 'lg' }), 'px-4')}>
        {cta}
      </Link>
    </div>
  )
}

export function LoadingPanel({ lines = 3 }: { lines?: number }) {
  return (
    <div className="panel flex flex-col gap-3 p-6" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="h-5 w-1/3 animate-pulse rounded-md bg-secondary" />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-3.5 animate-pulse rounded-md bg-secondary/70" style={{ width: `${90 - i * 12}%` }} />
      ))}
    </div>
  )
}
