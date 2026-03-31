import { useHabits } from './hooks/useHabits'
import Background from './components/Background'
import StatCards from './components/StatCards'
import HabitList from './components/HabitList'
import WeekChart from './components/WeekChart'
import styles from './App.module.css'

export default function App() {
  const { habits, todayDone, weekData, stats, toggleHabit, addHabit, deleteHabit } = useHabits()

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <>
      <Background />

      <div className={styles.layout}>
        <main className={styles.card}>
          {/* Header */}
          <header className={styles.header}>
            <div>
              <h1 className={`${styles.logo} grad-text`}>HabitFlow</h1>
              <p className={styles.date}>{dateStr}</p>
            </div>
            <div className={styles.badge}>
              {stats.doneCount === stats.total && stats.total > 0
                ? '🎉 All done!'
                : `${stats.doneCount} / ${stats.total}`}
            </div>
          </header>

          {/* Stats */}
          <StatCards stats={stats} />

          {/* Section label */}
          <p className={styles.sectionLabel}>Today's habits</p>

          {/* Habit list */}
          <HabitList
            habits={habits}
            todayDone={todayDone}
            onToggle={toggleHabit}
            onAdd={addHabit}
            onDelete={deleteHabit}
          />

          {/* Weekly chart */}
          <WeekChart weekData={weekData} />
        </main>
      </div>
    </>
  )
}
