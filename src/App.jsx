import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'motion/react'
import Counter from './components/Counter'
import TodoApp from './components/TodoApp'
import './App.css'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
}

const copySequence = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.08 } },
}

export default function App() {
  // Scroll-linked parallax keeps the hero image moving gently as the page scrolls.
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 85, damping: 24, restDelta: 0.001 })
  const heroParallax = useTransform(smoothProgress, [0, 0.34], [0, -34])
  const heroTilt = useTransform(smoothProgress, [0, 0.34], [0, -1.2])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" id="top">
        <header className="site-header">
          <div className="site-header__inner">
            <a className="brand" href="#top" aria-label="Taskora home">
              <span className="brand__mark" aria-hidden="true">T</span>
              <span className="brand__word">TASKORA</span>
            </a>

            <nav className="site-nav" aria-label="Main navigation">
              <motion.a href="#counter" whileHover={{ y: -2, scale: 1.035 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>Counter</motion.a>
              <motion.a href="#todo" whileHover={{ y: -2, scale: 1.035 }} whileTap={{ scale: 0.97 }} transition={{ type: 'spring', stiffness: 420, damping: 22 }}>To-do list</motion.a>
            </nav>

            <motion.a
              className="header-link"
              href="#todo"
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            >
              Plan your day
              <span aria-hidden="true">↗</span>
            </motion.a>
          </div>
        </header>

        <main>
          <section className="hero" aria-labelledby="hero-title">
            <motion.div className="hero__copy" variants={copySequence} initial="hidden" animate="visible">
              <motion.p className="eyebrow" variants={reveal}>
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>FOCUS</span>
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>PLAN</span>
                <span className="eyebrow__dot" aria-hidden="true" />
                <span>COMPLETE</span>
              </motion.p>
              <motion.h1 id="hero-title" variants={reveal}>Make space for <em>what matters.</em></motion.h1>
              <motion.p className="hero__description" variants={reveal}>
                A little more focus, one clear task at a time. Keep your count moving and your day in order.
              </motion.p>
              <motion.div className="hero__actions" variants={reveal}>
                <motion.a
                  className="hero-button hero-button--primary"
                  href="#todo"
                  whileHover={{ y: -3, scale: 1.035, boxShadow: '0 16px 34px rgba(152, 122, 73, 0.34)' }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                >
                  Start planning <span aria-hidden="true">↗</span>
                </motion.a>
                <motion.a
                  className="hero-button hero-button--quiet"
                  href="#counter"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                >
                  Explore counter <span aria-hidden="true">↓</span>
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div className="hero__visual-wrap" style={{ y: heroParallax, rotateZ: heroTilt }}>
              <motion.div
                className="hero__visual"
                initial={{ opacity: 0, scale: 0.95, x: 18 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: [0, -8, 0], rotateZ: [0, 0.22, 0] }}
                transition={{
                  opacity: { duration: 0.75, delay: 0.18 },
                  scale: { duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
                  x: { duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
                  y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                  rotateZ: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                }}
                whileHover={{ scale: 1.025, rotateX: 1.5, rotateY: -1.5 }}
              >
                <img
                src={`${import.meta.env.BASE_URL}taskora-hero.webp`}
                  alt="Elegant gold clock, open checklist planner and pen on a dark desk"
                  fetchPriority="high"
                />
                <div className="hero__image-shade" aria-hidden="true" />
                <div className="hero__image-note">
                  <span className="hero__note-dot" />
                  <span>Make today count</span>
                </div>
                <span className="hero__image-index" aria-hidden="true">01 / 02</span>
              </motion.div>
            </motion.div>
          </section>

          <div className="app__main">
            <Counter />
            <TodoApp />
          </div>
        </main>

        <footer className="site-footer">
          <div className="site-footer__top">
            <a className="brand brand--footer" href="#top" aria-label="Taskora back to top">
              <span className="brand__mark" aria-hidden="true">T</span>
              <span className="brand__word">TASKORA</span>
            </a>
            <p>Small steps. Clear focus. Better days.</p>
            <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
          </div>
          <div className="site-footer__bottom">
            <span>© {new Date().getFullYear()} TASKORA</span>
            <span>Built with React & Motion</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
