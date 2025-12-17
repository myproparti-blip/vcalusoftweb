'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { ChevronDown, HelpCircle } from 'lucide-react'

export function FAQSection() {
  const router = useRouter()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'What does Valu Soft offer?',
      answer: 'Valu Soft is a comprehensive property valuation software designed for valuation professionals. It includes mobile and web applications for on-site data collection, automated report generation with customizable formats, team management tools, and cloud-based data storage with security and compliance features.',
    },
    {
      question: 'How does the mobile app work?',
      answer: 'Our mobile app allows field engineers to collect property details directly from the site. The intuitive interface includes data entry shortcuts and dropdowns to minimize errors. All data syncs securely to our cloud platform for processing and report generation.',
    },
    {
      question: 'Can I customize report formats?',
      answer: 'Yes! You can standardize your internal data collection format and Valu Soft automatically converts and customizes reports to match your client specifications. This reduces manual work and ensures consistency.',
    },
    {
      question: 'How is our data secured?',
      answer: 'All data is stored on secure, cloud-based infrastructure with encryption. We comply with NDA requirements and industry standards. Your data remains under your control with options for private servers if needed.',
    },
    {
      question: 'Can multiple team members use Valu Soft?',
      answer: 'Absolutely! Valu Soft supports unlimited team members with role-based access control. Manage field engineers, operators, and reviewers in one centralized platform. Track performance and improve team efficiency.',
    },
    {
      question: 'What support do you provide?',
      answer: 'We offer comprehensive support including email support (Starter), priority support (Professional), and dedicated support teams (Enterprise). We also provide training and onboarding to ensure smooth adoption.',
    },
  ]

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Professional */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center space-x-3">
            <div className="h-0.5 w-10 bg-slate-300" />
            <span className="heading-xs text-blue-600">Help & Support</span>
            <div className="h-0.5 w-10 bg-slate-300" />
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Find answers to common questions about Valu Soft and how it works.
          </p>
        </div>

        {/* FAQ Items - Enterprise Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className={`border transition-all duration-200 ease-smooth ${
                openIndex === index
                  ? 'border-blue-600 shadow-card-md'
                  : 'border-slate-200 hover:border-slate-300 hover:shadow-sm'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-start justify-between p-6 text-left gap-4 group"
              >
                <div className="flex-1 space-y-1">
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-blue-600 transition-colors duration-150">
                    {faq.question}
                  </h3>
                </div>
                <ChevronDown
                  className={`h-6 w-6 text-blue-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 border-t border-slate-200 animate-in fade-in duration-200">
                  <p className="text-base text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Support CTA Card - Enterprise Styling */}
        <Card className="mt-16 p-10 bg-gradient-to-br from-blue-50/50 to-white border border-blue-200 shadow-card-md hover:shadow-card-lg transition-all duration-200">
          <div className="flex items-start gap-6">
            <div className="flex-shrink-0 mt-1">
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-lg bg-blue-600">
                <HelpCircle className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <h3 className="text-2xl font-bold text-slate-950">
                Still have questions?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Our team is here to help. Get in touch with our sales and support team for personalized assistance.
              </p>
              <button 
                onClick={() => router.push('/contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md hover:shadow-lg px-6 py-2 rounded-lg transition-all duration-200"
              >
                Contact Support
              </button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
