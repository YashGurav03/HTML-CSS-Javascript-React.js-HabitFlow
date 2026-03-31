import styles from './StatCards.module.css'

export default function StatCards({ stats }) {
  const { doneCount, total, bestStreak, pct } = stats

  const cards = [
    { value: `${doneCount}/${total}`, label: 'Done today',   glow: 'purple' },
    { value: bestStreak,              label: 'Best streak',  glow: 'cyan'   },
    { value: `${pct}%`,              label: "Today's rate", glow: 'amber'  },
  ]

  return (
    <div className={styles.row}>
      {cards.map((card) => (
        <div key={card.label} className={`${styles.card} glass`}>
          <div className={`${styles.value} grad-text`}>{card.value}</div>
          <div className={styles.label}>{card.label}</div>
        </div>
      ))}
    </div>
  )
}
