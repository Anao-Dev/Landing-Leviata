'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const depthMarkers = [
  { depth: 0, label: 'Surface', zone: 'Sunlight Zone' },
  { depth: 200, label: '200m', zone: 'Twilight Zone' },
  { depth: 1000, label: '1000m', zone: 'Midnight Zone' },
  { depth: 4000, label: '4000m', zone: 'Abyssal Zone' },
  { depth: 6000, label: '6000m', zone: 'Hadal Zone' },
  { depth: 11000, label: '11000m', zone: 'THE DEEP' },
]

export function DepthIndicator() {
  const [currentDepth, setCurrentDepth] = useState(0)
  const { scrollYProgress } = useScroll()
  
  const depth = useTransform(scrollYProgress, [0, 1], [0, 11000])

  useEffect(() => {
    const unsubscribe = depth.on('change', (value) => {
      setCurrentDepth(Math.round(value))
    })
    return unsubscribe
  }, [depth])

  const getCurrentZone = () => {
    for (let i = depthMarkers.length - 1; i >= 0; i--) {
      if (currentDepth >= depthMarkers[i].depth) {
        return depthMarkers[i].zone
      }
    }
    return depthMarkers[0].zone
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.8 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
    >
      <div className="glass rounded-2xl p-4 w-24">
        {/* Current depth display */}
        <div className="text-center mb-4 pb-4 border-b border-[#00ffff]/20">
          <p className="text-[#6b8fa3] text-[10px] uppercase tracking-wider mb-1">Depth</p>
          <p className="font-[var(--font-orbitron)] text-lg text-[#00ffff] glow-text">
            {currentDepth.toLocaleString()}m
          </p>
        </div>

        {/* Vertical progress bar */}
        <div className="relative h-48 flex justify-center">
          {/* Track */}
          <div className="w-1 h-full bg-[#0d1f3c] rounded-full relative overflow-hidden">
            {/* Progress */}
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-[#00ffff] to-[#00bfff] rounded-full"
              style={{ height: `${(currentDepth / 11000) * 100}%` }}
            />
          </div>

          {/* Depth markers */}
          <div className="absolute left-8 top-0 h-full flex flex-col justify-between">
            {depthMarkers.map((marker) => (
              <div
                key={marker.depth}
                className={`text-[8px] transition-colors duration-300 ${
                  currentDepth >= marker.depth ? 'text-[#00ffff]' : 'text-[#6b8fa3]/50'
                }`}
              >
                {marker.label}
              </div>
            ))}
          </div>

          {/* Marker dots */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between -translate-x-1">
            {depthMarkers.map((marker) => (
              <motion.div
                key={marker.depth}
                className={`w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
                  currentDepth >= marker.depth
                    ? 'border-[#00ffff] bg-[#00ffff]/30'
                    : 'border-[#6b8fa3]/30 bg-transparent'
                }`}
                animate={
                  currentDepth >= marker.depth
                    ? { scale: [1, 1.2, 1] }
                    : {}
                }
                transition={{ duration: 0.5 }}
              />
            ))}
          </div>
        </div>

        {/* Current zone */}
        <div className="text-center mt-4 pt-4 border-t border-[#00ffff]/20">
          <p className="text-[#6b8fa3] text-[8px] uppercase tracking-wider mb-1">Zone</p>
          <p className="text-[#00bfff] text-[10px] font-medium">{getCurrentZone()}</p>
        </div>
      </div>
    </motion.div>
  )
}
