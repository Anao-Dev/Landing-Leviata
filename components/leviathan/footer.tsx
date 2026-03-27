'use client'

import { motion } from 'framer-motion'
import { Anchor, Github, Twitter, Youtube, Mail } from 'lucide-react'
import Link from 'next/link'

const footerLinks = {
  research: [
    { name: 'Origin Studies', href: '#origin' },
    { name: 'Cultural Analysis', href: '#legends' },
    { name: 'Encounter Database', href: '#sightings' },
    { name: 'Submit Evidence', href: '#contact' },
  ],
  resources: [
    { name: 'Safety Protocols', href: '#' },
    { name: 'Identification Guide', href: '#' },
    { name: 'Research Papers', href: '#' },
    { name: 'Maritime Alerts', href: '#' },
  ],
  organization: [
    { name: 'About DPMA', href: '#' },
    { name: 'Our Mission', href: '#' },
    { name: 'Join the Network', href: '#' },
    { name: 'Press Inquiries', href: '#' },
  ],
}

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
]

export function Footer() {
  return (
    <footer className="relative py-20 overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 0%, rgba(0, 255, 255, 0.03) 0%, transparent 50%),
            linear-gradient(180deg, #050510 0%, #030308 100%)
          `,
        }}
      />

      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00ffff]/30 to-transparent" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="#" className="flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Anchor className="w-8 h-8 text-[#00ffff]" />
              </motion.div>
              <span className="font-[var(--font-orbitron)] text-xl font-bold tracking-wider glow-text">
                LEVIATHAN
              </span>
            </Link>
            <p className="text-[#6b8fa3] mb-6 max-w-sm leading-relaxed">
              The Deep Phenomena Monitoring Agency (DPMA) is dedicated to documenting, 
              analyzing, and understanding anomalous maritime entities that exist beyond 
              conventional scientific explanation.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass rounded-xl text-[#6b8fa3] hover:text-[#00ffff] hover:bg-[#00ffff]/10 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="text-[#e0f4ff] font-medium mb-4 uppercase tracking-wider text-sm">Research</h4>
            <ul className="space-y-3">
              {footerLinks.research.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#6b8fa3] hover:text-[#00ffff] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#e0f4ff] font-medium mb-4 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#6b8fa3] hover:text-[#00ffff] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[#e0f4ff] font-medium mb-4 uppercase tracking-wider text-sm">Organization</h4>
            <ul className="space-y-3">
              {footerLinks.organization.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-[#6b8fa3] hover:text-[#00ffff] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#00ffff]/20 to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#6b8fa3] text-sm">
            © {new Date().getFullYear()} Deep Phenomena Monitoring Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link href="#" className="text-[#6b8fa3] hover:text-[#00ffff] transition-colors">
              Privacy Protocol
            </Link>
            <Link href="#" className="text-[#6b8fa3] hover:text-[#00ffff] transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="text-[#6b8fa3] hover:text-[#00ffff] transition-colors">
              Classification Guide
            </Link>
          </div>
        </div>

        {/* Easter egg */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 2 }}
          className="text-center mt-12 text-[#6b8fa3] text-xs italic"
        >
          &ldquo;The sea keeps its secrets... until it doesn&apos;t.&rdquo;
        </motion.p>
      </div>
    </footer>
  )
}
