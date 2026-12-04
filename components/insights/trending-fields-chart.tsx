'use client'

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { TRENDING_FIELDS } from '@/lib/insights-data'

export function TrendingFieldsChart() {
  return (
    <section className="panel flex flex-col gap-4 p-5" aria-labelledby="trending-title">
      <div className="flex flex-col gap-1">
        <h2 id="trending-title" className="text-base font-semibold text-foreground">
          Trending career fields
        </h2>
        <p className="text-sm text-muted-foreground">Projected job growth over the next five years</p>
      </div>
      <div className="h-80 w-full" role="img" aria-label="Bar chart of projected growth by career field">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={TRENDING_FIELDS} layout="vertical" margin={{ left: 8, right: 24 }}>
            <CartesianGrid horizontal={false} stroke="var(--border)" />
            <XAxis type="number" unit="%" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis
              type="category"
              dataKey="field"
              width={130}
              tick={{ fill: 'var(--foreground)', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'var(--secondary)' }}
              formatter={(value, _name, item) => [`+${value}% growth · ${item.payload.openings} openings`, '']}
              contentStyle={{
                background: 'var(--popover)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                color: 'var(--foreground)',
                fontSize: 12,
              }}
            />
            <Bar dataKey="growth" radius={[0, 6, 6, 0]} barSize={18}>
              {TRENDING_FIELDS.map((f, i) => (
                <Cell key={f.field} fill={i < 3 ? 'var(--highlight)' : 'var(--primary)'} fillOpacity={i < 3 ? 1 : 0.75} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
