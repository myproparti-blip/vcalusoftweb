import { Card } from '@/components/ui/card'
import { Layers, Shield, FileText, Database, Users, TrendingUp } from 'lucide-react'

export function WhatMakesItEasy() {
    const features = [
        {
            icon: Layers,
            title: 'Time Management',
            description:
                'Simplified processes and standardized operations will result in saving time for the team.',
            color: 'blue',
        },
        {
            icon: Shield,
            title: 'Risk Management',
            description:
                'Opportunity and Risk come in pairs. Higher the process controls higher is the ability to scale up business.',
            benefits: [
                'Automated compliance tracking',
                'Real-time risk assessment',
                'Audit trails & documentation',
                'Scalable operations'
            ],
            color: 'emerald',
            highlighted: true,
        },
        {
            icon: FileText,
            title: 'Report Management',
            description:
                "It's pain to follow multiple bank formats. Standardise your own format for internal data collection and allow Valu Soft to automatically customise the report to your client format.",
            color: 'cyan',
        },
        {
            icon: Database,
            title: 'Data Management',
            description:
                'Healthy data will make you wealthy. Cloud based data management system ensure data is stored appropriately and securely.',
            color: 'blue',
        },
        {
            icon: Users,
            title: 'Team Management',
            description:
                'They are our backbone. Understanding their performance will help you reward the real performers and decide on non-performers.',
            color: 'slate',
        },
        {
            icon: TrendingUp,
            title: 'Client Management',
            description:
                'Client expectations are changing dynamically. The "ahead of time" 5 stage engagement models keeps your client updated on a real time basis.',
            color: 'blue',
        },
    ]

    return (
        <section className="bg-gradient-to-b from-white to-surface-elevated/20 py-20 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Section Header - Elite & Authoritative */}
                <div className="text-center mb-20 space-y-6">
                    <div className="inline-flex items-center space-x-3">
                        <div className="h-px w-10 bg-slate-300/50" />
                        <span className="heading-xs text-blue-600">Features</span>
                        <div className="h-px w-10 bg-slate-300/50" />
                    </div>
                    <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight tracking-tighter">
                        What Makes It Easy
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Valu Soft was conceptualized and designed to manage the below functions automatically & more efficiently than conventional systems.
                    </p>
                </div>

                {/* Features Grid - Enterprise Depth */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon

                        return (
                            <div
                                key={index}
                                className={feature.highlighted ? 'md:col-span-1 md:row-span-2' : ''}
                            >
                                <Card
                                    className={`h-full p-8 flex flex-col justify-start transition-all duration-150 ease-smooth group cursor-default ${
                                        feature.highlighted
                                            ? 'border-blue-600 bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:shadow-card-lg'
                                            : 'border-slate-100/40 bg-white hover:border-slate-200 hover:shadow-card-md'
                                    }`}
                                >
                                    <div className="space-y-6">
                                        {/* Icon - Elevated Surface */}
                                        <div
                                            className={`inline-flex items-center justify-center h-16 w-16 rounded-xl transition-all duration-150 ${
                                                feature.highlighted
                                                    ? 'bg-white/15'
                                                    : 'bg-gradient-to-br from-slate-100 to-slate-50 group-hover:from-blue-50 group-hover:to-blue-100/50'
                                            }`}
                                        >
                                            <Icon
                                                className={`h-8 w-8 ${feature.highlighted ? 'text-white' : 'text-blue-600'}`}
                                            />
                                        </div>

                                        {/* Title */}
                                        <h3 className={`text-xl font-bold ${feature.highlighted ? 'text-white' : 'text-slate-950'}`}>
                                            {feature.title}
                                        </h3>

                                        {/* Description */}
                                        <p className={`text-base leading-relaxed ${feature.highlighted ? 'text-blue-50' : 'text-slate-600'}`}>
                                            {feature.description}
                                        </p>

                                        {/* Benefits List for Highlighted Card */}
                                        {feature.highlighted && feature.benefits && (
                                            <ul className="space-y-2.5 mt-6">
                                                {feature.benefits.map((benefit, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <div className="h-1.5 w-1.5 bg-white rounded-full mt-1.5 flex-shrink-0" />
                                                        <span className="text-sm text-blue-50">{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                        </div>

                                        {/* Recommended Badge */}
                                        {feature.highlighted && (
                                        <div className="mt-auto pt-8 border-t border-white/20">
                                            <div className="flex items-center space-x-2">
                                                <div className="h-2 w-2 bg-white rounded-full" />
                                                <span className="text-xs font-bold text-white/90 uppercase">Recommended</span>
                                            </div>
                                        </div>
                                        )}
                                </Card>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
