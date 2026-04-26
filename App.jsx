import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin } from 'react-icons/fi'
import BackToTop from './components/BackToTop'
import LoadingScreen from './components/LoadingScreen'
import ParticleBackground from './components/ParticleBackground'
import ScrollProgress from './components/ScrollProgress'
import SectionHeading from './components/SectionHeading'
import ThemeToggle from './components/ThemeToggle'
import { achievements, education, experience, profile, projects, skills } from './data/portfolioData'

const roles = ['Software Engineer', 'Full Stack Developer', 'AI Enthusiast']
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [loading, setLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const [typingIndex, setTypingIndex] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState('')

  const typedText = useMemo(() => {
    const role = roles[typingIndex % roles.length]
    return role
  }, [typingIndex])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const className = 'dark'
    document.documentElement.classList.toggle(className, darkMode)
  }, [darkMode])

  useEffect(() => {
    const tick = setInterval(() => setTypingIndex((prev) => prev + 1), 2300)
    return () => clearInterval(tick)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const docHeight = document.body.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? (scrollY / docHeight) * 100 : 0)
      setShowTop(scrollY > 300)
    }

    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const onSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setStatus('')
    const form = new FormData(event.target)
    const payload = {
      name: form.get('name'),
      email: form.get('email'),
      message: form.get('message'),
    }

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        throw new Error('Failed to submit message')
      }
      setStatus('Message sent successfully.')
      event.target.reset()
    } catch {
      setStatus('Unable to send message right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-100 via-pink-50 to-purple-100 px-4 py-8 text-slate-900 transition-colors duration-500 dark:from-slate-950 dark:via-purple-950 dark:to-slate-900 dark:text-slate-100">
      {loading && <LoadingScreen />}
      <ParticleBackground />
      <ScrollProgress value={scrollProgress} />
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <BackToTop visible={showTop} />

      <main className="mx-auto flex max-w-6xl flex-col gap-14 pb-10">
        <section className="glass relative mt-8 rounded-3xl p-8 md:p-14">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl font-black md:text-6xl"
          >
            {profile.name}
          </motion.h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">Aspiring {typedText}</p>
          <p className="mt-5 max-w-3xl text-slate-700 dark:text-slate-300">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-purple-600 px-6 py-3 text-white transition hover:bg-purple-700">
              View Projects
            </a>
            <a href="#contact" className="rounded-full border border-purple-400 px-6 py-3 transition hover:bg-purple-100 dark:hover:bg-purple-900/40">
              Contact
            </a>
            <a href="#" className="rounded-full border border-pink-300 px-6 py-3 transition hover:bg-pink-100 dark:hover:bg-pink-900/40">
              Download Resume <FiDownload className="ml-2 inline" />
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-600 dark:text-slate-300">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
              <FiLinkedin /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
              <FiGithub /> GitHub
            </a>
            <span>{profile.email}</span>
            <span>{profile.phone}</span>
          </div>
        </section>

        <section className="glass rounded-3xl p-8" id="about">
          <SectionHeading
            title="About Me"
            subtitle="A passionate technologist focused on turning ideas into real and reliable products."
          />
          <p className="mx-auto max-w-4xl text-center leading-8 text-slate-700 dark:text-slate-300">
            Aspiring Software Engineer skilled in Python and Java with hands-on experience building AI portals and handling database logic. I bring logical thinking, collaboration, and problem-solving to deliver high-quality software solutions that improve user outcomes.
          </p>
        </section>

        <section className="glass rounded-3xl p-8" id="education">
          <SectionHeading title="Education" subtitle="Academic journey and milestones" />
          <div className="space-y-6">
            {education.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/25 bg-white/30 p-5 dark:bg-white/5">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-slate-700 dark:text-slate-300">{item.school}</p>
                <p className="text-sm text-purple-700 dark:text-pink-300">{item.period}</p>
                <p className="mt-2 text-sm">{item.score}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-3xl p-8" id="skills">
          <SectionHeading title="Skills" subtitle="Technical and design capabilities" />
          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.name} className="rounded-2xl border border-white/20 bg-white/30 p-4 dark:bg-white/5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-semibold">
                    <skill.icon className="text-purple-500" />
                    {skill.name}
                  </span>
                  <span className="text-sm">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/40">
                  <div className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-400" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-3xl p-8" id="experience">
          <SectionHeading title="Experience" subtitle="Internships and professional development" />
          <div className="grid gap-6 md:grid-cols-3">
            {experience.map((job) => (
              <motion.article whileHover={{ y: -8 }} key={job.title} className="rounded-2xl border border-white/25 bg-white/35 p-5 dark:bg-white/5">
                <h3 className="text-lg font-bold">{job.title}</h3>
                <p className="mt-1 text-purple-700 dark:text-pink-300">{job.company}</p>
                <p className="text-sm">{job.period}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <FiArrowDownRight className="mt-0.5 shrink-0 text-purple-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="glass rounded-3xl p-8" id="projects">
          <SectionHeading title="Projects" subtitle="Selected work with practical impact" />
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <motion.div whileHover={{ scale: 1.02 }} key={project.title} className="rounded-2xl border border-white/25 bg-white/30 p-5 dark:bg-white/5">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-3 text-sm leading-6">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-purple-100 px-3 py-1 text-xs dark:bg-purple-900/60">
                      {tech}
                    </span>
                  ))}
                </div>
                <a href={project.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 dark:text-pink-300">
                  <FiGithub /> View on GitHub
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="glass rounded-3xl p-8" id="achievements">
          <SectionHeading title="Achievements" subtitle="Recognition and accomplishments" />
          <div className="flex flex-wrap justify-center gap-4">
            {achievements.map((item) => (
              <div key={item.title} className="rounded-full border border-pink-300 bg-pink-100/80 px-5 py-2 text-sm font-semibold text-purple-800 dark:bg-pink-900/30 dark:text-pink-100">
                {item.title} - {item.date}
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-3xl p-8" id="contact">
          <SectionHeading title="Contact" subtitle="Let us connect for opportunities and collaborations" />
          <form className="mx-auto max-w-3xl space-y-4" onSubmit={onSubmit}>
            <input name="name" required placeholder="Your name" className="w-full rounded-xl border border-white/30 bg-white/40 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 dark:bg-white/5" />
            <input type="email" name="email" required placeholder="Your email" className="w-full rounded-xl border border-white/30 bg-white/40 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 dark:bg-white/5" />
            <textarea name="message" required rows="5" placeholder="Your message" className="w-full rounded-xl border border-white/30 bg-white/40 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400 dark:bg-white/5" />
            <button type="submit" disabled={submitting} className="rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-70">
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
            {status ? <p className="text-sm text-purple-700 dark:text-pink-300">{status}</p> : null}
          </form>
        </section>
      </main>
    </div>
  )
}

export default App
