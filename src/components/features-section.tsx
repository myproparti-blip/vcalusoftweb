import { Card } from '@/components/ui/card'
import { Zap, BarChart3, Users, Lock, Smartphone, Cpu } from 'lucide-react'

export function FeaturesSection() {
  const features = [
    {
      icon: Smartphone,
      title: 'Mobile & Web Apps',
      description: 'Seamlessly collect property data on-site with our intuitive mobile app and manage reports in the office.',
    },
    {
      icon: Zap,
      title: 'Smart Automation',
      description: 'Reduce errors and rework with built-in data shortcuts, dropdowns, and intelligent deduplication.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Get actionable insights and statistical analysis to strengthen your valuations and opinions.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Manage field engineers, operators, and reviewers in one centralized platform with role-based access.',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Cloud-based infrastructure with encryption, NDA compliance, and secure data storage.',
    },
    {
      icon: Cpu,
      title: 'Custom Integration',
      description: 'Flexible report formats that auto-convert to your client specifications automatically.',
    },
  ]

  return (
    <section className="bg-gradient-to-b from-white via-surface-elevated to-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Elite & Structured */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center space-x-3">
            <div className="h-px w-10 bg-slate-300/50" />
            <span className="heading-xs text-blue-600">Core Features</span>
            <div className="h-px w-10 bg-slate-300/50" />
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight tracking-tighter">
            Powerful Features for Modern Valuers
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Enterprise-grade tools designed for valuation professionals who demand precision and speed.
          </p>
        </div>

        {/* Features Grid - Enterprise Depth System */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group p-8 bg-white hover:border-slate-200 hover:shadow-card-md transition-all duration-150 ease-smooth cursor-default"
              >
                {/* Icon Container - Elevated Surface */}
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100/50 group-hover:from-blue-100 group-hover:to-blue-150 transition-all duration-150">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                {/* Content - Clear Hierarchy */}
                <div className="space-y-4">
                  <h3 className="heading-lg text-slate-950 text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed text-secondary">
                    {feature.description}
                  </p>
                </div>

                {/* Subtle Accent Line on Hover */}
                <div className="mt-6 pt-6 border-t border-slate-100/50 group-hover:border-blue-100 transition-colors duration-150" />
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
