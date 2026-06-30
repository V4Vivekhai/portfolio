import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const contactCards = [
  { icon: Mail, label: 'EMAIL', value: 'vivekkhurana358@gmail.com', href: 'mailto:vivekkhurana358@gmail.com' },
  { icon: Phone, label: 'PHONE', value: '+91 9643781489', href: 'tel:+919643781489' },
  {
    icon: Linkedin,
    label: 'LINKEDIN',
    value: 'linkedin.com/in/vivek-khurana',
    href: 'https://www.linkedin.com/in/vivek-khurana-653455226/',
  },
  { icon: MapPin, label: 'LOCATION', value: 'Ghaziabad, UP, India', href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <p className="eyebrow mb-3">get in touch</p>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Let's <span className="text-accent">connect</span>
        </h2>
        <p className="text-muted max-w-xl mx-auto">
          Have a project in mind, or just want to say hello? I'm always open to discussing new
          opportunities and ideas.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {contactCards.map((c) => {
            const Wrapper = c.href ? 'a' : 'div'
            return (
              <Wrapper
                key={c.label}
                href={c.href || undefined}
                target={c.href ? '_blank' : undefined}
                rel={c.href ? 'noreferrer' : undefined}
                className="flex items-center gap-4 bg-surface border border-border rounded-lg p-5 hover:border-accent/40 transition"
              >
                <span className="w-11 h-11 shrink-0 rounded-lg bg-cyan-500/15 text-accent flex items-center justify-center">
                  <c.icon size={18} />
                </span>
                <div>
                  <p className="text-xs font-mono text-muted tracking-wider">{c.label}</p>
                  <p className="font-semibold text-text">{c.value}</p>
                </div>
              </Wrapper>
            )
          })}
        </div>

        <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-lg p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-text block mb-1.5">Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-surface2 border border-border rounded-lg px-3 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="text-sm text-text block mb-1.5">Email</label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-surface2 border border-border rounded-lg px-3 py-2.5 text-sm text-text focus:outline-none focus:border-accent"
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div>
            <label className="text-sm text-text block mb-1.5">Message</label>
            <textarea
              required
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full bg-surface2 border border-border rounded-lg px-3 py-2.5 text-sm text-text focus:outline-none focus:border-accent resize-none"
              placeholder="Tell me about your project or just say hi..."
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full flex items-center justify-center gap-2 bg-accent text-bg font-semibold text-sm py-3 rounded-lg hover:opacity-90 transition disabled:opacity-50"
          >
            <Send size={15} />
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-xs text-accent">Message sent. Thanks for reaching out!</p>
          )}
          {status === 'error' && (
            <p className="text-xs text-red-400">
              Something went wrong. Please try again or email me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
