'use client'

import { useId, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function FormSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="panel grid gap-6 p-5 md:grid-cols-[220px_1fr] md:p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold text-foreground">{title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  )
}

export function ChipGroup({
  label,
  options,
  value,
  onChange,
  max,
}: {
  label: string
  options: readonly string[]
  value: string[]
  onChange: (next: string[]) => void
  max?: number
}) {
  const labelId = useId()
  const toggle = (option: string) => {
    if (value.includes(option)) onChange(value.filter((v) => v !== option))
    else if (!max || value.length < max) onChange([...value, option])
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        <span id={labelId} className="text-sm font-medium text-foreground">
          {label}
        </span>
        {max ? (
          <span className="text-xs text-muted-foreground">
            {value.length}/{max}
          </span>
        ) : null}
      </div>
      <div role="group" aria-labelledby={labelId} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const selected = value.includes(option)
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(option)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-sm transition-colors',
                selected
                  ? 'border-primary/60 bg-primary/15 text-foreground'
                  : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/30 hover:text-foreground',
              )}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function TagInput({
  label,
  placeholder,
  value,
  onChange,
  suggestions = [],
}: {
  label: string
  placeholder: string
  value: string[]
  onChange: (next: string[]) => void
  suggestions?: readonly string[]
}) {
  const id = useId()
  const [draft, setDraft] = useState('')

  const add = (raw: string) => {
    const tag = raw.trim()
    if (!tag || value.some((v) => v.toLowerCase() === tag.toLowerCase()) || value.length >= 20) return
    onChange([...value, tag])
    setDraft('')
  }

  const remaining = suggestions.filter((s) => !value.includes(s)).slice(0, 8)

  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="flex gap-2">
        <Input
          id={id}
          value={draft}
          placeholder={placeholder}
          maxLength={60}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
              e.preventDefault()
              add(draft)
            }
          }}
          className="h-10"
        />
        <Button type="button" variant="outline" className="h-10 px-3" onClick={() => add(draft)} aria-label={`Add ${label}`}>
          <Plus className="size-4" />
        </Button>
      </div>
      {value.length ? (
        <ul className="flex flex-wrap gap-2">
          {value.map((tag) => (
            <li
              key={tag}
              className="flex items-center gap-1 rounded-full bg-primary/15 py-1 pl-3 pr-1.5 text-sm text-foreground ring-1 ring-primary/40"
            >
              {tag}
              <button
                type="button"
                onClick={() => onChange(value.filter((v) => v !== tag))}
                className="rounded-full p-0.5 text-muted-foreground hover:bg-primary/20 hover:text-foreground"
                aria-label={`Remove ${tag}`}
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {remaining.length ? (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground">Suggestions:</span>
          {remaining.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              className="rounded-full border border-dashed border-border px-2.5 py-0.5 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
            >
              + {s}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="text-xs text-destructive">
      {message}
    </p>
  )
}

export const selectClass =
  'h-10 w-full rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&>option]:bg-popover'
