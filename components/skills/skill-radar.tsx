'use client'

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'

export function SkillRadar({ data }: { data: { skill: string; required: number; current: number }[] }) {
  const chartData = data.map((d) => ({
    ...d,
    label: d.skill.length > 16 ? `${d.skill.slice(0, 15)}…` : d.skill,
  }))

  return (
    <div className="h-72 w-full md:h-80" role="img" aria-label="Radar chart comparing your skills to required levels">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={chartData} outerRadius="72%">
          <PolarGrid stroke="var(--border)" />
          <PolarAngleAxis dataKey="label" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} />
          <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: 'var(--popover)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              color: 'var(--foreground)',
              fontSize: 12,
            }}
          />
          <Radar name="Required" dataKey="required" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.15} />
          <Radar name="You" dataKey="current" stroke="var(--highlight)" fill="var(--highlight)" fillOpacity={0.3} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
