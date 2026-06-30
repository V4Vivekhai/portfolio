import { motion } from 'framer-motion'
import { GraduationCap, Award, Code, BookOpen } from 'lucide-react'

const stats = [
  { icon: GraduationCap, label: 'B.Tech CSE', value: 'ABES Engineering College' },
  { icon: Award, label: 'CGPA', value: '7.1 / 10' },
  { icon: Code, label: 'Batch', value: '2022 — 2026' },
  { icon: BookOpen, label: 'Focus', value: 'Gen AI & Full Stack' },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <p className="eyebrow mb-3">about me</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-10">
          Building digital experiences <br className="hidden md:block" />
          <span className="text-accent">from concept to code</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <div className="text-muted leading-relaxed space-y-4 mb-8">
              <p>
                I'm a final-year <span className="text-text font-semibold">B.Tech Computer Science</span> student
                at ABES Engineering College, Ghaziabad (Batch 2022–2026). I'm passionate about
                building clean, scalable web applications that solve real problems.
              </p>
              <p>
                My expertise spans the <span className="text-text font-semibold">MERN stack</span> (MongoDB,
                Express.js, React, Node.js) and I'm actively growing my backend skills with{' '}
                <span className="text-accent2">FastAPI and Python</span>. I'm also currently
                learning <span className="text-accent2">Generative AI and AI Agents</span>,
                exploring how to build intelligent, automated systems.
              </p>
              <p>
                Outside of web development, I'm a <span className="text-text font-semibold">DSA enthusiast</span> with
                500+ problems solved across LeetCode, GeeksforGeeks, and CodeChef. I believe
                strong fundamentals in data structures and algorithms make me a better
                problem-solver and engineer.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-surface border border-border rounded-lg p-4 hover:border-accent/40 transition"
                >
                  <s.icon className="text-accent mb-2" size={18} />
                  <p className="font-bold text-text text-sm">{s.value}</p>
                  <p className="text-xs text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-border rounded-lg overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-surface2 border-b border-border">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs text-muted font-mono">about.js</span>
            </div>
            <pre className="p-5 text-[13px] md:text-sm font-mono leading-7 overflow-x-auto">
              <code>
                <span className="text-accent2">const</span> <span className="text-purple-300">developer</span> = {'{'}
                {'\n'}  <span className="text-rose-300">name</span>: <span className="text-amber-300">'Vivek Khurana'</span>,
                {'\n'}  <span className="text-rose-300">role</span>: <span className="text-amber-300">'Full Stack Developer'</span>,
                {'\n'}  <span className="text-rose-300">education</span>: <span className="text-amber-300">'B.Tech CSE'</span>,
                {'\n'}  <span className="text-rose-300">stack</span>: [
                {'\n'}    <span className="text-amber-300">'React'</span>, <span className="text-amber-300">'Node.js'</span>, <span className="text-amber-300">'FastAPI'</span>,
                {'\n'}    <span className="text-amber-300">'MongoDB'</span>, <span className="text-amber-300">'Python'</span>
                {'\n'}  ],
                {'\n'}  <span className="text-rose-300">learning</span>: [
                {'\n'}    <span className="text-amber-300">'Generative AI'</span>, <span className="text-amber-300">'AI Agents'</span>
                {'\n'}  ],
                {'\n'}{'}'};
              </code>
            </pre>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
