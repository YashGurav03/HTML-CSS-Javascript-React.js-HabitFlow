import styles from './HabitItem.module.css'

const COLOR_MAP = {
  purple: { streak: '#8b78ff', glow: 'rgba(139,120,255,0.2)' },
  cyan:   { streak: '#38bdf8', glow: 'rgba(56,189,248,0.2)'  },
  amber:  { streak: '#fbbf24', glow: 'rgba(251,191,36,0.2)'  },
  red:    { streak: '#f87171', glow: 'rgba(248,113,113,0.2)' },
}

export default function HabitItem({ habit, done, onToggle, onDelete }) {
  const colors = COLOR_MAP[habit.color] || COLOR_MAP.purple
  const streakPct = Math.min(100, (habit.streak || 0) * 7)

  return (
    <div
      className={`${styles.item} ${done ? styles.done : ''}`}
      onClick={() => onToggle(habit.id)}
      style={done ? { boxShadow: `0 0 20px ${colors.glow}` } : {}}
    >
      {/* Check circle */}
      <button
        className={`${styles.check} ${done ? styles.checkDone : ''}`}
        onClick={(e) => { e.stopPropagation(); onToggle(habit.id) }}
        aria-label={done ? 'Mark undone' : 'Mark done'}
        style={done ? { background: `linear-gradient(135deg, ${colors.streak}, #38bdf8)` } : {}}
      >
        {done && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Info */}
      <div className={styles.info}>
        <span className={styles.name}>{habit.name}</span>
        <div className={styles.barWrap}>
          <div
            className={styles.bar}
            style={{
              width: `${streakPct}%`,
              background: `linear-gradient(90deg, ${colors.streak}88, ${colors.streak})`,
            }}
          />
        </div>
      </div>

      {/* Streak badge */}
      <span
        className={styles.streak}
        style={{ color: colors.streak, borderColor: `${colors.streak}44`, background: `${colors.streak}12` }}
      >
        🔥 {habit.streak}d
      </span>

      {/* Delete */}
      <button
        className={styles.delete}
        onClick={(e) => { e.stopPropagation(); onDelete(habit.id) }}
        aria-label="Delete habit"
      >
        ×
      </button>
    </div>
  )
}
