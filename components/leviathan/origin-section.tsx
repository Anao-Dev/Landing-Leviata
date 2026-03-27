'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Waves, Shield, Eye, Skull } from 'lucide-react'

const originData = {
  title: 'The Ancient Origin',
  subtitle: 'Before humanity walked the earth, IT ruled the primordial seas',
  description: `In the unfathomable depths where light dares not venture, an entity of incomprehensible power slumbers. The Leviathan—a name whispered in terror across millennia—is not merely a creature, but a force of nature itself. Ancient texts speak of its emergence from the cosmic void, predating even the formation of our world.`,
  stats: [
    { icon: Waves, label: 'Depth', value: '36,000ft', description: 'Deepest recorded sighting' },
    { icon: Shield, label: 'Age', value: '∞', description: 'Beyond mortal comprehension' },
    { icon: Eye, label: 'Witnesses', value: '847', description: 'Documented encounters' },
    { icon: Skull, label: 'Survivors', value: '12', description: 'Who lived to tell' },
  ],
}

export function OriginSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])

  return (
    <section
      id="origin"
      ref={containerRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      {/* Background elements */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 30%, rgba(0, 191, 255, 0.05) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 70%, rgba(107, 91, 149, 0.05) 0%, transparent 50%),
              linear-gradient(180deg, #050510 0%, #0a0a1a 50%, #050510 100%)
            `,
          }}
        />
        
        {/* Animated grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00ffff" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </motion.div>

      <motion.div style={{ y: textY }} className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block w-20 h-0.5 bg-gradient-to-r from-transparent via-[#00ffff] to-transparent mb-6"
          />
          <h2 className="font-[var(--font-orbitron)] text-3xl md:text-5xl lg:text-6xl font-bold mb-4 glow-text">
            {originData.title}
          </h2>
          <p className="text-[#6b8fa3] text-lg md:text-xl max-w-2xl mx-auto">
            {originData.subtitle}
          </p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-lg md:text-xl text-[#e0f4ff]/80 leading-relaxed mb-8">
              {originData.description}
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="glass p-6 rounded-2xl"
            >
              <blockquote className="italic text-[#00bfff] text-lg border-l-2 border-[#00ffff] pl-4">
                &ldquo;The sea grew silent. Even the waves dared not break. And from the darkness below, 
                a single eye opened—vast as the moon, ancient as time itself.&rdquo;
              </blockquote>
              <p className="mt-4 text-[#6b8fa3] text-sm">— Captain Elias Marsh, 1847 (final log entry)</p>
            </motion.div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {originData.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass p-6 rounded-2xl group cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-[#00ffff]/10 group-hover:bg-[#00ffff]/20 transition-colors">
                    <stat.icon className="w-5 h-5 text-[#00ffff]" />
                  </div>
                  <span className="text-[#6b8fa3] text-sm font-medium uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="font-[var(--font-orbitron)] text-3xl md:text-4xl font-bold text-[#00ffff] glow-text mb-2"
                >
                  {stat.value}
                </motion.p>
                <p className="text-[#6b8fa3] text-sm">{stat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.2 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00ffff" />
                <stop offset="100%" stopColor="#00bfff" />
              </linearGradient>
            </defs>
            {[...Array(5)].map((_, i) => (
              <motion.circle
                key={i}
                cx="100"
                cy="100"
                r={30 + i * 15}
                fill="none"
                stroke="url(#circleGrad)"
                strokeWidth="0.5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 0.3 - i * 0.05 } : {}}
                transition={{ duration: 2, delay: 0.5 + i * 0.2 }}
              />
            ))}
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
