import Link from 'next/link'
import { Logo } from '@/components/brand/logo'

const GROUPS = [
  {
    title: 'Platform',
    links: [
      { href: '/assessment', label: 'AI Assessment' },
      { href: '/recommendations', label: 'Recommendations' },
      { href: '/roadmap', label: 'Learning Roadmap' },
      { href: '/chat', label: 'Career Chat' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { href: '/careers', label: 'Career Library' },
      { href: '/insights', label: 'Industry Insights' },
      { href: '/skills', label: 'Skill Gap Analyzer' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/#about', label: 'About Us' },
      { href: '/#how-it-works', label: 'How It Works' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:flex-row md:justify-between md:px-8">
        <div className="flex max-w-xs flex-col gap-3">
          <Logo />
          <p className="text-sm leading-relaxed text-muted-foreground">
            AI-powered career guidance for students and graduates.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {GROUPS.map((g) => (
            <div key={g.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-foreground">{g.title}</h3>
              <ul className="flex flex-col gap-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground md:px-8">
          {'© 2026 CareerNova AI. Guidance is AI-generated — verify key decisions with a trusted mentor.'}
        </p>
      </div>
    </footer>
  )
}
