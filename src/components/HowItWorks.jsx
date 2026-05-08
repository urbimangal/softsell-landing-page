import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    num: '01',
    icon: '📤',
    title: 'Upload Your License',
    desc: 'Submit your license key and software details through our secure form. Takes under 2 minutes.',
  },
  {
    num: '02',
    icon: '💡',
    title: 'Get an Instant Valuation',
    desc: 'Our AI engine analyzes market demand and gives you the best offer in real time.',
  },
  {
    num: '03',
    icon: '💸',
    title: 'Get Paid Fast',
    desc: 'Accept the offer and receive your payout via bank transfer or PayPal within 48 hours.',
  },
]

function Step({ step, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative flex flex-col items-center text-center group"
    >
      {index < steps.length - 1 && (
        <div className="hidden md:block absolute top-10 left-[calc(50%+60px)] right-[calc(-50%+60px)] h-px border-t border-dashed border-border z-0" />
      )}

      <div className="relative z-10 w-20 h-20 glass rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:border-accent/40 group-hover:glow transition-all duration-300">
        {step.icon}
        <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full text-xs font-mono font-bold text-white flex items-center justify-center">
          {step.num.slice(1)}
        </span>
      </div>

      <h3 className="font-display font-bold text-xl text-white mb-3">{step.title}</h3>
      <p className="font-body text-muted text-sm leading-relaxed max-w-xs">{step.desc}</p>
    </motion.div>
  )
}

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="how-it-works" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="font-mono text-xs text-accent uppercase tracking-widest">Simple Process</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            How It Works
          </h2>
          <p className="font-body text-muted max-w-xl mx-auto">
            From upload to payout in three simple steps. No hidden fees, no lengthy negotiations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, i) => (
            <Step key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
