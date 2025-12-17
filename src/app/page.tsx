import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { WhatMakesItEasy } from '@/components/what-makes-it-easy'
import { TestimonialsSection } from '@/components/testimonials-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />
      <HeroSection />
      <WhatMakesItEasy />
      <TestimonialsSection />
      <Footer />
    </div>
  )
}
