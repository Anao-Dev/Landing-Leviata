'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const legends = [
  {
    id: 1,
    culture: 'Hebrew',
    title: 'The Primordial Chaos',
    era: '~1000 BCE',
    description: `In the Book of Job, Leviathan is described as a creature that "makes the deep boil like a pot" and leaves a shining wake behind it. God speaks of Leviathan as the ultimate test of human hubris—a being that cannot be conquered by mortal means.`,
    quote: 'Can you draw out Leviathan with a fishhook or press down its tongue with a cord?',
    source: 'Job 41:1',
  },
  {
    id: 2,
    culture: 'Ugaritic',
    title: 'Lotan the Seven-Headed',
    era: '~1400 BCE',
    description: `The Canaanite texts speak of Lotan, a seven-headed serpent of the sea, servant to the god of death. This twisted dragon ruled the primordial waters, its many heads representing the chaos that existed before creation.`,
    quote: 'You crushed the heads of Leviathan; you gave him as food to the creatures of the wilderness.',
    source: 'Psalm 74:14',
  },
  {
    id: 3,
    culture: 'Mesopotamian',
    title: 'Tiamat the Mother',
    era: '~1800 BCE',
    description: `Before even Leviathan was named, the Babylonians spoke of Tiamat—the primordial goddess of the salt sea. From her body, the heavens and earth were formed. Some scholars believe Leviathan and Tiamat share the same terrifying origin.`,
    quote: 'When on high the heaven had not been named, firm ground below had not been called by name...',
    source: 'Enuma Elish',
  },
  {
    id: 4,
    culture: 'Norse',
    title: 'Jörmungandr',
    era: '~1000 CE',
    description: `The Midgard Serpent, child of Loki, grew so large that it encircled the entire world and grasped its own tail. When it releases its tail, Ragnarök begins. Some believe this serpent and Leviathan are manifestations of the same cosmic entity.`,
    quote: 'The serpent writhes in giant wrath, and the waves crash upon the shores.',
    source: 'Völuspá',
  },
]

export function LegendsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % legends.length)
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + legends.length) % legends.length)

  return (
    <section
      id="legends"
      ref={containerRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      {/* Background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 50%, rgba(107, 91, 149, 0.1) 0%, transparent 60%),
              linear-gradient(180deg, #050510 0%, #0a0a1a 100%)
            `,
          }}
        />
        
        {/* Animated ancient symbols */}
        <div className="absolute inset-0 opacity-5">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#00ffff] font-[var(--font-orbitron)] text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              ⚓
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block w-20 h-0.5 bg-gradient-to-r from-transparent via-[#00ffff] to-transparent mb-6"
          />
          <h2 className="font-[var(--font-orbitron)] text-3xl md:text-5xl lg:text-6xl font-bold mb-4 glow-text">
            Across Cultures & Time
          </h2>
          <p className="text-[#6b8fa3] text-lg md:text-xl max-w-2xl mx-auto">
            Every civilization has trembled before its legend
          </p>
        </motion.div>

        {/* Timeline indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center gap-4 mb-12"
        >
          {legends.map((legend, index) => (
            <motion.button
              key={legend.id}
              onClick={() => setActiveIndex(index)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all ${
                index === activeIndex
                  ? 'text-[#00ffff]'
                  : 'text-[#6b8fa3] hover:text-[#00bfff]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {legend.culture}
              {index === activeIndex && (
                <motion.div
                  layoutId="activeLegend"
                  className="absolute inset-0 gradient-border rounded-full -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Legend carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation buttons */}
          <motion.button
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 p-3 glass rounded-full text-[#00ffff] hover:bg-[#00ffff]/10 transition-colors"
            aria-label="Previous legend"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1, x: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 p-3 glass rounded-full text-[#00ffff] hover:bg-[#00ffff]/10 transition-colors"
            aria-label="Next legend"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          {/* Legend cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="glass-strong rounded-3xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Left side - Info */}
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#00ffff]/10 text-[#00ffff] rounded-full">
                      {legends[activeIndex].era}
                    </span>
                    <span className="px-3 py-1 text-xs font-medium tracking-wider uppercase bg-[#6b5b95]/20 text-[#a08fc8] rounded-full">
                      {legends[activeIndex].culture} Mythology
                    </span>
                  </div>
                  
                  <h3 className="font-[var(--font-orbitron)] text-2xl md:text-3xl font-bold text-[#e0f4ff] mb-4">
                    {legends[activeIndex].title}
                  </h3>
                  
                  <p className="text-[#6b8fa3] text-lg leading-relaxed">
                    {legends[activeIndex].description}
                  </p>
                </div>

                {/* Right side - Quote */}
                <div className="relative">
                  <Quote className="absolute -top-4 -left-4 w-12 h-12 text-[#00ffff]/20" />
                  <div className="glass p-6 rounded-2xl">
                    <p className="text-[#00bfff] text-xl italic leading-relaxed mb-4">
                      &ldquo;{legends[activeIndex].quote}&rdquo;
                    </p>
                    <p className="text-[#6b8fa3] text-sm text-right">
                      — {legends[activeIndex].source}
                    </p>
                  </div>
                  <Quote className="absolute -bottom-4 -right-4 w-12 h-12 text-[#00ffff]/20 rotate-180" />
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-8 flex gap-2">
                {legends.map((_, index) => (
                  <motion.div
                    key={index}
                    className="h-1 rounded-full flex-1 bg-[#0d1f3c] overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#00ffff] to-[#00bfff]"
                      initial={{ width: 0 }}
                      animate={{ width: index === activeIndex ? '100%' : index < activeIndex ? '100%' : '0%' }}
                      transition={{ duration: index === activeIndex ? 5 : 0.3 }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
