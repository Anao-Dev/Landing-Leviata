'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, AlertCircle, CheckCircle2, Radio, Shield, Eye } from 'lucide-react'

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    clearance: 'civilian',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 100%, rgba(0, 255, 255, 0.05) 0%, transparent 50%),
              linear-gradient(180deg, #050510 0%, #0a0a1a 100%)
            `,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
          >
            <Radio className="w-4 h-4 text-[#00ffff] animate-pulse" />
            <span className="text-[#00ffff] text-sm font-medium tracking-wider uppercase">
              Secure Channel Open
            </span>
          </motion.div>
          
          <h2 className="font-[var(--font-orbitron)] text-3xl md:text-5xl lg:text-6xl font-bold mb-4 glow-text">
            Report an Encounter
          </h2>
          <p className="text-[#6b8fa3] text-lg md:text-xl max-w-2xl mx-auto">
            Your testimony could save lives. All submissions are encrypted and reviewed by our analysis team.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-strong rounded-3xl p-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#00ff88]/20 flex items-center justify-center"
                >
                  <CheckCircle2 className="w-10 h-10 text-[#00ff88]" />
                </motion.div>
                <h3 className="font-[var(--font-orbitron)] text-2xl font-bold text-[#e0f4ff] mb-4">
                  Transmission Received
                </h3>
                <p className="text-[#6b8fa3] mb-6">
                  Your report has been encrypted and queued for analysis. 
                  A specialist will contact you within 48 hours if further information is required.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormState({ name: '', email: '', clearance: 'civilian', message: '' })
                  }}
                  className="px-6 py-3 glass rounded-full text-[#00ffff] hover:bg-[#00ffff]/10 transition-colors"
                >
                  Submit Another Report
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-8 space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-[#00ffff]/10">
                  <Shield className="w-5 h-5 text-[#00ffff]" />
                  <span className="text-[#00ffff] text-sm font-medium tracking-wider uppercase">
                    Encrypted Form
                  </span>
                </div>

                {/* Name field */}
                <div>
                  <label htmlFor="name" className="block text-[#6b8fa3] text-sm mb-2 uppercase tracking-wider">
                    Identification
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 glass rounded-xl bg-transparent text-[#e0f4ff] placeholder-[#6b8fa3]/50 focus:outline-none focus:ring-2 focus:ring-[#00ffff]/50 transition-all"
                    placeholder="Enter your name or codename"
                  />
                </div>

                {/* Email field */}
                <div>
                  <label htmlFor="email" className="block text-[#6b8fa3] text-sm mb-2 uppercase tracking-wider">
                    Secure Contact
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 glass rounded-xl bg-transparent text-[#e0f4ff] placeholder-[#6b8fa3]/50 focus:outline-none focus:ring-2 focus:ring-[#00ffff]/50 transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Clearance level */}
                <div>
                  <label htmlFor="clearance" className="block text-[#6b8fa3] text-sm mb-2 uppercase tracking-wider">
                    Clearance Level
                  </label>
                  <select
                    id="clearance"
                    value={formState.clearance}
                    onChange={(e) => setFormState({ ...formState, clearance: e.target.value })}
                    className="w-full px-4 py-3 glass rounded-xl bg-[#0a0a1a] text-[#e0f4ff] focus:outline-none focus:ring-2 focus:ring-[#00ffff]/50 transition-all cursor-pointer"
                  >
                    <option value="civilian">Civilian</option>
                    <option value="maritime">Maritime Professional</option>
                    <option value="military">Military Personnel</option>
                    <option value="researcher">Research Scientist</option>
                    <option value="classified">Classified</option>
                  </select>
                </div>

                {/* Message field */}
                <div>
                  <label htmlFor="message" className="block text-[#6b8fa3] text-sm mb-2 uppercase tracking-wider">
                    Incident Details
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-3 glass rounded-xl bg-transparent text-[#e0f4ff] placeholder-[#6b8fa3]/50 focus:outline-none focus:ring-2 focus:ring-[#00ffff]/50 transition-all resize-none"
                    placeholder="Describe your encounter in detail: location, date, time, conditions, and what you witnessed..."
                  />
                </div>

                {/* Warning */}
                <div className="flex items-start gap-3 p-4 glass rounded-xl">
                  <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <p className="text-[#6b8fa3] text-sm">
                    By submitting this form, you acknowledge that providing false information 
                    may result in permanent blacklisting from our intelligence network.
                  </p>
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-gradient-to-r from-[#00ffff] to-[#00bfff] text-[#050510] font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-[#050510]/30 border-t-[#050510] rounded-full"
                      />
                      Encrypting & Transmitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Submit Report
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Status card */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#00ff88] animate-pulse" />
                <span className="text-[#00ff88] text-sm font-medium uppercase tracking-wider">
                  Network Status: Active
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[#6b8fa3] text-xs uppercase mb-1">Active Monitors</p>
                  <p className="font-[var(--font-orbitron)] text-2xl text-[#e0f4ff]">2,847</p>
                </div>
                <div>
                  <p className="text-[#6b8fa3] text-xs uppercase mb-1">Reports Today</p>
                  <p className="font-[var(--font-orbitron)] text-2xl text-[#e0f4ff]">23</p>
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="glass rounded-2xl p-6">
              <h4 className="text-[#e0f4ff] font-medium mb-4">Why Report to Us?</h4>
              <ul className="space-y-4">
                {[
                  { icon: Shield, text: 'End-to-end encryption on all transmissions' },
                  { icon: Eye, text: 'Anonymous reporting option available' },
                  { icon: Radio, text: '24/7 monitoring by trained analysts' },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="p-2 rounded-lg bg-[#00ffff]/10">
                      <item.icon className="w-4 h-4 text-[#00ffff]" />
                    </div>
                    <span className="text-[#6b8fa3]">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Emergency notice */}
            <motion.div
              animate={{
                boxShadow: [
                  '0 0 0 rgba(255, 50, 50, 0)',
                  '0 0 20px rgba(255, 50, 50, 0.3)',
                  '0 0 0 rgba(255, 50, 50, 0)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="glass rounded-2xl p-6 border border-red-500/30"
            >
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="w-5 h-5 text-red-400" />
                <span className="text-red-400 font-medium">Emergency Protocol</span>
              </div>
              <p className="text-[#6b8fa3] text-sm">
                If you are currently witnessing an active encounter, activate your emergency beacon 
                and maintain safe distance. Do not attempt direct engagement.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
