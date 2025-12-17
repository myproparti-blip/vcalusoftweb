import { Navbar } from '@/components/navbar'
import { PricingSection } from '@/components/pricing-section'
import { FAQSection } from '@/components/faq-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Pricing - Valu Soft',
  description: 'Simple, transparent pricing for property valuation software. Start with a free trial.',
}

export default function PricingPage() {
  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}
