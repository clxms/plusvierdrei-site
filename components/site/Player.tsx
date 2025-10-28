'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { Container } from './Sections'
import { Play, Pause } from 'lucide-react'

export const Player: React.FC = () => {
  const audioRef = React.useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = React.useState(false)
  const toggle = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) { a.play(); setPlaying(true) } else { a.pause(); setPlaying(false) }
  }
  return (
    <section id="listen" className="bg-gradient-to-b from-black to-zinc-950 text-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold">Hörprobe</h2>
            <p className="mt-2 text-white/70">Kurzer Einblick in unseren Live‑Sound.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={toggle} className="rounded-2xl" variant="secondary">
              {playing ? (<><Pause className="mr-2 h-4 w-4"/>Pause</>) : (<><Play className="mr-2 h-4 w-4"/>Play</>)}
            </Button>
            <audio ref={audioRef} src="https://cdn.pixabay.com/download/audio/2023/07/14/audio_2b8d2a3bba.mp3?filename=future-bass-149039.mp3" preload="none"/>
          </div>
        </div>
      </Container>
    </section>
  )
}
