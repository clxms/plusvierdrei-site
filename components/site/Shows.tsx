'use client'
import React from 'react'
import { Calendar, MapPin, Ticket } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Container, GradientBlur } from './Sections'

const showsData = [
  { date: '28.11.2025', city: 'Wien', venue: 'Grelle Forelle', link: '#', soldOut: false },
  { date: '12.12.2025', city: 'Linz', venue: 'Posthof', link: '#', soldOut: false },
  { date: '20.12.2025', city: 'Graz', venue: 'PPC', link: '#', soldOut: true },
  { date: '31.12.2025', city: 'Innsbruck', venue: 'Dogana', link: '#', soldOut: false }
]

export const Shows: React.FC = () => (
  <section id="shows" className="bg-gradient-to-b from-black to-zinc-950 text-white relative">
    <GradientBlur />
    <Container>
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-extrabold">Shows</h2>
          <p className="mt-3 text-white/70 max-w-2xl">Alle kommenden Termine. Keine Ticketverkäufe auf dieser Seite – Links führen zu Veranstaltern.</p>
        </div>
      </div>
      <div className="mt-10 grid gap-4">
        {showsData.map((s, i) => (
          <div key={i} className="opacity-0 translate-y-3 animate-[fadeInUp_0.5s_forwards]" style={{ ['--i' as any]: i }}>
            <Card className="hover:bg-white/10 transition">
              <CardContent className="p-5 md:p-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 md:gap-8">
                  <div className="flex items-center gap-2 text-white/80"><Calendar className="h-5 w-5"/><span className="font-medium">{s.date}</span></div>
                  <div className="hidden md:flex items-center gap-2 text-white/70"><MapPin className="h-5 w-5"/><span>{s.city} • {s.venue}</span></div>
                </div>
                <div className="flex items-center gap-3">
                  {s.soldOut ? (
                    <span className="px-3 py-1 text-xs rounded-full bg-red-500/20 text-red-300 border border-red-500/30">AUSVERKAUFT</span>
                  ) : (
                    <a href={s.link} target="_blank" rel="noreferrer">
                      <Button className="rounded-2xl" variant="secondary"><Ticket className="mr-2 h-4 w-4"/> Info</Button>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </Container>
  </section>
)
