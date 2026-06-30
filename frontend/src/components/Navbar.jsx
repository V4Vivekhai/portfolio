import { useState, useEffect } from 'react'
import { Menu, X, Download } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 font-bold text-lg text-text">
          <span className="w-9 h-9 rounded-lg bg-accent text-bg flex items-center justify-center font-mono font-bold text-sm">
            VK
          </span>
          Vivek<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted hover:text-accent transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2 bg-accent text-bg rounded-lg hover:opacity-90 transition-colors"
          >
            <Download size={14} /> Resume
          </a>
        </div>

        <button className="md:hidden text-text" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-surface border-t border-border px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-muted hover:text-accent"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 text-sm font-semibold px-4 py-2 bg-accent text-bg rounded-lg w-fit"
          >
            <Download size={14} /> Resume
          </a>
        </div>
      )}
    </header>
  )
}
