'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, Scale, FileText, Users, Clock } from 'lucide-react'
import Link from 'next/link'

export default function LegalDisputePage() {
    const features = [
        {
            icon: Scale,
            title: 'Legal Valuation Services',
            description: 'Court-admissible property valuations for litigation, arbitration, and legal disputes with expert testimony support.',
        },
        {
            icon: FileText,
            title: 'Expert Reports',
            description: 'Comprehensive expert valuation reports prepared by certified professionals suitable for court proceedings.',
        },
        {
            icon: Users,
            title: 'Expert Witness Support',
            description: 'Expert witness services for depositions, hearings, and court appearances to defend valuations.',
        },
        {
            icon: Clock,
            title: 'Expedited Resolution',
            description: 'Fast-track valuation services to support quick dispute resolution and settlement negotiations.',
        },
    ]

    const benefits = [
        'Court-admissible valuations accepted by judiciary across jurisdictions',
        'Expert witnesses prepared for cross-examination and testimony',
        'Detailed documentation of valuation methodology and assumptions',
        'Impartial and unbiased professional opinion for fair outcomes',
        'Faster dispute resolution through credible valuations',
        'Support for settlement negotiations and arbitration',
    ]

    const useCases = [
        {
            title: 'Property Boundary Disputes',
            description: 'Valuations to support property boundary disputes and encroachment cases.',
        },
        {
            title: 'Mortgage/Collateral Disputes',
            description: 'Valuations for disputes regarding mortgage amounts, collateral valuation, and loan-to-value ratios.',
        },
        {
            title: 'Inheritance & Family Disputes',
            description: 'Property valuations for estate settlements, inheritance divisions, and family property disputes.',
        },
        {
            title: 'Acquisition & Compensation Cases',
            description: 'Valuations for land acquisition cases, compensation assessments, and condemnation proceedings.',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=600&fit=crop"
                        alt="Legal & Dispute Resolution - Professional and authority imagery"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative -mt-32 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <Link href="/solutions" className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-semibold bg-white px-4 py-2 rounded-lg">
                            ← Back to Solutions
                        </Link>

                        <div className="bg-white rounded-2xl shadow-card-lg p-8 sm:p-12 space-y-6">
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight tracking-tighter">
                                Legal & Dispute Resolution
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed">
                                Expert property valuation services for legal matters, litigation support, and dispute resolution. Court-admissible valuations backed by certified professionals and expert testimony.
                            </p>

                            <Button className="px-8 py-3 text-base font-semibold rounded-xl">
                                Consult Our Experts
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Features */}
            <section className="bg-gradient-to-b from-white to-surface-elevated/20 py-20 sm:py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 tracking-tighter">
                            Core Features
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Comprehensive legal valuation services with expert support for dispute resolution.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <Card key={index} className="p-8 bg-white border border-slate-100/40 shadow-card-sm hover:shadow-card-md transition-all duration-150">
                                    <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-blue-50 mb-6">
                                        <Icon className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-950 mb-2">{feature.title}</h3>
                                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Key Benefits */}
            <section className="bg-surface-elevated/20 py-20 sm:py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-4xl sm:text-5xl font-bold text-slate-950 tracking-tighter mb-4">
                                    Why Attorneys Choose Valu Soft
                                </h2>
                                <p className="text-lg text-slate-600">
                                    Trusted valuation partner for legal professionals needing credible, defensible expert opinions for litigation and dispute resolution.
                                </p>
                            </div>

                            <ul className="space-y-4">
                                {benefits.map((benefit, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                                        <span className="text-base text-slate-700">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white rounded-2xl p-8 border border-slate-100/40 shadow-card-md">
                            <div className="space-y-6">
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">1000+</div>
                                    <p className="text-slate-600">Court cases supported</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
                                    <p className="text-slate-600">Court admissible</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">7 days</div>
                                    <p className="text-slate-600">Typical report delivery</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use Cases */}
            <section className="bg-white py-20 sm:py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 tracking-tighter">
                            Common Use Cases
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Legal matters where expert valuations make a difference.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {useCases.map((useCase, index) => (
                            <Card key={index} className="p-8 bg-white border border-slate-100/40 shadow-card-sm hover:shadow-card-md transition-all duration-150">
                                <h3 className="text-lg font-bold text-slate-950 mb-2">{useCase.title}</h3>
                                <p className="text-slate-600">{useCase.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-b from-surface-elevated/20 to-white py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <Card className="p-12 bg-white border border-slate-100/40 shadow-card-lg text-center space-y-6">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
                            Need Expert Valuation for Your Legal Case?
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Get court-admissible valuations with expert witness support from certified professionals with years of litigation experience.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Button className="px-8 py-3 font-semibold">
                                Request Consultation
                            </Button>
                            <Button variant="outline" className="px-8 py-3 font-semibold">
                                Learn About Our Process
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </div>
                    </Card>
                </div>
            </section>

            <Footer />
        </div>
    )
}
