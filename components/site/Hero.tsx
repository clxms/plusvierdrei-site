'use client'
import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Container } from './Sections'

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 400], [0, -80])
  return (
    <section id="hero" className="pt-24 md:pt-28 pb-0 overflow-hidden bg-black relative">
      <div className="absolute inset-0 -z-10">
        <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2000&auto=format&fit=crop">
          <source src="https://cdn.coverr.co/videos/coverr-people-at-a-concert-9710/1080p.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black" />
      </div>
      <Container>
        <motion.div style={{ y }} className="max-w-3xl">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">PLUSVIERDREI</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }} className="mt-5 text-lg md:text-xl text-white/80 max-w-2xl">Modern • Energetisch • Live – Keine Tickets, kein Shop. Nur Musik und Shows.</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#shows"><Button size="lg" className="rounded-2xl">Nächste Shows</Button></a>
            <a href="#videos"><Button variant="secondary" size="lg" className="rounded-2xl">Watch Videos</Button></a>
          </motion.div>
        </motion.div>
        <div className="mt-16 overflow-hidden">
          <motion.div className="flex gap-16 whitespace-nowrap text-white/60 text-sm md:text-base" animate={{ x: [0, -600] }} transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}>
            {new Array(12).fill(0).map((_, i) => (
              <span key={i} className="tracking-widest">• LIVE • VIDEO • EVENTS • CORPORATE • WEDDINGS • CLUB • FESTIVAL </span>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
