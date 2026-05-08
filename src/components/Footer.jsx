import { motion } from 'framer-motion'

const footerLinks = {
  Product: ['How It Works', 'Features', 'Pricing', 'Security'],
  Company: ['About Us', 'Blog', 'Careers', 'Press'],
  Support: ['Documentation', 'Contact', 'Status', 'Privacy Policy'],
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <span className="font-display font-bold text-white text-sm">S</span>
              </div>
              <span className="font-display font-bold text-white text-xl">SoftSell</span>
            </div>
            <p className="font-body text-muted text-sm leading-relaxed mb-6">
              The world's most trusted platform for reselling software licenses.
            </p>
            <div className="flex gap-3">
              {['𝕏', 'in', '⌬'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-muted hover:text-white hover:border-accent/30 transition-all text-sm font-mono"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-white text-sm mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="font-body text-muted hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-muted text-sm">
            © {new Date().getFullYear()} SoftSell Technologies, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
            <span className="font-mono text-xs text-muted">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
