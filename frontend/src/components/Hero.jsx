import { motion } from 'framer-motion'
import { Github, Linkedin, Code2, BookOpen } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/vivek-khurana-653455226/', label: 'LinkedIn' },
  { icon: Code2, href: 'https://leetcode.com/u/2022b0101063/', label: 'LeetCode' },
  { icon: BookOpen, href: 'https://www.geeksforgeeks.org/profile/vivekkhus0i9', label: 'GeeksforGeeks' },
]

export default function Hero() {
  return (
    <section id="home" className="pt-40 pb-24 px-6 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-flex items-center gap-2 text-xs font-mono px-4 py-1.5 rounded-full border border-border text-muted mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Open to opportunities
        </span>

        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
          Hi, I'm <span className="text-accent">Vivek Khurana</span>
        </h1>

        <p className="text-lg md:text-xl text-muted mb-3">
          Full Stack Developer <span className="text-border">|</span> MERN &amp; FastAPI{' '}
          <span className="text-border">|</span> Gen AI Enthusiast
        </p>

        <p className="text-muted max-w-2xl mx-auto leading-relaxed mb-10">
          Final-year B.Tech CSE student at ABES Engineering College, Ghaziabad — building
          full-stack apps with React, Node.js &amp; FastAPI. Currently learning Generative AI
          &amp; AI Agents.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="px-6 py-3 bg-accent text-bg font-semibold text-sm rounded-lg hover:opacity-90 transition"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-border text-accent font-semibold text-sm rounded-lg hover:border-accent transition"
          >
            Get In Touch
          </a>
        </div>

        <p className="eyebrow mb-4 tracking-[0.2em]">scroll</p>

        <div className="flex justify-center gap-3">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-11 h-11 flex items-center justify-center rounded-lg bg-surface border border-border text-muted hover:text-accent hover:border-accent transition"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
