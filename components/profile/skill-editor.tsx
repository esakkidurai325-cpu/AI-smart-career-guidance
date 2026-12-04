'use client'

import { useId, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Skill = { name: string; level: number }

const LEVELS = ['Beginner', 'Basic', 'Intermediate', 'Advanced', 'Expert']
const SUGGESTED = ['Python', 'JavaScript', 'SQL', 'Excel', 'Figma', 'Java', 'C++', 'Data Analysis', 'React', 'AutoCAD']

export function SkillEditor({ value, onChange }: { value: Skill[]; onChange: (next: Skill[]) => void }) {
  const id = useId()
  const [draft, setDraft] = useState('')

  const add = (raw: string) => {
    const name = raw.trim()
    if (!name || value.some((s) => s.name.toLowerCase() === name.toLowerCase()) || value.length >= 30) return
    onChange([...value, { name, level: 2 }])
    setDraft('')
  }

  const setLevel = (name: string, level: number) =>
    onChange(value.map((s) => (s.name === name ? { ...s, level } : s)))

  return (
    <div className="flex flex-col gap-3">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        Technical skills and proficiency
      </label>
      <div className="flex gap-2">
        <Input
          id={id}
          value={draft}
          maxLength={60}
          placeholder="e.g. Python, Figma, Excel"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
              e.preventDefault()
              add(draft)
            }
          }}
          className="h-10"
        />
        <Button type="button" variant="outline" className="h-10 px-3" onClick={() => add(draft)} aria-label="Add skill">
          <Plus className="size-4" />
        </Button>
      </div>

      {value.length ? (
        <ul className="flex flex-col gap-2">
          {value.map((skill) => (
            <li
              key={skill.name}
              className="flex flex-col gap-2 rounded-xl border border-border bg-secondary/40 p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="text-sm font-medium text-foreground">{skill.name}</span>
              <div className="flex items-center gap-2">
                <div role="radiogroup" aria-label={`${skill.name} proficiency`} className="flex gap-1">
                  {LEVELS.map((label, i) => {
                    const level = i + 1
                    const active = skill.level >= level
                    return (
                      <button
                        key={label}
                        type="button"
                        role="radio"
                        aria-checked={skill.level === level}
                        aria-label={label}
                        title={label}
                        onClick={() => setLevel(skill.name, level)}
                        className={cn(
                          'h-2.5 w-7 rounded-full transition-colors',
                          active ? 'bg-primary' : 'bg-secondary hover:bg-primary/40',
                        )}
                      />
                    )
                  })}
                </div>
                <span className="w-20 text-xs text-muted-foreground">{LEVELS[skill.level - 1]}</span>
                <button
                  type="button"
                  onClick={() => onChange(value.filter((s) => s.name !== skill.name))}
                  className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                  aria-label={`Remove ${skill.name}`}
                >
                  <X className="size-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs text-muted-foreground">Quick add:</span>
        {SUGGESTED.filter((s) => !value.some((v) => v.name === s))
          .slice(0, 8)
          .map((s) => (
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
    </div>
  )
}
