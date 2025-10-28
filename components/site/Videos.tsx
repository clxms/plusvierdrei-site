'use client'
import React from 'react'
import { Container } from './Sections'
import { ChevronRight } from 'lucide-react'

const videos = [
  { id: '1', title: 'Live @ Vienna', yt: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { id: '2', title: 'Studio Session', yt: 'https://www.youtube.com/embed/aqz-KE-bpKQ' },
  { id: '3', title: 'Highlights', yt: 'https://www.youtube.com/embed/tgbNymZ7vqY' }
]

export const Videos: React.FC = () => (
  <section id="videos" className="bg-black text-white">
    <Container>
      <div className="flex items-end justify-between">
        <h2 className="text-3xl md:text-5xl font-extrabold">Videos</h2>
        <a href="#media" className="text-white/70 hover:text-white text-sm md:text-base flex items-center">Mehr Media <ChevronRight className="ml-1 h-4 w-4"/></a>
      </div>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {videos.map((v, i) => (
          <div key={v.id} className="group opacity-0 translate-y-3 animate-[fadeInUp_0.5s_forwards]" style={{ ['--i' as any]: i }}>
            <div className="aspect-video overflow-hidden rounded-2xl ring-1 ring-white/10">
              <iframe className="h-full w-full" src={v.yt} title={v.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            </div>
            <p className="mt-3 text-white/80">{v.title}</p>
          </div>
        ))}
      </div>
    </Container>
  </section>
)
