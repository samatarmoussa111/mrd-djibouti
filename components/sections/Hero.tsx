import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden bg-navy px-4 text-white">

      {/* Background pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 40%, oklch(0.47 0.194 252) 0%, transparent 50%), radial-gradient(circle at 75% 70%, oklch(0.68 0.126 222) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">

        <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/70">
          Mouvement pour le Renouveau Démocratique et le Développement
        </span>

        <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Un Djibouti{' '}
          <span className="text-secondary">libre</span>,{' '}
          <span className="text-secondary">juste</span>{' '}
          et{' '}
          <span className="text-secondary">prospère</span>
        </h1>

        <p className="mt-6 text-base leading-relaxed text-white/70 sm:text-lg md:mx-auto md:max-w-2xl">
          Le MRD porte un projet politique alternatif pour transformer Djibouti
          en un État éducateur, protecteur, responsabilisateur, développeur et crédible —
          au service de tous ses citoyens.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
            <Link href="/notre-programme">
              Découvrir notre programme
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"
          >
            <Link href="/le-parti">Qui sommes-nous</Link>
          </Button>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/40">
        <ChevronDown className="h-6 w-6" />
      </div>

    </section>
  )
}
