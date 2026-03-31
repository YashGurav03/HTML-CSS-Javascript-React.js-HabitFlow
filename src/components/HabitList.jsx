import { useState } from 'react'
import HabitItem from './HabitItem'
import styles from './HabitList.module.css'

export default function HabitList({ habits, todayDone, onToggle, onAdd, onDelete }) {
  const [input, setInput] = useState('')

  function handleAdd() {
    if (!input.trim()) return
    onAdd(input)
    setInput('')
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <section className={styles.section}>
      {/* Add row */}
      <div className={styles.addRow}>
        <input
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Add a new habit..."
          maxLength={50}
        />
        <button className={styles.addBtn} onClick={handleAdd}>
          + Add
        </button>
      </div>

      {/* List */}
      {habits.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>✦</div>
          <p>No habits yet. Add one above to get started!</p>
        </div>
      ) : (
        <div className={styles.list}>
          {habits.map((habit) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              done={!!todayDone[habit.id]}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  )
}
