'use client'
import React from 'react'
import { Music2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from './Sections'

export const Nav: React.FC = () => {
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll();
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const linkCls = 'text-sm md:text-[15px] text-white/90 hover:text-white transition'
  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition backdrop-blur ${scrolled ? 'bg-black/60 shadow-sm' : 'bg-transparent'}`}>
      <Container className="flex items-center justify-between py-3">
        <a href="#hero" className="flex items-center gap-2">
          <Music2 className="h-6 w-6 text-white" />
          <span className="text-white font-semibold tracking-wide">PLUSVIERDREI</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a className={linkCls} href="#shows">Shows</a>
          <a className={linkCls} href="#videos">Videos</a>
          <a className={linkCls} href="#media">Media</a>
          <a className={linkCls} href="#about">About</a>
          <a className={linkCls} href="#contact">Kontakt</a>
        </div>
        <div className="flex items-center gap-3">
          <a href="#contact"><Button size="sm" className="rounded-2xl">Booking</Button></a>
        </div>
      </Container>
    </div>
  )
}
