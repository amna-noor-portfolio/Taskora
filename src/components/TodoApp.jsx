import { useRef, useState } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import TaskItem from './TaskItem'
import '../styles/TodoApp.css'

// One statistic whose number slides when it changes.
function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat__value">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}

export default function TodoApp() {
  /* ---------- React state ---------- */
  // Array state: every task is { id, text, completed }.
  const [tasks, setTasks] = useState([])
  // Text currently typed into the input (a controlled input).
  const [inputValue, setInputValue] = useState('')
  // Whether to show the "enter a task" message.
  const [hasError, setHasError] = useState(false)
  // Counter for unique task ids. A ref does not trigger re-renders.
  const nextId = useRef(1)
  const inputShake = useAnimationControls()

  /* ---------- Derived values ---------- */
  // These are calculated on every render from `tasks`, so they are never stale.
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const remaining = total - completed
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100)

  /* ---------- Event handlers (immutable updates) ---------- */
  const handleAddTask = () => {
    const text = inputValue.trim()

    if (!text) {
      setInputValue('') // drop whitespace-only input
      setHasError(true)
      inputShake.start({ x: [0, -8, 8, -5, 5, 0], transition: { duration: 0.45 } })
      return
    }

    // Create the id here, not inside the setTasks callback: React may run
    // that callback twice in development (StrictMode).
    const newTask = { id: nextId.current++, text, completed: false }

    // Spread syntax builds a NEW array (newest first). We never push into the old one.
    setTasks((prev) => [newTask, ...prev])
    setInputValue('')
    setHasError(false)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      handleAddTask()
    }
  }

  // map: return a new array where only the matching task is replaced by a copy.
  const handleToggleTask = (id) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  // filter: return a new array without the deleted task.
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const handleClearAll = () => setTasks([])

  return (
    <motion.section
      className="todo"
      id="todo"
      aria-labelledby="todo-title"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="todo__header">
        <h2 id="todo-title" className="section-title todo__title">
          To-do list
        </h2>

        {/* Conditional rendering: Clear All only exists while there are tasks */}
        <AnimatePresence>
          {total > 0 && (
            <motion.button
              key="clear-all"
              type="button"
              className="btn btn--ghost btn--small"
              onClick={handleClearAll}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            >
              Clear all
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Add a task */}
      <motion.div className="todo__add" animate={inputShake}>
        <input
          type="text"
          className="todo__input"
          value={inputValue}
          onChange={(event) => {
            setInputValue(event.target.value)
            if (hasError) setHasError(false)
          }}
          onKeyDown={handleKeyDown}
          placeholder="Write a task and press Enter"
          aria-label="New task"
          aria-invalid={hasError}
          maxLength={120}
        />
        <motion.button
          type="button"
          className="btn btn--primary"
          onClick={handleAddTask}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 20 }}
        >
          Add task
        </motion.button>
      </motion.div>
      <p className="todo__error" role="alert">
        {hasError ? 'Enter a task before adding it.' : ''}
      </p>

      {/* Dynamic counts */}
      <div className="stats">
        <Stat label="Total" value={total} />
        <Stat label="Completed" value={completed} />
        <Stat label="Remaining" value={remaining} />
      </div>

      {/* Progress bar: width animates with a spring whenever `progress` changes */}
      <div
        className="progress"
        role="progressbar"
        aria-label="Task completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <motion.div
          className="progress__fill"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 22 }}
        />
      </div>
      <p className="progress__label">{total === 0 ? 'No tasks yet' : `${progress}% complete`}</p>

      {/* Task list */}
      <ul className="task-list">
        <AnimatePresence mode="popLayout" initial={false}>
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
          ))}
        </AnimatePresence>
      </ul>

      <AnimatePresence>
        {total === 0 && (
          <motion.p
            key="empty"
            className="todo__empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            Your list is empty. Add your first task above.
          </motion.p>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
