import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle2, Zap, Shield, TrendingUp } from 'lucide-react'

export function BenefitsSection() {
  const benefits = [
    {
      icon: Zap,
      title: 'Save Time',
      description: 'Reduce time from project initiation to report completion. Simplified workflows and standardized operations keep your team focused on quality.',
      points: ['Data entry shortcuts', 'Auto-deduplication', 'Standardized formats', 'One-click reporting'],
    },
    {
      icon: Shield,
      title: 'Reduce Risk',
      description: 'Higher process controls mean better scalability and risk management. Maintain data integrity and compliance throughout your workflow.',
      points: ['Version control', 'Audit trails', 'Role-based access', 'Data encryption'],
    },
    {
      icon: TrendingUp,
      title: 'Grow Business',
      description: 'Scale your valuation business without proportional overhead. Intelligent tools help you do more with the same resources.',
      points: ['Performance analytics', 'Team insights', 'Client dashboards', 'Statistical analysis'],
    },
  ]

  return (
    <section className="bg-gradient-to-b from-white via-slate-50/50 to-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Professional */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center space-x-3">
            <div className="h-0.5 w-10 bg-slate-300" />
            <span className="heading-xs text-blue-600">Why Valu Soft</span>
            <div className="h-0.5 w-10 bg-slate-300" />
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight">
            Transform Your Valuation Business
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From time management to client satisfaction, Valu Soft handles every aspect of your valuation workflow.
          </p>
        </div>

        {/* Benefits Grid - Enterprise Depth */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card
                key={index}
                className="flex flex-col overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-card-lg transition-all duration-200 group hover:-translate-y-1"
              >
                <CardHeader className="bg-gradient-to-b from-slate-50/50 to-white group-hover:from-blue-50 group-hover:to-white transition-all duration-200">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 mb-4">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-slate-950 text-2xl">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col space-y-6 pt-6">
                  <p className="text-base text-slate-600 leading-relaxed">
                    {benefit.description}
                  </p>

                  <ul className="space-y-3">
                    {benefit.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700 font-medium">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
