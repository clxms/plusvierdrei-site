import { Nav } from '@/components/site/Nav'
import { Hero } from '@/components/site/Hero'
import { Shows } from '@/components/site/Shows'
import { Videos } from '@/components/site/Videos'
import { Media } from '@/components/site/Media'
import { About } from '@/components/site/About'
import { Player } from '@/components/site/Player'
import { Contact } from '@/components/site/Contact'

export default function Page() {
  return (
    <main className="min-h-screen bg-black">
      <Nav />
      <Hero />
      <Shows />
      <Videos />
      <Media />
      <About />
      <Player />
      <Contact />
      <footer className="border-t border-white/10 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10 flex items-center justify-between">
          <p className="text-white/60 text-sm">© {new Date().getFullYear()} PLUSVIERDREI</p>
          <div className="flex gap-4 text-white/70">
            <a href="#">Impressum</a>
            <a href="#">Datenschutz</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
