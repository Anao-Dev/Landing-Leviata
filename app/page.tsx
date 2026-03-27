'use client'

import { ParticleField } from '@/components/leviathan/particle-field'
import { BubbleEffect } from '@/components/leviathan/bubble-effect'
import { Navigation } from '@/components/leviathan/navigation'
import { HeroSection } from '@/components/leviathan/hero-section'
import { OriginSection } from '@/components/leviathan/origin-section'
import { LegendsSection } from '@/components/leviathan/legends-section'
import { SightingsSection } from '@/components/leviathan/sightings-section'
import { ContactSection } from '@/components/leviathan/contact-section'
import { Footer } from '@/components/leviathan/footer'
import { DepthIndicator } from '@/components/leviathan/depth-indicator'

export default function LeviathanLanding() {
  return (
    <main className="relative min-h-screen bg-[#050510] text-[#e0f4ff] overflow-x-hidden">
      {/* Background effects */}
      <ParticleField />
      <BubbleEffect />
      
      {/* Depth indicator */}
      <DepthIndicator />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main content */}
      <HeroSection />
      <OriginSection />
      <LegendsSection />
      <SightingsSection />
      <ContactSection />
      <Footer />
      
      {/* Global ambient glow */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 100%, rgba(0, 255, 255, 0.02) 0%, transparent 50%),
            radial-gradient(ellipse at 0% 50%, rgba(0, 191, 255, 0.01) 0%, transparent 30%),
            radial-gradient(ellipse at 100% 50%, rgba(107, 91, 149, 0.01) 0%, transparent 30%)
          `,
        }}
      />
    </main>
  )
}
