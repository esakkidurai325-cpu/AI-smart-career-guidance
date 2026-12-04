'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Compass, Menu } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { APP_NAV } from '@/components/app/nav-items'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { useProfile } from '@/lib/store'
import { cn } from '@/lib/utils'

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <nav aria-label="App" className="flex flex-col gap-1">
      {APP_NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              active
                ? 'bg-primary/14 text-foreground ring-1 ring-primary/30'
                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
            )}
          >
            <Icon
              className={cn('size-4', active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')}
              aria-hidden="true"
            />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

function SidebarFooter() {
  const { data: profile } = useProfile()
  const initials = profile?.name
    ? profile.name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : null

  return (
    <div className="flex flex-col gap-3">
      <Link
        href="/careers"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
      >
        <Compass className="size-4" aria-hidden="true" />
        Explore Careers
      </Link>
      <Link
        href="/profile"
        className="flex items-center gap-3 rounded-xl border border-sidebar-border bg-secondary/50 p-3 transition-colors hover:bg-secondary"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-primary/20 text-xs font-semibold text-foreground ring-1 ring-primary/40">
          {initials ?? '?'}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium text-foreground">{profile?.name ?? 'Guest student'}</span>
          <span className="truncate text-xs text-muted-foreground">
            {profile ? profile.fieldOfStudy || profile.educationLevel || 'Profile saved' : 'Create your profile'}
          </span>
        </span>
      </Link>
    </div>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between gap-6 border-r border-sidebar-border bg-sidebar px-4 py-5 lg:flex">
        <div className="flex flex-col gap-8">
          <Logo className="px-2" />
          <NavList />
        </div>
        <SidebarFooter />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md lg:hidden">
          <Logo />
          <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open navigation">
            <Menu className="size-5" />
          </Button>
        </header>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent side="left" className="w-72 gap-6 bg-sidebar p-5">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Logo />
            <NavList onNavigate={() => setOpen(false)} />
            <div className="mt-auto">
              <SidebarFooter />
            </div>
          </SheetContent>
        </Sheet>

        <main className="relative flex-1">
          <div aria-hidden="true" className="ambient-glow pointer-events-none absolute inset-x-0 top-0 h-96 opacity-60" />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 md:px-8 md:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
