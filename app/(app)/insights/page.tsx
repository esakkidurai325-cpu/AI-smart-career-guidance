import type { Metadata } from 'next'
import { PageHeader } from '@/components/app/page-header'
import { TrendingFieldsChart } from '@/components/insights/trending-fields-chart'
import { InDemandSkills } from '@/components/insights/in-demand-skills'
import { SalaryComparison } from '@/components/insights/salary-comparison'
import { EMERGING_TECH } from '@/lib/insights-data'

export const metadata: Metadata = {
  title: 'Industry Insights',
  description: 'Trending career fields, in-demand skills, emerging technologies and salary comparisons.',
}

export default function InsightsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 6"
        title="Industry insights"
        description="Where the job market is heading: fast-growing fields, the skills employers want, and how pay compares worldwide."
      />

      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <TrendingFieldsChart />
        <InDemandSkills />
      </div>

      <section aria-labelledby="emerging-title" className="flex flex-col gap-3">
        <h2 id="emerging-title" className="text-base font-semibold text-foreground">
          Emerging technologies
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {EMERGING_TECH.map((t) => (
            <li key={t.name} className="panel flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-heading text-base font-semibold text-foreground">{t.name}</h3>
                <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-xs text-highlight">{t.maturity}</span>
              </div>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{t.description}</p>
              <div className="mt-auto flex flex-wrap gap-1.5">
                {t.roles.map((r) => (
                  <span key={r} className="rounded-md bg-primary/12 px-2 py-1 text-xs text-foreground">
                    {r}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <SalaryComparison />
      <p className="text-xs leading-relaxed text-muted-foreground">
        Figures are indicative estimates compiled from public labour-market reports and are intended for planning, not
        as exact offers.
      </p>
    </>
  )
}
