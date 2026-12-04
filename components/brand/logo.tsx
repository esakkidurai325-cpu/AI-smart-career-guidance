import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative flex size-8 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/40',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4.5" fill="none">
        <path
          d="M12 2.5l1.9 6.1 6.1 1.9-6.1 1.9L12 18.5l-1.9-6.1-6.1-1.9 6.1-1.9L12 2.5z"
          className="fill-primary"
        />
        <circle cx="19" cy="19" r="2" className="fill-highlight" />
      </svg>
    </span>
  )
}

export function Logo({ href = '/', className }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cn('flex items-center gap-2.5 rounded-md focus-visible:outline-2', className)}
      aria-label="CareerNova AI home"
    >
      <LogoMark />
      <span className="font-heading text-base font-semibold tracking-tight text-foreground">
        CareerNova<span className="text-highlight"> AI</span>
      </span>
    </Link>
  )
}
