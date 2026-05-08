import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    icon: '⚡',
    title: 'Instant Valuations',
    desc: 'AI-powered pricing engine delivers real-time market offers. No waiting, no guessing.',
    tag: 'AI-Powered',
  },
  {
    icon: '🔒',
    title: 'Bank-Grade Security',
    desc: 'All transactions are encrypted end-to-end. Your license data is never shared without consent.',
    tag: 'Secure',
  },
  {
    icon: '🌍',
    title: 'Global Marketplace',
    desc: 'Access buyers from 40+ countries. More buyers means better prices for your licenses.',
    tag: '40+ Countries',
  },
  {
    icon: '📊',
    title: 'Market Analytics',
    desc: 'See live demand trends for any software. Know the right time to sell for maximum value.',
    tag: 'Live Data',
  },
  {
    icon: '🤝',
    title: 'Verified Buyers Only',
    desc: 'Every buyer on SoftSell is KYC-verified. Zero fraud, zero chargebacks.',
    tag: 'Trusted',
  },
  {
    icon: '💬',
    title: '24/7 Support',
    desc: 'Real human support available around the clock. We\'re here from upload to payout.',
    tag: 'Always On',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass rounded-2xl p-6 hover:border-accent/20 hover:glow transition-all duration-300 group cursor-default"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-2xl group-hover:bg-accent/20 transition-colors">
          {feature.icon}
        </div>
        <span className="font-mono text-[10px] text-accent bg-accent/10 px-2 py-1 rounded-full">
          {feature.tag}
        </span>
      </div>
      <h3 className="font-display font-bold text-lg text-white mb-2">{feature.title}</h3>
      <p className="font-body text-sm text-muted leading-relaxed">{feature.desc}</p>
    </motion.div>
  )
}

export default function Features() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="features" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-accent uppercase tracking-widest">Why SoftSell</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Built for Sellers
          </h2>
          <p className="font-body text-muted max-w-xl mx-auto">
            Every feature is designed to maximize your payout and minimize friction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
