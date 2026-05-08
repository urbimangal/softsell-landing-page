import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const licenseTypes = [
  'Select license type',
  'Microsoft Office / 365',
  'Adobe Creative Cloud',
  'AutoCAD / Autodesk',
  'Salesforce',
  'JetBrains IDE',
  'Slack / Notion / Tools',
  'Other',
]

const initialForm = { name: '', email: '', company: '', licenseType: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required'
    if (!form.company.trim()) e.company = 'Company is required'
    if (!form.licenseType || form.licenseType === licenseTypes[0]) e.licenseType = 'Please select a license type'
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSubmitted(true)
  }

  const inputClass = (field) =>
    `w-full bg-surface border ${errors[field] ? 'border-red-500/60' : 'border-border'} rounded-xl px-4 py-3 font-body text-sm text-white placeholder-muted focus:outline-none focus:border-accent/60 transition-colors`

  return (
    <section id="contact" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald/5 blur-[100px]" />
      </div>
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs text-accent uppercase tracking-widest">Get In Touch</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Start Selling Today
          </h2>
          <p className="font-body text-muted">
            Fill out the form and our team will get back to you with a valuation within 24 hours.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-10"
        >
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-emerald/20 flex items-center justify-center text-4xl mx-auto mb-4">
                ✅
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">We'll be in touch!</h3>
              <p className="font-body text-muted">Expect a valuation in your inbox within 24 hours.</p>
              <button
                onClick={() => { setForm(initialForm); setSubmitted(false) }}
                className="mt-6 text-sm text-accent hover:text-accent-light font-body underline underline-offset-2"
              >
                Submit another license
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-body text-xs text-muted mb-1.5">Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Alex Johnson" className={inputClass('name')} />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label className="block font-body text-xs text-muted mb-1.5">Work Email</label>
                <input name="email" value={form.email} onChange={handleChange} placeholder="alex@company.com" className={inputClass('email')} />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>
              <div>
                <label className="block font-body text-xs text-muted mb-1.5">Company</label>
                <input name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" className={inputClass('company')} />
                {errors.company && <p className="mt-1 text-xs text-red-400">{errors.company}</p>}
              </div>
              <div>
                <label className="block font-body text-xs text-muted mb-1.5">License Type</label>
                <select name="licenseType" value={form.licenseType} onChange={handleChange} className={inputClass('licenseType') + ' cursor-pointer'}>
                  {licenseTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.licenseType && <p className="mt-1 text-xs text-red-400">{errors.licenseType}</p>}
              </div>
              <div className="sm:col-span-2">
                <label className="block font-body text-xs text-muted mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your license — quantity, expiry date, etc."
                  className={inputClass('message') + ' resize-none'}
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <button
                  onClick={handleSubmit}
                  className="w-full py-4 bg-accent hover:bg-accent-light text-white font-display font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 glow"
                >
                  Get My Free Valuation →
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
