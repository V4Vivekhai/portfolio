import { motion } from 'framer-motion'
import { Github, ArrowUpRight } from 'lucide-react'

const projects = [
  {
    category: 'FULL STACK',
    title: 'EMS — Employee Management System',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS'],
    description:
      'A full-stack Employee Management System with JWT authentication, role-based dashboards (Admin/HR/Employee), CRUD operations for employees and departments, and attendance tracking. Features a responsive UI with real-time data updates.',
    live: 'https://ems-system-mern.vercel.app/login',
    github: '#', // TODO: add your GitHub repo link
    preview: { bg: 'from-indigo-950 to-slate-900', label: 'Employee Management', sub: 'Welcome Back' },
  },
  {
    category: 'HEALTHCARE',
    title: 'Prescripto — Doctor Appointment System',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'REST API'],
    description:
      'A MERN-stack healthcare app for doctor appointment scheduling with real-time booking, patient/doctor management, JWT authentication, and role-based access. Built with Node.js, Express.js, and MongoDB for efficient data handling.',
    live: 'https://prescripto1-haru0n1q9-vivektripatthis-projects.vercel.app',
    github: '#', // TODO: add your GitHub repo link
    preview: { bg: 'from-indigo-500 to-violet-600', label: 'Book Appointment', sub: 'With Trusted Doctors' },
  },
]

function PreviewMock({ preview }) {
  return (
    <div className={`h-44 bg-gradient-to-br ${preview.bg} relative overflow-hidden`}>
      <div className="absolute top-3 left-3 flex gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
      </div>
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-white font-bold text-lg leading-tight">{preview.label}</p>
        <p className="text-white/70 text-sm">{preview.sub}</p>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <p className="eyebrow mb-3">projects</p>
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Things I've <span className="text-accent">built &amp; deployed</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div
            key={p.title}
            className="group bg-surface border border-border rounded-lg overflow-hidden hover:border-accent/40 hover:-translate-y-1 transition-all duration-300 flex flex-col"
          >
            <PreviewMock preview={p.preview} />

            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-3 mb-2">
                <p className="text-xs font-mono text-accent2 tracking-wider">{p.category}</p>
                <div className="flex gap-2 shrink-0">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub repo"
                    className="w-8 h-8 flex items-center justify-center rounded bg-surface2 border border-border text-muted hover:text-accent hover:border-accent transition"
                  >
                    <Github size={14} />
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Live demo"
                    className="w-8 h-8 flex items-center justify-center rounded bg-surface2 border border-border text-muted hover:text-accent hover:border-accent transition"
                  >
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <h3 className="font-bold text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{p.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono px-2 py-1 bg-surface2 border border-border rounded text-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:gap-2 transition-all w-fit"
              >
                Live Demo <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
