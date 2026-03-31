import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts'
import styles from './WeekChart.module.css'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipDay}>{label}</div>
      <div className={styles.tooltipVal}>{payload[0].value}%</div>
    </div>
  )
}

export default function WeekChart({ weekData }) {
  return (
    <div className={`${styles.card} glass`}>
      <div className={styles.header}>
        <span className={styles.title}>Weekly progress</span>
        <span className={styles.avg}>
          avg&nbsp;
          <strong>
            {Math.round(weekData.reduce((s, d) => s + d.pct, 0) / (weekData.length || 1))}%
          </strong>
        </span>
      </div>

      <ResponsiveContainer width="100%" height={140}>
        <BarChart data={weekData} barCategoryGap="28%" margin={{ top: 8, right: 4, bottom: 0, left: -28 }}>
          <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="label"
            tick={{ fill: 'rgba(232,234,246,0.35)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: 'rgba(232,234,246,0.25)', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="pct" radius={[4, 4, 0, 0]} maxBarSize={36}>
            {weekData.map((entry) => (
              <Cell
                key={entry.key}
                fill={entry.isToday
                  ? 'url(#barGrad)'
                  : entry.pct === 0
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(139,120,255,0.45)'
                }
              />
            ))}
          </Bar>
          <defs>
            <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b78ff" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>

      {/* Day dots */}
      <div className={styles.dots}>
        {weekData.map((d) => (
          <div
            key={d.key}
            className={`${styles.dot} ${d.isToday ? styles.dotToday : ''}`}
            title={`${d.label}: ${d.pct}%`}
          />
        ))}
      </div>
    </div>
  )
}
