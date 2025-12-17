'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export function PricingSection() {
  const plans = [
    {
      name: 'Starter',
      price: 'Custom',
      period: 'per organization',
      description: 'Perfect for small teams and startups getting started with property valuations.',
      cta: 'Get Started',
      features: [
        'Up to 10 valuations/month',
        'Mobile & Web app access',
        'Basic reporting',
        'Email support',
        '1 team member',
        'Cloud storage (5GB)',
      ],
      popular: false,
    },
    {
      name: 'Professional',
      price: 'Custom',
      period: 'per organization',
      description: 'Ideal for growing valuation firms managing multiple projects and teams.',
      cta: 'Contact Sales',
      features: [
        'Unlimited valuations',
        'Mobile & Web app access',
        'Advanced reporting',
        'Priority support',
        'Up to 50 team members',
        'Cloud storage (100GB)',
        'Custom formats',
        'API access',
        'Analytics dashboard',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'per organization',
      description: 'Complete solution for large organizations with advanced requirements.',
      cta: 'Talk to Sales',
      features: [
        'Everything in Professional',
        'Dedicated support',
        'Custom integrations',
        'Unlimited team members',
        'Unlimited cloud storage',
        'Advanced security',
        'SLA guarantees',
        'Training & onboarding',
      ],
      popular: false,
    },
  ]

  return (
    <section className="bg-gradient-to-b from-white via-surface-elevated/30 to-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Elite */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center space-x-3">
            <div className="h-px w-10 bg-slate-300/50" />
            <span className="heading-xs text-blue-600">Pricing</span>
            <div className="h-px w-10 bg-slate-300/50" />
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight tracking-tighter">
            Transparent Pricing for All Sizes
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the plan that works best for your organization. All plans include our full feature set.
          </p>
        </div>

        {/* Pricing Cards - Enterprise Elevation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative flex flex-col overflow-hidden transition-all duration-150 ease-smooth ${
                plan.popular
                  ? 'md:ring-2 md:ring-blue-600 md:shadow-card-lg md:scale-105 border-blue-600 bg-gradient-to-br from-blue-50/30 to-white hover:shadow-card-focus'
                  : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-card-md'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1.5 text-xs font-bold rounded-bl-lg flex items-center gap-1.5">
                  ★ Recommended
                </div>
              )}

              {/* Card Header */}
              <CardHeader className={`space-y-4 ${plan.popular ? 'bg-gradient-to-b from-blue-50 to-white' : ''}`}>
                <CardTitle className={`text-2xl ${plan.popular ? 'text-blue-600' : 'text-slate-950'}`}>
                  {plan.name}
                </CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-bold ${plan.popular ? 'text-blue-600' : 'text-slate-950'}`}>
                      {plan.price}
                    </span>
                    <span className="text-sm text-slate-500 font-medium">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {plan.description}
                  </p>
                </div>
              </CardHeader>

              {/* Card Content */}
              <CardContent className="flex-1 flex flex-col space-y-8 pt-8">
                {/* CTA Button */}
                  <button
                    onClick={() => {
                      if (plan.cta === 'Get Started') {
                        window.open('https://valusoftpro.vercel.app/dashboard', '_blank')
                      } else {
                        // For Contact Sales and Talk to Sales, could navigate to contact form
                        window.location.href = '/contact'
                      }
                    }}
                    className={`w-full font-semibold text-base h-11 rounded-lg transition-all duration-150 ${
                      plan.popular 
                        ? 'bg-blue-600 text-white shadow-inner-sm hover:bg-blue-700 active:bg-blue-800' 
                        : 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-950 hover:border-slate-300 active:bg-slate-100'
                    }`}
                  >
                    {plan.cta}
                  </button>

                {/* Features List */}
                <ul className="space-y-4 flex-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className={`h-5 w-5 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-blue-600' : 'text-green-600'}`} />
                      <span className={`text-sm font-medium ${plan.popular ? 'text-slate-700' : 'text-slate-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer Note */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <p className="text-slate-600 text-base leading-relaxed">
            All plans include 14-day free trial. No credit card required. Contact our sales team for volume discounts and custom configurations.
          </p>
        </div>
      </div>
    </section>
  )
}
