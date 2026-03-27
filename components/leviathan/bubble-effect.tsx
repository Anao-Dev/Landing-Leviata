'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Bubble {
  id: number
  x: number
  delay: number
  duration: number
  size: number
}

export function BubbleEffect() {
  const [bubbles, setBubbles] = useState<Bubble[]>([])

  useEffect(() => {
    const generateBubbles = () => {
      const newBubbles: Bubble[] = []
      for (let i = 0; i < 20; i++) {
        newBubbles.push({
          id: i,
          x: Math.random() * 100,
          delay: Math.random() * 10,
          duration: 8 + Math.random() * 12,
          size: 4 + Math.random() * 16,
        })
      }
      setBubbles(newBubbles)
    }

    generateBubbles()
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full"
          style={{
            left: `${bubble.x}%`,
            bottom: '-50px',
            width: bubble.size,
            height: bubble.size,
            background: `radial-gradient(circle at 30% 30%, rgba(0, 255, 255, 0.4), rgba(0, 191, 255, 0.1))`,
            border: '1px solid rgba(0, 255, 255, 0.3)',
            boxShadow: `0 0 ${bubble.size}px rgba(0, 255, 255, 0.3)`,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, Math.sin(bubble.id) * 50, -Math.sin(bubble.id) * 30, 0],
            scale: [0, 1, 1, 0.5],
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
