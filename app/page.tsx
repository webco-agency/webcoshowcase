import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/home/hero'
import { Features } from '@/components/home/features'
import { Showcase } from '@/components/home/showcase'
import { Ambience } from '@/components/home/ambience'
import { Testimonials } from '@/components/home/testimonials'
import { CTA } from '@/components/home/cta'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <Showcase />
      <Ambience />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
