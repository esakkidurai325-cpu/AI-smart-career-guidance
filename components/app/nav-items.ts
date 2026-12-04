import {
  BarChart3,
  Compass,
  LayoutDashboard,
  ListChecks,
  MessageSquareText,
  Route,
  Sparkles,
  UserRound,
} from 'lucide-react'

export const APP_NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/profile', label: 'My Profile', icon: UserRound },
  { href: '/assessment', label: 'AI Assessment', icon: ListChecks },
  { href: '/recommendations', label: 'Recommendations', icon: Sparkles },
  { href: '/skills', label: 'Skill Gap Analysis', icon: Compass },
  { href: '/roadmap', label: 'Learning Roadmap', icon: Route },
  { href: '/insights', label: 'Industry Insights', icon: BarChart3 },
  { href: '/chat', label: 'AI Career Chat', icon: MessageSquareText },
] as const
