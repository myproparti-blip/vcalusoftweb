import { Navbar } from '@/components/navbar'
import { FeaturesSection } from '@/components/features-section'
import { BenefitsSection } from '@/components/benefits-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { CTASection } from '@/components/cta-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Features - Valu Soft',
  description: 'Explore Valu Soft\'s powerful features for property valuation professionals.',
}

export default function FeaturesPage() {
  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />
      <FeaturesSection />
      <BenefitsSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </div>
  )
}
