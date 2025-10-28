'use client'
import React from 'react'
import { Container } from './Sections'

const media = [
  { src: 'https://images.unsplash.com/photo-1483412051900-977e9b50b219?q=80&w=2000&auto=format&fit=crop', alt: 'Concert 1' },
  { src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2000&auto=format&fit=crop', alt: 'Concert 2' },
  { src: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2000&auto=format&fit=crop', alt: 'Concert 3' },
  { src: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=2000&auto=format&fit=crop', alt: 'Concert 4' }
]

export const Media: React.FC = () => (
  <section id="media" className="bg-gradient-to-b from-zinc-950 to-black text-white">
    <Container>
      <h2 className="text-3xl md:text-5xl font-extrabold">Media</h2>
      <p className="mt-3 text-white/70 max-w-2xl">Pressefotos, Bühnenmomente & Behind‑the‑Scenes.</p>
      <div className="mt-10 grid md:grid-cols-4 gap-4">
        {media.map((m, i) => (
          <button key={i} className="group relative overflow-hidden rounded-2xl ring-1 ring-white/10">
            <img src={m.src} alt={m.alt} className="h-48 w-full object-cover transition group-hover:scale-105"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"/>
          </button>
        ))}
      </div>
    </Container>
  </section>
)
