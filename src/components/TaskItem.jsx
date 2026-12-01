import { forwardRef } from 'react'
import { motion } from 'motion/react'

// forwardRef is required because <AnimatePresence mode="popLayout"> in
// TodoApp needs a ref to this component's <li> to animate it out smoothly.
const TaskItem = forwardRef(function TaskItem({ task, onToggle, onDelete }, ref) {
  const { id, text, completed } = task

  return (
    <motion.li
      ref={ref}
      // layout="position": when a neighbouring task is removed, this item
      // glides to its new place instead of jumping.
      layout="position"
      className={`task${completed ? ' task--done' : ''}`}
      // Entrance, resting state and exit
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 48, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
    >
      {/* Completion toggle: the box fills and the check mark draws itself */}
      <motion.button
        type="button"
        role="checkbox"
        aria-checked={completed}
        aria-label={`Mark "${text}" as ${completed ? 'incomplete' : 'completed'}`}
        className="task__check"
        onClick={() => onToggle(id)}
        initial={false}
        animate={{
          backgroundColor: completed ? 'rgba(217, 185, 120, 1)' : 'rgba(217, 185, 120, 0)',
          borderColor: completed ? 'rgba(217, 185, 120, 1)' : 'rgba(152, 122, 73, 1)',
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.88 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="#161719"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: completed ? 1 : 0, opacity: completed ? 1 : 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
        </svg>
      </motion.button>

      <motion.span
        className="task__text"
        initial={false}
        animate={{ opacity: completed ? 0.5 : 1 }}
        transition={{ duration: 0.25 }}
      >
        {text}
      </motion.span>

      <motion.button
        type="button"
        className="task__delete"
        onClick={() => onDelete(id)}
        aria-label={`Delete task: ${text}`}
        whileHover={{ scale: 1.15, rotate: 90 }}
        whileTap={{ scale: 0.85 }}
        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      </motion.button>
    </motion.li>
  )
})

export default TaskItem
