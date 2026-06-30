import { motion } from 'framer-motion'
import { Monitor, Palette, Settings, Database, Wrench, Rocket } from 'lucide-react'

const groups = [
  {
    title: 'Languages',
    icon: Monitor,
    barColor: 'from-amber-400 to-orange-400',
    titleColor: 'text-amber-400',
    items: [
      { name: 'Java', level: 85 },
      { name: 'C++', level: 70 },
      { name: 'Python', level: 78 },
      { name: 'JavaScript (ES6+)', level: 85 },
    ],
  },
  {
    title: 'Frontend',
    icon: Palette,
    barColor: 'from-indigo-400 to-cyan-400',
    titleColor: 'text-accent2',
    items: [
      { name: 'React.js', level: 85 },
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
      { name: 'Tailwind CSS', level: 85 },
    ],
  },
  {
    title: 'Backend',
    icon: Settings,
    barColor: 'from-emerald-400 to-teal-400',
    titleColor: 'text-emerald-400',
    items: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'FastAPI', level: 70 },
      { name: 'REST APIs', level: 80 },
      { name: 'JWT Auth', level: 75 },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    barColor: 'from-pink-400 to-fuchsia-400',
    titleColor: 'text-pink-400',
    items: [
      { name: 'MongoDB / Atlas', level: 80 },
      { name: 'SQL', level: 65 },
    ],
  },
  {
    title: 'Tools & Concepts',
    icon: Wrench,
    barColor: 'from-emerald-400 to-green-400',
    titleColor: 'text-emerald-400',
    items: [
      { name: 'Git / GitHub', level: 80 },
      { name: 'DSA (Java)', level: 78 },
      { name: 'System Design', level: 60 },
    ],
  },
  {
    title: 'Currently Learning',
    icon: Rocket,
    barColor: 'from-purple-400 to-violet-400',
    titleColor: 'text-purple-400',
    items: [
      { name: 'Generative AI', level: 55 },
      { name: 'AI Agents', level: 50 },
      { name: 'LLMs & Prompt Engineering', level: 50 },
    ],
  },
]

function SkillBar({ name, level, barColor }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-text">{name}</span>
        <span className="text-muted">{level}%</span>
      </div>
      <div className="h-1.5 bg-surface2 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${barColor}`}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <p className="eyebrow mb-3">skills & expertise</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Tech Stack <span className="text-accent">I work with</span>
        </h2>
        <p className="text-muted max-w-xl mx-auto">
          A curated set of technologies I use to build full-stack applications, with a growing
          focus on AI/ML.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {groups.map((g) => (
          <div key={g.title} className="bg-surface border border-border rounded-lg p-6">
            <h3 className={`flex items-center gap-2 font-semibold mb-5 ${g.titleColor}`}>
              <g.icon size={18} /> {g.title}
            </h3>
            {g.items.map((i) => (
              <SkillBar key={i.name} {...i} barColor={g.barColor} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
