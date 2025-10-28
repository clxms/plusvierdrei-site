'use client'
import React from 'react'
import { Mail, Instagram, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Container } from './Sections'

export const Contact: React.FC = () => (
  <section id="contact" className="bg-black text-white">
    <Container>
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl md:text-5xl font-extrabold">Booking & Kontakt</h2>
          <p className="mt-3 text-white/70">Sende uns Datum, Location, Publikum & Anlass – wir melden uns mit Details.</p>
          <div className="mt-6 space-y-1 text-white/80">
            <p className="flex items-center gap-2"><Mail className="h-4 w-4"/> booking@plusvierdreiband.at</p>
            <p className="flex items-center gap-2"><Instagram className="h-4 w-4"/> @plusvierdrei</p>
            <p className="flex items-center gap-2"><Youtube className="h-4 w-4"/> youtube.com/@plusvierdrei</p>
          </div>
        </div>
        <Card>
          <CardHeader><CardTitle>Unverbindliche Anfrage</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={(e) => { e.preventDefault(); alert('Danke! Wir melden uns in Kürze.') }} className="space-y-4">
              <Input required placeholder="Dein Name"/>
              <Input required type="email" placeholder="E‑Mail"/>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input placeholder="Datum (z.B. 28.11.2025)"/>
                <Input placeholder="Ort/Location"/>
              </div>
              <Textarea placeholder="Nachricht – Anlass, Publikum, Uhrzeiten, Technik…" rows={5}/>
              <div className="flex items-center justify-between">
                <p className="text-xs text-white/50">Kein Shop, keine Zahlungen – nur Anfrage.</p>
                <Button type="submit" className="rounded-2xl">Senden</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </Container>
  </section>
)
