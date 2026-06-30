import { Github, Linkedin, Code2, BookOpen } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/vivek-khurana-653455226/', label: 'LinkedIn' },
  { icon: Code2, href: 'https://leetcode.com/u/2022b0101063/', label: 'LeetCode' },
  { icon: BookOpen, href: 'https://www.geeksforgeeks.org/profile/vivekkhus0i9', label: 'GeeksforGeeks' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          <div>
            <a href="#home" className="flex items-center gap-2.5 font-bold text-lg text-text mb-1">
              <span className="w-8 h-8 rounded-lg bg-accent text-bg flex items-center justify-center font-mono font-bold text-xs">
                VK
              </span>
              Vivek<span className="text-accent">.</span>
            </a>
            <p className="text-sm text-muted">Full Stack Developer — Building scalable web applications</p>
          </div>

          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-surface border border-border text-muted hover:text-accent hover:border-accent transition"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-muted">
          <p>© {new Date().getFullYear()} Vivek Khurana. All rights reserved.</p>
          <p>Made with ❤️ using React &amp; FastAPI</p>
        </div>
      </div>
    </footer>
  )
}
