import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { projects, links } from './data'

const ease = [0.2, 0.7, 0.2, 1]
const rise = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.65, ease } }),
}

function Nav() {
  const [dark, setDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  return (
    <nav>
      <div className="wrap bar">
        <a className="logo" href="#top">Muhammad Ibrahim</a>
        <ul>
          <li className="hide"><a href="#work">Work</a></li>
          <li className="hide"><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><button className="toggle" onClick={() => setDark(!dark)} aria-label="Switch colour theme">{dark ? 'Light' : 'Dark'}</button></li>
        </ul>
      </div>
    </nav>
  )
}

function Slip() {
  const slots = ['Mon 10:00', 'Tue 14:00', 'Thu 16:00']
  const [pick, setPick] = useState('')
  const [done, setDone] = useState(false)
  return (
    <motion.aside className="slip" aria-label="Book a conversation"
      initial={{ opacity: 0, rotate: 5, y: 50 }} animate={{ opacity: 1, rotate: -1.5, y: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 80, damping: 13 }} whileHover={{ rotate: 0 }}>
      <h3>Book a conversation</h3>
      <div className="row"><span className="muted">With</span><span>Muhammad Ibrahim</span></div>
      <div className="row"><span className="muted">Time zone</span><span>Lagos (WAT)</span></div>
      <div className="slots" role="group" aria-label="Choose a slot">
        {slots.map((s) => (
          <motion.button key={s} whileTap={{ scale: 0.94 }} animate={{ scale: pick === s ? 1.05 : 1 }}
            className="slot" aria-pressed={pick === s} onClick={() => { setPick(s); setDone(false) }}>{s}</motion.button>
        ))}
      </div>
      <button className="btn primary full" disabled={!pick} onClick={() => setDone(true)}>Request this slot</button>
      <AnimatePresence>
        {done && (
          <motion.div className="confirm" role="status" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <b>Slot noted: {pick} WAT.</b> Message me on <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">Whatsapp</a> to lock it in.
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  )
}

function Hero() {
  const words = 'I design the screens and build them too.'.split(' ')
  return (
    <header className="hero" id="top">
      <div className="wrap herogrid">
        <div>
          <h1 aria-label={words.join(' ')}>
            {words.map((w, i) => (
              <span className="mask" key={i} aria-hidden="true">
                <motion.span style={{ display: 'inline-block' }} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease }}>{w}&nbsp;</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="lead" variants={rise} initial="hidden" animate="show" custom={4}>
            I’m Muhammad Ibrahim, a UI/UX designer and developer in Minna, Nigeria. I turn messy real-world problems into clear, easy-to-use products.
          </motion.p>
          <motion.div className="btns" variants={rise} initial="hidden" animate="show" custom={5}>
            <a className="btn primary" href="#work">See my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </motion.div>
        </div>
        <Slip />
      </div>
    </header>
  )
}

function Work({ open }) {
  return (
    <section id="work">
      <div className="wrap">
        <motion.h2 variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }}>Selected work</motion.h2>
        <p className="muted">One client project and three concept or redesign projects, each labelled honestly.</p>
        <div className="cards">
          {projects.map((p, i) => (
            <motion.button key={p.id} className="card" variants={rise} initial="hidden" whileInView="show" custom={i % 2}
              viewport={{ once: true, margin: '-60px' }} whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} onClick={() => open(p)}>
              <span className={'chip ' + (p.kind === 'Client project' ? 'real' : '')}>{p.kind}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <span className="stack">{p.stack.join(', ')}</span>
              <span className="more">Read the case study</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudy({ p, close }) {
  const ref = useRef(null)
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && close()
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [close])
  const list = (items) => (
    <ul className="list">{items.map((t, i) => (
      <motion.li key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07 }}>{t}</motion.li>
    ))}</ul>
  )
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.div className="panel" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ duration: 0.5, ease }}>
        <button ref={ref} className="close" onClick={close}>Close</button>
        <span className={'chip ' + (p.kind === 'Client project' ? 'real' : '')}>{p.kind}</span>
        <h2>{p.title}</h2>
        <div className="meta"><span><b>Role</b> {p.role}</span><span><b>Tools</b> {p.stack.join(', ')}</span></div>
        <h3>The problem</h3>{list(p.problem)}
        <h3>What I did</h3>{list(p.approach)}
        <h3>The result</h3><p>{p.outcome}</p>
      </motion.div>
    </motion.div>
  )
}

function About() {
  const skills = ['PHP', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL', 'Figma']
  return (
    <section id="about">
      <div className="wrap two">
        <motion.div variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <h2>About me</h2>
          <p>I have 3 years of experience building websites and web apps. I studied Computer Science at Niger State Polytechnic, Zungeru, and trained at Shiroro Hydro-Electric Power Station.</p>
          <p>I work under my own studio, Soultech, and take freelance projects on Fiverr as soul_devs. I care about interfaces that people understand on the first try.</p>
        </motion.div>
        <motion.div variants={rise} initial="hidden" whileInView="show" custom={1} viewport={{ once: true }}>
          <h3>Tools I use</h3>
          <ul className="skills">{skills.map((s) => <motion.li key={s} whileHover={{ y: -3 }}>{s}</motion.li>)}</ul>
        </motion.div>
      </div>
    </section>
  )
}

export default function App() {
  const [active, setActive] = useState(null)
  const close = () => setActive(null)
  return (
    <MotionConfig reducedMotion="user">
      <Nav />
      <main>
        <Hero />
        <Work open={setActive} />
        <About />
      </main>
      <footer id="contact">
        <div className="wrap">
          <motion.div variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <h2>Let’s work together</h2>
            <p>I’m open to UI/UX design roles. The fastest way to reach me is LinkedIn.</p>
            <div className="btns">
              <a className="btn primary" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href={links.fiverr} target="_blank" rel="noopener noreferrer">Fiverr</a>
            </div>
          </motion.div>
        </div>
      </footer>
      <AnimatePresence>{active && <CaseStudy key={active.id} p={active} close={close} />}</AnimatePresence>
    </MotionConfig>
  )
}
