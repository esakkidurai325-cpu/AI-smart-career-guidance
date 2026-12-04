'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/careers', label: 'Explore Careers' },
  { href: '/assessment', label: 'AI Assessment' },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#about', label: 'About Us' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/signin" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'px-3')}>
            Sign In
          </Link>
          <Link href="/profile" className={cn(buttonVariants({ size: 'lg' }), 'px-4')}>
            Get Started
          </Link>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72 gap-6 bg-sidebar p-5">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <Logo />
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-2">
            <Link
              href="/signin"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11')}
            >
              Sign In
            </Link>
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: 'lg' }), 'h-11')}
            >
              Get Started
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
