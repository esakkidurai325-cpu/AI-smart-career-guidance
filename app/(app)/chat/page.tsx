'use client'

import { useState } from 'react'
import type { UIMessage } from 'ai'
import { MessageSquarePlus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoadingPanel, PageHeader } from '@/components/app/page-header'
import { ChatPanel } from '@/components/chat/chat-panel'
import { logActivity, useConversations } from '@/lib/store'
import { timeAgo } from '@/lib/format'
import { cn } from '@/lib/utils'

function titleFrom(messages: UIMessage[]) {
  const first = messages.find((m) => m.role === 'user')
  const text = first?.parts.map((p) => (p.type === 'text' ? p.text : '')).join('') ?? 'New conversation'
  return text.length > 48 ? `${text.slice(0, 47)}…` : text
}

export default function ChatPage() {
  const { data: conversations, ready, save } = useConversations()
  const [activeId, setActiveId] = useState<string>(() => crypto.randomUUID())

  if (!ready) return <LoadingPanel lines={4} />

  const active = conversations?.find((c) => c.id === activeId)

  const persist = (messages: UIMessage[]) => {
    const isNew = !conversations?.some((c) => c.id === activeId)
    save((prev) => {
      const entry = { id: activeId, title: titleFrom(messages), messages, updatedAt: new Date().toISOString() }
      return [entry, ...prev.filter((c) => c.id !== activeId)].slice(0, 20)
    })
    if (isNew) logActivity('chat', `Asked Nova: ${titleFrom(messages)}`)
  }

  const remove = (id: string) => {
    save((prev) => prev.filter((c) => c.id !== id))
    if (id === activeId) setActiveId(crypto.randomUUID())
  }

  return (
    <>
      <PageHeader
        eyebrow="Module 7"
        title="AI career chat"
        description="Talk to Nova, your personal career advisor. It uses your profile and recommendations for context."
        actions={
          <Button variant="outline" className="gap-2" onClick={() => setActiveId(crypto.randomUUID())}>
            <MessageSquarePlus className="size-4" aria-hidden="true" />
            New chat
          </Button>
        }
      />
      <div className="flex h-[calc(100dvh-15rem)] min-h-[480px] gap-4">
        {conversations && conversations.length > 0 ? (
          <aside className="panel hidden w-64 shrink-0 flex-col overflow-hidden lg:flex" aria-label="Past conversations">
            <h2 className="border-b border-border px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              History
            </h2>
            <ul className="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
              {conversations.map((c) => (
                <li key={c.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => setActiveId(c.id)}
                    aria-current={c.id === activeId ? 'true' : undefined}
                    className={cn(
                      'flex w-full flex-col gap-0.5 rounded-lg px-3 py-2 pr-9 text-left transition-colors',
                      c.id === activeId ? 'bg-primary/15' : 'hover:bg-secondary',
                    )}
                  >
                    <span className="line-clamp-1 text-sm text-foreground">{c.title}</span>
                    <span className="text-xs text-muted-foreground">{timeAgo(c.updatedAt)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(c.id)}
                    aria-label={`Delete conversation ${c.title}`}
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:text-destructive focus-visible:opacity-100 group-hover:opacity-100"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
        <ChatPanel key={activeId} id={activeId} initialMessages={active?.messages ?? []} onSave={persist} />
      </div>
    </>
  )
}
