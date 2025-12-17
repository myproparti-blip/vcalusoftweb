import { Navbar } from '@/components/navbar'
import { FAQSection } from '@/components/faq-section'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'FAQ - Valu Soft',
  description: 'Frequently asked questions about Valu Soft property valuation software.',
}

export default function FAQPage() {
  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />
      <FAQSection />
      <Footer />
    </div>
  )
}
