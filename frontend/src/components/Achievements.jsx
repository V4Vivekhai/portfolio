import { motion } from 'framer-motion'
import { Target, Award, Flame, Rocket } from 'lucide-react'

const milestones = [
  {
    icon: Target,
    iconBg: 'bg-cyan-500/15 text-accent',
    title: '500+ Problems Solved',
    description:
      'Solved problems across LeetCode, GeeksforGeeks, and CodeChef — covering arrays, trees, graphs, DP, and more.',
    tags: ['LeetCode', 'GFG', 'CodeChef'],
  },
  {
    icon: Award,
    iconBg: 'bg-amber-500/15 text-amber-400',
    title: 'DSA-Java Certified',
    description:
      'Certified in Data Structures & Algorithms using Java, demonstrating strong CS fundamentals.',
    tags: ['Certification'],
  },
  {
    icon: Flame,
    iconBg: 'bg-emerald-500/15 text-emerald-400',
    title: '2 Full-Stack Projects Deployed',
    description:
      'Successfully built and deployed production-ready MERN stack applications — EMS & Prescripto — with JWT auth and RBAC.',
    tags: ['Vercel', 'GitHub'],
  },
  {
    icon: Rocket,
    iconBg: 'bg-purple-500/15 text-purple-400',
    title: 'Learning Generative AI & AI Agents',
    description:
      'Actively exploring Generative AI, LLMs, and AI Agents — building intelligent, automated systems for the next wave of tech.',
    tags: ['Gen AI', 'AI Agents'],
  },
]

const stats = [
  { value: '500+', label: 'Problems Solved' },
  { value: '2', label: 'Projects Deployed' },
  { value: '7.1', label: 'CGPA' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <p className="eyebrow mb-3">achievements</p>
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Milestones &amp; <span className="text-accent">accomplishments</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {milestones.map((m) => (
          <div
            key={m.title}
            className="bg-surface border border-border rounded-lg p-6 flex gap-4 hover:border-accent/30 transition"
          >
            <div className={`w-11 h-11 shrink-0 rounded-lg flex items-center justify-center ${m.iconBg}`}>
              <m.icon size={20} />
            </div>
            <div>
              <h3 className="font-bold mb-1.5">{m.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-3">{m.description}</p>
              <div className="flex flex-wrap gap-2">
                {m.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2 py-1 bg-surface2 border border-border rounded text-accent2"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-lg p-8 grid grid-cols-3 gap-4 text-center">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-3xl md:text-4xl font-extrabold text-accent">{s.value}</p>
            <p className="text-sm text-muted mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
