import { useRef, useState } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationControls,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react'
import '../styles/Counter.css'

/* ---------- Animation settings (kept outside the component) ---------- */

// Number transition: the digit slides in/out. `custom` carries the direction
// (1 = counting up, -1 = counting down) so the motion reverses on decrement.
const digitVariants = {
  enter: (dir) => ({ y: dir * 56, opacity: 0, scale: 0.82, filter: 'blur(6px)' }),
  center: { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)' },
  exit: (dir) => ({ y: dir * -56, opacity: 0, scale: 0.82, filter: 'blur(6px)' }),
}

const digitTransition = {
  y: { type: 'spring', stiffness: 320, damping: 26 },
  scale: { type: 'spring', stiffness: 320, damping: 26 },
  opacity: { duration: 0.2 },
  filter: { duration: 0.25 },
}

// A ring that radiates outward on increment, contracts on decrement,
// and collapses slowly on reset.
const pulseByAction = {
  increment: {
    initial: { scale: 0.92, opacity: 0.75 },
    animate: { scale: 1.32, opacity: 0 },
    transition: { duration: 0.9, ease: 'easeOut' },
  },
  decrement: {
    initial: { scale: 1.28, opacity: 0.55 },
    animate: { scale: 0.9, opacity: 0 },
    transition: { duration: 0.8, ease: 'easeIn' },
  },
  reset: {
    initial: { scale: 1.5, opacity: 0.6 },
    animate: { scale: 0.7, opacity: 0 },
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
}

// A little "breathing" movement of the number face for each action.
const faceByAction = {
  increment: { scale: [1, 1.04, 1] },
  decrement: { scale: [1, 0.965, 1] },
  reset: { scale: [1, 0.93, 1] },
}

const buttonSpring = { type: 'spring', stiffness: 420, damping: 17 }

export default function Counter() {
  /* ---------- React state ---------- */
  // The counter value. This is the one piece of state the section depends on.
  const [count, setCount] = useState(0)
  // Which way the last change went (1 = up, -1 = down). Drives the digit animation.
  const [direction, setDirection] = useState(1)
  // The last action, with an id so every click starts a fresh pulse ring.
  const [burst, setBurst] = useState({ id: 0, type: 'none' })

  /* ---------- Motion values for the orbital rings ---------- */
  // Motion values update outside React's render cycle, so the rings can spin
  // every frame without re-rendering the component.
  const prefersReducedMotion = useReducedMotion()
  const outerAngle = useMotionValue(0)
  const innerAngle = useMotionValue(0)
  // A speed multiplier shared by both rings: 1 = idle drift.
  const spin = useMotionValue(1)
  const spinAnimation = useRef(null)
  const faceControls = useAnimationControls()

  // Runs on every animation frame: advance each ring by (degrees per second x speed).
  useAnimationFrame((_, delta) => {
    const speed = prefersReducedMotion ? 0 : spin.get()
    const seconds = delta / 1000
    outerAngle.set(outerAngle.get() + 14 * speed * seconds)
    innerAngle.set(innerAngle.get() - 22 * speed * seconds)
  })

  // Plays the visual feedback for one action.
  // `kick` is a temporary spin speed: positive pushes the rings forward,
  // negative sends them backwards. It then eases back to the idle speed.
  const playFeedback = (type, kick) => {
    setDirection(type === 'increment' ? 1 : -1)
    setBurst((prev) => ({ id: prev.id + 1, type }))
    faceControls.start({ ...faceByAction[type], transition: { duration: 0.5, ease: 'easeOut' } })

    spinAnimation.current?.stop()
    spin.set(kick)
    spinAnimation.current = animate(spin, 1, { duration: 1.8, ease: 'easeOut' })
  }

  /* ---------- Event handlers ---------- */
  const handleIncrement = () => {
    setCount((current) => current + 1)
    playFeedback('increment', 7)
  }

  const handleDecrement = () => {
    if (count === 0) return // never go below zero
    setCount((current) => Math.max(0, current - 1))
    playFeedback('decrement', -6)
  }

  const handleReset = () => {
    if (count === 0) return
    setCount(0)
    playFeedback('reset', -12)
  }

  const atZero = count === 0
  const numberClass = `dial__number${String(count).length > 3 ? ' dial__number--long' : ''}`

  return (
    <motion.section
      className="counter"
      id="counter"
      aria-labelledby="counter-title"
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 id="counter-title" className="section-title counter__title">
        Counter
      </h2>
      <p className="counter__intro">Count up, count down, or reset. The value never drops below zero.</p>

      <div className="dial">
        {/* Slow golden glow behind everything */}
        <motion.div
          className="dial__glow"
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], opacity: [0.55, 0.9, 0.55] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Two orbital rings turning in opposite directions */}
        <motion.div className="dial__orbit" style={{ rotate: outerAngle }} aria-hidden="true">
          <svg viewBox="0 0 400 400" className="dial__svg">
            <circle cx="200" cy="200" r="196" fill="none" stroke="#987A49" strokeOpacity="0.55" strokeWidth="1" />
            <circle cx="200" cy="200" r="196" fill="none" stroke="#D9B978" strokeWidth="2" strokeLinecap="round" strokeDasharray="160 1072" />
            <circle cx="200" cy="4" r="5" fill="#D9B978" />
          </svg>
        </motion.div>
        <motion.div className="dial__orbit dial__orbit--inner" style={{ rotate: innerAngle }} aria-hidden="true">
          <svg viewBox="0 0 400 400" className="dial__svg">
            <circle cx="200" cy="200" r="196" fill="none" stroke="#987A49" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="1 9" />
            <circle cx="200" cy="200" r="196" fill="none" stroke="#EEE8DB" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="90 1142" />
            <circle cx="200" cy="396" r="3.5" fill="#EEE8DB" />
          </svg>
        </motion.div>

        {/* Pulse ring: re-created on every click because `key` changes */}
        {burst.type !== 'none' && (
          <motion.span key={burst.id} className="dial__pulse" aria-hidden="true" {...pulseByAction[burst.type]} />
        )}

        {/* The number face */}
        <motion.div className="dial__face" animate={faceControls}>
          <div className="dial__value" aria-hidden="true">
            {/* AnimatePresence keeps the old number on screen while it animates out */}
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.span
                key={count}
                className={numberClass}
                custom={direction}
                variants={digitVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={digitTransition}
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Screen readers hear the new value after each change */}
      <p className="sr-only" aria-live="polite">
        Counter value: {count}
      </p>

      {/* Conditional rendering: the message depends on the current value */}
      <div className="counter__status">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={atZero ? 'zero' : 'counting'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {atZero ? 'At zero. The counter cannot go lower.' : `Current value: ${count}`}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="counter__controls">
        <motion.button
          type="button"
          className="round-btn"
          onClick={handleDecrement}
          disabled={atZero}
          aria-label="Decrement"
          whileHover={atZero ? undefined : { scale: 1.08 }}
          whileTap={atZero ? undefined : { scale: 0.9 }}
          transition={buttonSpring}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.button>

        <motion.button
          type="button"
          className="btn btn--ghost"
          onClick={handleReset}
          disabled={atZero}
          whileHover={atZero ? undefined : { scale: 1.05 }}
          whileTap={atZero ? undefined : { scale: 0.94 }}
          transition={buttonSpring}
        >
          Reset
        </motion.button>

        <motion.button
          type="button"
          className="round-btn round-btn--primary"
          onClick={handleIncrement}
          aria-label="Increment"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          transition={buttonSpring}
        >
          <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.button>
      </div>
    </motion.section>
  )
}
