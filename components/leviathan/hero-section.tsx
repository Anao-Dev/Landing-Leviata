'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ChevronDown, Volume2, VolumeX } from 'lucide-react'

const heroText = "FROM THE DEEPEST ABYSS, IT AWAKENS"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 100 }
  const eyeX = useSpring(mouseX, springConfig)
  const eyeY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      
      setMousePosition({
        x: (clientX - innerWidth / 2) / (innerWidth / 2),
        y: (clientY - innerHeight / 2) / (innerHeight / 2),
      })

      // Eye tracking
      mouseX.set((clientX - innerWidth / 2) / 30)
      mouseY.set((clientY - innerHeight / 2) / 30)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const titleVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      filter: 'blur(10px)',
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background Layers */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        {/* Deep ocean gradient */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 120%, rgba(0, 100, 150, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 30% 80%, rgba(0, 191, 255, 0.08) 0%, transparent 40%),
              radial-gradient(ellipse at 70% 90%, rgba(107, 91, 149, 0.1) 0%, transparent 40%),
              linear-gradient(180deg, #050510 0%, #0a0a1a 50%, #050510 100%)
            `,
          }}
        />

        {/* Animated light rays */}
        <motion.div
          animate={{
            background: [
              'linear-gradient(180deg, rgba(0, 255, 255, 0.03) 0%, transparent 60%)',
              'linear-gradient(180deg, rgba(0, 191, 255, 0.05) 0%, transparent 70%)',
              'linear-gradient(180deg, rgba(0, 255, 255, 0.03) 0%, transparent 60%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0"
        />

        {/* Caustics effect */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.009' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            animation: 'caustics 20s linear infinite',
          }}
        />
      </motion.div>

      {/* Leviathan Eye */}
      <motion.div
        style={{ opacity }}
        className="absolute z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.5, ease: 'easeOut' }}
      >
        <motion.div
          animate={{
            boxShadow: isHovered
              ? [
                  '0 0 60px rgba(0, 255, 255, 0.4), 0 0 120px rgba(0, 255, 255, 0.2), inset 0 0 60px rgba(0, 255, 255, 0.1)',
                  '0 0 100px rgba(0, 255, 255, 0.6), 0 0 200px rgba(0, 255, 255, 0.3), inset 0 0 80px rgba(0, 255, 255, 0.2)',
                  '0 0 60px rgba(0, 255, 255, 0.4), 0 0 120px rgba(0, 255, 255, 0.2), inset 0 0 60px rgba(0, 255, 255, 0.1)',
                ]
              : [
                  '0 0 30px rgba(0, 255, 255, 0.2), 0 0 60px rgba(0, 255, 255, 0.1)',
                  '0 0 50px rgba(0, 255, 255, 0.3), 0 0 100px rgba(0, 255, 255, 0.15)',
                  '0 0 30px rgba(0, 255, 255, 0.2), 0 0 60px rgba(0, 255, 255, 0.1)',
                ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          className="relative w-48 h-48 md:w-64 md:h-64 rounded-full cursor-pointer"
          style={{
            background: `
              radial-gradient(ellipse 100% 100% at 50% 50%, 
                rgba(0, 255, 255, 0.1) 0%, 
                rgba(10, 10, 26, 0.9) 40%, 
                rgba(5, 5, 16, 1) 70%
              )
            `,
            border: '2px solid rgba(0, 255, 255, 0.3)',
          }}
        >
          {/* Iris */}
          <motion.div
            style={{ x: eyeX, y: eyeY }}
            className="absolute inset-6 md:inset-8 rounded-full overflow-hidden"
            animate={{
              background: [
                'radial-gradient(circle at 50% 50%, #00ffff 0%, #00bfff 30%, #0088aa 60%, #050510 100%)',
                'radial-gradient(circle at 50% 50%, #00ffff 0%, #00ffaa 30%, #006699 60%, #050510 100%)',
                'radial-gradient(circle at 50% 50%, #00ffff 0%, #00bfff 30%, #0088aa 60%, #050510 100%)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Pupil */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ x: eyeX, y: eyeY }}
            >
              <motion.div
                animate={{
                  height: isHovered ? '60%' : '40%',
                  width: isHovered ? '30%' : '20%',
                }}
                transition={{ duration: 0.3 }}
                className="bg-black rounded-full relative"
                style={{
                  boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.8)',
                }}
              >
                {/* Pupil highlight */}
                <div className="absolute top-2 left-2 w-2 h-2 bg-white/60 rounded-full" />
              </motion.div>
            </motion.div>

            {/* Iris patterns */}
            <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100">
              {[...Array(12)].map((_, i) => (
                <motion.line
                  key={i}
                  x1="50"
                  y1="50"
                  x2="50"
                  y2="5"
                  stroke="url(#irisGradient)"
                  strokeWidth="1"
                  transform={`rotate(${i * 30} 50 50)`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: i * 0.1 }}
                />
              ))}
              <defs>
                <linearGradient id="irisGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00ffff" stopOpacity="0" />
                  <stop offset="100%" stopColor="#00ffff" stopOpacity="0.8" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Eye reflection */}
          <div 
            className="absolute top-6 right-10 w-8 h-8 rounded-full bg-white/10 blur-sm"
            style={{ transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)` }}
          />
        </motion.div>
      </motion.div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-20 text-center px-6 pt-32"
      >
        {/* Pre-title */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-[#00bfff] text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-medium"
        >
          Witness the Ancient Terror
        </motion.p>

        {/* Main title */}
        <motion.h1
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="font-[var(--font-orbitron)] text-4xl md:text-6xl lg:text-8xl font-black tracking-tight mb-8"
        >
          <span className="block glow-text-strong">THE</span>
          <motion.span 
            className="block text-6xl md:text-8xl lg:text-[12rem] leading-none"
            style={{
              background: 'linear-gradient(180deg, #00ffff 0%, #00bfff 50%, #0088aa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 30px rgba(0, 255, 255, 0.5))',
            }}
          >
            {heroText.split('').map((letter, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="inline-block"
                style={{ 
                  marginRight: letter === ' ' ? '0.5em' : '-0.02em',
                  display: letter === ' ' ? 'inline' : 'inline-block',
                }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            )).slice(0, 9)}
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="text-[#6b8fa3] text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          {heroText}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0, 255, 255, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#00ffff] to-[#00bfff] text-[#050510] font-bold rounded-full text-lg tracking-wide"
          >
            Begin Your Descent
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: '#00ffff' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-[#00ffff]/50 text-[#00ffff] font-bold rounded-full text-lg tracking-wide backdrop-blur-sm"
          >
            Learn the Legends
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Sound toggle */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        onClick={() => setSoundEnabled(!soundEnabled)}
        className="absolute bottom-24 right-6 p-3 glass rounded-full text-[#00ffff] hover:bg-[#00ffff]/10 transition-colors z-30"
        aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
      >
        {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </motion.button>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-[#6b8fa3]"
        >
          <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
          <ChevronDown className="w-5 h-5 text-[#00ffff]" />
        </motion.div>
      </motion.div>

      {/* Scan lines overlay */}
      <div className="absolute inset-0 scan-lines pointer-events-none z-40 opacity-50" />
    </section>
  )
}
