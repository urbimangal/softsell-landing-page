import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

const stats = [
  { value: '$2.4M+', label: 'Licenses Sold' },
  { value: '12,000+', label: 'Happy Sellers' },
  { value: '48hr', label: 'Avg. Payout Time' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full bg-emerald/8 blur-[100px]" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div {...fadeUp(0.1)}>
          <span className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs font-mono text-accent-light mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald animate-pulse" />
            Now live — instant license valuations
          </span>
        </motion.div>

        <motion.h1 {...fadeUp(0.2)} className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-white mb-6">
          Turn Unused Licenses<br />
          <span className="text-gradient">Into Real Money</span>
        </motion.h1>

        <motion.p {...fadeUp(0.35)} className="font-body text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          SoftSell is the trusted marketplace to resell your unused software licenses — fast, secure, and at the best market price.
        </motion.p>

        <motion.div {...fadeUp(0.45)} className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-accent hover:bg-accent-light text-white font-display font-semibold rounded-xl text-base transition-all duration-200 glow hover:shadow-accent/30 hover:shadow-xl hover:-translate-y-0.5"
          >
            Sell My License
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 glass text-white font-display font-semibold rounded-xl text-base hover:border-accent/30 transition-all duration-200"
          >
            See How It Works
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display font-bold text-3xl text-white">{value}</div>
              <div className="font-body text-sm text-muted mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-border flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-muted rounded-full" />
        </div>
      </div>
    </section>
  )
}
