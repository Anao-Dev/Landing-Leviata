'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { MapPin, Calendar, Clock, AlertTriangle, Eye, X } from 'lucide-react'

const sightings = [
  {
    id: 1,
    location: 'Mariana Trench',
    coordinates: '11.3493° N, 142.1996° E',
    date: 'March 15, 2019',
    time: '23:47 UTC',
    depth: '10,994m',
    description: 'Deep-sea research vessel detected massive bio-signature. Equipment failure occurred moments later. Three crew members reported seeing "a wall of scales" before all lights extinguished.',
    classification: 'ALPHA',
    witnesses: 7,
  },
  {
    id: 2,
    location: 'Norwegian Sea',
    coordinates: '66.5039° N, 2.0000° E',
    date: 'December 3, 2021',
    time: '03:12 UTC',
    depth: '3,970m',
    description: 'Fishing trawler Nordlys encountered turbulent waters during calm conditions. Sonar registered an object 400m in length moving at 60 knots. Vessel found empty, crew missing.',
    classification: 'OMEGA',
    witnesses: 0,
  },
  {
    id: 3,
    location: 'Bermuda Triangle',
    coordinates: '25.0000° N, 71.0000° W',
    date: 'July 22, 2023',
    time: '14:33 UTC',
    depth: 'Surface',
    description: 'Multiple commercial aircraft reported sudden compass malfunctions and observed "serpentine shadow" beneath the clouds. Shadow estimated at 800m+ in length.',
    classification: 'GAMMA',
    witnesses: 234,
  },
  {
    id: 4,
    location: 'Challenger Deep',
    coordinates: '11.3280° N, 142.2028° E',
    date: 'September 8, 2024',
    time: '08:00 UTC',
    depth: '10,935m',
    description: 'Autonomous submersible captured 4.7 seconds of footage before signal loss. Frame analysis reveals single eye with estimated diameter of 15 meters.',
    classification: 'ALPHA',
    witnesses: 0,
  },
]

const classificationColors = {
  ALPHA: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/50' },
  OMEGA: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/50' },
  GAMMA: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/50' },
}

export function SightingsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [selectedSighting, setSelectedSighting] = useState<number | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section
      id="sightings"
      ref={containerRef}
      className="relative min-h-screen py-32 overflow-hidden"
    >
      {/* Background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 70% 30%, rgba(0, 255, 255, 0.05) 0%, transparent 40%),
              radial-gradient(ellipse at 30% 70%, rgba(255, 50, 50, 0.03) 0%, transparent 40%),
              linear-gradient(180deg, #050510 0%, #0a0a1a 50%, #050510 100%)
            `,
          }}
        />
        
        {/* Radar sweep effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(0, 255, 255, 0.3) 20deg, transparent 60deg)',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>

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
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-sm font-medium tracking-wider uppercase">
              Classified Intelligence
            </span>
          </motion.div>
          
          <h2 className="font-[var(--font-orbitron)] text-3xl md:text-5xl lg:text-6xl font-bold mb-4 glow-text">
            Documented Encounters
          </h2>
          <p className="text-[#6b8fa3] text-lg md:text-xl max-w-2xl mx-auto">
            Official records from global maritime surveillance networks
          </p>
        </motion.div>

        {/* Sightings grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {sightings.map((sighting, index) => {
            const colors = classificationColors[sighting.classification as keyof typeof classificationColors]
            
            return (
              <motion.div
                key={sighting.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => setSelectedSighting(sighting.id)}
                className="glass rounded-2xl p-6 cursor-pointer group relative overflow-hidden"
              >
                {/* Classification badge */}
                <div className={`absolute top-0 right-0 px-4 py-2 ${colors.bg} ${colors.text} text-xs font-bold tracking-wider rounded-bl-xl`}>
                  {sighting.classification}
                </div>

                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-[#00ffff]/10 group-hover:bg-[#00ffff]/20 transition-colors">
                    <MapPin className="w-6 h-6 text-[#00ffff]" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-orbitron)] text-xl font-bold text-[#e0f4ff] group-hover:text-[#00ffff] transition-colors">
                      {sighting.location}
                    </h3>
                    <p className="text-[#6b8fa3] text-sm font-mono">{sighting.coordinates}</p>
                  </div>
                </div>

                {/* Meta info */}
                <div className="flex flex-wrap gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-[#6b8fa3]">
                    <Calendar className="w-4 h-4" />
                    <span>{sighting.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6b8fa3]">
                    <Clock className="w-4 h-4" />
                    <span>{sighting.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6b8fa3]">
                    <Eye className="w-4 h-4" />
                    <span>{sighting.witnesses} witnesses</span>
                  </div>
                </div>

                {/* Description preview */}
                <p className="text-[#6b8fa3] line-clamp-2">{sighting.description}</p>

                {/* Depth indicator */}
                <div className="mt-4 pt-4 border-t border-[#00ffff]/10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6b8fa3] uppercase tracking-wider">Depth</span>
                    <span className="font-[var(--font-orbitron)] text-[#00ffff]">{sighting.depth}</span>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00ffff]/5 to-transparent" />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Modal for detailed view */}
        {selectedSighting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedSighting(null)}
          >
            <div className="absolute inset-0 bg-[#050510]/90 backdrop-blur-xl" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative glass-strong rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedSighting(null)}
                className="absolute top-4 right-4 p-2 text-[#6b8fa3] hover:text-[#00ffff] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {(() => {
                const sighting = sightings.find((s) => s.id === selectedSighting)!
                const colors = classificationColors[sighting.classification as keyof typeof classificationColors]
                
                return (
                  <>
                    <div className={`inline-flex px-3 py-1 ${colors.bg} ${colors.text} ${colors.border} border rounded-full text-xs font-bold tracking-wider mb-4`}>
                      CLASSIFICATION: {sighting.classification}
                    </div>
                    
                    <h3 className="font-[var(--font-orbitron)] text-3xl font-bold text-[#e0f4ff] mb-2">
                      {sighting.location}
                    </h3>
                    <p className="text-[#00ffff] font-mono mb-6">{sighting.coordinates}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="glass p-4 rounded-xl text-center">
                        <Calendar className="w-5 h-5 text-[#00ffff] mx-auto mb-2" />
                        <p className="text-[#6b8fa3] text-xs uppercase mb-1">Date</p>
                        <p className="text-[#e0f4ff] font-medium">{sighting.date}</p>
                      </div>
                      <div className="glass p-4 rounded-xl text-center">
                        <Clock className="w-5 h-5 text-[#00ffff] mx-auto mb-2" />
                        <p className="text-[#6b8fa3] text-xs uppercase mb-1">Time</p>
                        <p className="text-[#e0f4ff] font-medium">{sighting.time}</p>
                      </div>
                      <div className="glass p-4 rounded-xl text-center">
                        <Eye className="w-5 h-5 text-[#00ffff] mx-auto mb-2" />
                        <p className="text-[#6b8fa3] text-xs uppercase mb-1">Witnesses</p>
                        <p className="text-[#e0f4ff] font-medium">{sighting.witnesses}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-[#00ffff] text-sm uppercase tracking-wider mb-2">Incident Report</h4>
                      <p className="text-[#e0f4ff]/80 leading-relaxed">{sighting.description}</p>
                    </div>

                    <div className="flex items-center justify-between p-4 glass rounded-xl">
                      <span className="text-[#6b8fa3] text-sm">Recorded Depth</span>
                      <span className="font-[var(--font-orbitron)] text-2xl text-[#00ffff] glow-text">
                        {sighting.depth}
                      </span>
                    </div>
                  </>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
