import React from 'react'
import { Container } from './Sections'
import { Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const About: React.FC = () => (
  <section id="about" className="bg-black text-white">
    <Container>
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-extrabold">Wir sind PLUSVIERDREI</h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Ein Kollektiv aus Top‑Musiker:innen mit internationaler Live‑Erfahrung. Unser Set verbindet aktuelle Club‑Hits mit
            modernen Classics – alles live, alles tanzbar. Wir spielen Corporate Events, Festivals, Hochzeiten und Club‑Shows in ganz
            Österreich und darüber hinaus.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a href="#contact"><Button className="rounded-2xl">Booking anfragen</Button></a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white"><Instagram className="h-5 w-5"/> Instagram</a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-fuchsia-600/20 to-indigo-600/20 blur-2xl"/>
          <img
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2000&auto=format&fit=crop"
            alt="Band"
            className="relative rounded-3xl ring-1 ring-white/10"
          />
        </div>
      </div>
    </Container>
  </section>
)
