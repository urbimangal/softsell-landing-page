import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'IT Manager, NovaTech Corp',
    avatar: 'SC',
    color: 'from-violet-500 to-indigo-500',
    quote: 'We had 40 unused Adobe licenses after a team restructure. SoftSell converted them to cash in under 3 days. The valuation was better than I expected — easily the smoothest B2B transaction I\'ve done.',
    stars: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Freelance Developer',
    avatar: 'MR',
    color: 'from-emerald-500 to-teal-500',
    quote: 'I\'ve been reselling surplus dev tool licenses for 2 years now. SoftSell consistently gives the highest payouts and the support team actually responds. This is the only platform I trust.',
    stars: 5,
  },
  {
    name: 'Priya Nair',
    role: 'CFO, Bridgepoint Solutions',
    avatar: 'PN',
    color: 'from-pink-500 to-rose-500',
    quote: 'From a financial compliance standpoint, SoftSell is the only platform we\'d use. Fully documented, KYC-verified buyers, and the payout timeline is predictable. Exactly what enterprise needs.',
    stars: 5,
  },
]

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function TestimonialCard({ t, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass rounded-2xl p-7 flex flex-col hover:border-white/10 transition-all duration-300"
    >
      <StarRating count={t.stars} />
      <p className="font-body text-slate-300 text-sm leading-relaxed flex-1 mb-6">"{t.quote}"</p>
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-display font-bold text-white text-sm`}>
          {t.avatar}
        </div>
        <div>
          <div className="font-display font-semibold text-white text-sm">{t.name}</div>
          <div className="font-body text-muted text-xs">{t.role}</div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="testimonials" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/6 blur-[100px]" />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-accent uppercase tracking-widest">Social Proof</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Trusted by Thousands
          </h2>
          <p className="font-body text-muted max-w-xl mx-auto">
            From freelancers to Fortune 500 IT teams — real people, real results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
