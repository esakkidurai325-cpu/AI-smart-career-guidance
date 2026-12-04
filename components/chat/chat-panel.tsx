'use client'

import { useEffect, useRef, useState } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, type UIMessage } from 'ai'
import { ArrowUp, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/components/brand/logo'
import { useAssessment, useProfile, useRecommendations } from '@/lib/store'
import { cn } from '@/lib/utils'

const SUGGESTIONS = [
  'Which career suits me best and why?',
  'Should I pursue a master’s degree?',
  'How do I get my first internship?',
  'What skills should I learn this month?',
]

export function ChatPanel({
  id,
  initialMessages,
  onSave,
}: {
  id: string
  initialMessages: UIMessage[]
  onSave: (messages: UIMessage[]) => void
}) {
  const { data: profile } = useProfile()
  const { data: assessment } = useAssessment()
  const { data: recs } = useRecommendations()
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status, stop, error } = useChat({
    id,
    messages: initialMessages,
    transport: new DefaultChatTransport({ api: '/api/chat' }),
    onFinish: ({ messages: all }) => onSave(all),
  })

  const busy = status === 'submitted' || status === 'streaming'

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const send = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    sendMessage(
      { text: trimmed },
      {
        body: {
          context: {
            profile: profile ?? null,
            assessment: assessment ?? null,
            topCareers: recs?.careers.map((c) => c.title) ?? [],
          },
        },
      },
    )
    setInput('')
  }

  return (
    <div className="panel flex min-h-0 flex-1 flex-col overflow-hidden">
      <div ref={scrollRef} className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4 md:p-6" aria-live="polite">
        {messages.length === 0 ? (
          <div className="m-auto flex max-w-lg flex-col items-center gap-5 py-8 text-center">
            <LogoMark className="size-12" />
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-xl font-semibold text-foreground">Ask Nova anything about your career</h2>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {profile?.name
                  ? `Nova knows your profile, ${profile.name.trim().split(/\s+/)[0]}, and tailors every answer to you.`
                  : 'Complete your profile so Nova can tailor answers to your background.'}
              </p>
            </div>
            <div className="grid w-full gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="rounded-xl border border-border bg-secondary/50 px-3.5 py-3 text-left text-sm text-foreground transition-colors hover:border-primary/50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => <MessageBubble key={m.id} message={m} />)
        )}
        {status === 'submitted' ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <LogoMark className="size-6" />
            <span className="flex gap-1" aria-label="Nova is thinking">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-bounce rounded-full bg-highlight"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
            </span>
          </div>
        ) : null}
        {error ? (
          <p role="alert" className="rounded-lg bg-destructive/15 px-3 py-2 text-sm text-destructive">
            Nova couldn&apos;t respond. Please try again.
          </p>
        ) : null}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
        className="flex items-end gap-2 border-t border-border bg-surface/60 p-3"
      >
        <label htmlFor="chat-input" className="sr-only">
          Message Nova
        </label>
        <textarea
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              e.preventDefault()
              send(input)
            }
          }}
          rows={1}
          maxLength={2000}
          placeholder="Ask about careers, skills, degrees, interviews..."
          className="max-h-40 min-h-11 flex-1 resize-none rounded-xl border border-input bg-secondary/60 px-3.5 py-2.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
        {busy ? (
          <Button type="button" size="icon-lg" variant="secondary" onClick={() => stop()} aria-label="Stop response">
            <Square className="size-4" aria-hidden="true" />
          </Button>
        ) : (
          <Button type="submit" size="icon-lg" disabled={!input.trim()} aria-label="Send message">
            <ArrowUp className="size-4" aria-hidden="true" />
          </Button>
        )}
      </form>
    </div>
  )
}

function MessageBubble({ message }: { message: UIMessage }) {
  const isUser = message.role === 'user'
  const text = message.parts.map((p) => (p.type === 'text' ? p.text : '')).join('')
  if (!text) return null

  return (
    <div className={cn('flex gap-3', isUser && 'justify-end')}>
      {!isUser ? <LogoMark className="mt-0.5 size-7 shrink-0" /> : null}
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
          isUser ? 'rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md bg-secondary/70 text-foreground',
        )}
      >
        {isUser ? <p className="whitespace-pre-wrap">{text}</p> : <FormattedText text={text} />}
      </div>
    </div>
  )
}

function renderInline(line: string) {
  return line.split(/(\*\*[^*]+\*\*)/g).map((chunk, i) =>
    chunk.startsWith('**') && chunk.endsWith('**') ? (
      <strong key={i} className="font-semibold text-foreground">
        {chunk.slice(2, -2)}
      </strong>
    ) : (
      chunk
    ),
  )
}

function FormattedText({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/)
  return (
    <div className="flex flex-col gap-2.5">
      {blocks.map((block, bi) => {
        const lines = block.split('\n').filter(Boolean)
        const isList = lines.length > 0 && lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l))
        if (isList) {
          return (
            <ul key={bi} className="flex flex-col gap-1.5">
              {lines.map((l, li) => (
                <li key={li} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-highlight" aria-hidden="true" />
                  <span>{renderInline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ''))}</span>
                </li>
              ))}
            </ul>
          )
        }
        return (
          <p key={bi} className="whitespace-pre-wrap">
            {renderInline(block.replace(/^#+\s*/gm, ''))}
          </p>
        )
      })}
    </div>
  )
}
