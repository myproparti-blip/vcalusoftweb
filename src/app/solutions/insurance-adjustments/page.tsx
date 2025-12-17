'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, AlertCircle, Camera, Calculator, FileCheck } from 'lucide-react'
import Link from 'next/link'

export default function InsuranceAdjustmentsPage() {
    const features = [
        {
            icon: AlertCircle,
            title: 'Claim Assessment',
            description: 'Rapid and accurate damage assessment for insurance claims with detailed scope documentation.',
        },
        {
            icon: FileCheck,
            title: 'Quick Reports',
            description: 'Fast-turnaround claim reports with standardized formats accepted by insurers and loss adjusters.',
        },
        {
            icon: Camera,
            title: 'Photo Documentation',
            description: 'Integrated photo and video documentation tools for claim evidence and property condition records.',
        },
        {
            icon: Calculator,
            title: 'Area Calculation',
            description: 'Automated area measurement and loss estimation tools for accurate claim valuations.',
        },
    ]

    const benefits = [
        'Mobile app for on-site claim assessment and documentation',
        'Automated damage valuation and repair cost estimation',
        'Standardized report formats for all major insurance companies',
        'Real-time claim status tracking and management',
        'Integration with insurance claim management systems',
        'Audit trail for all assessment activities',
    ]

    const useCases = [
        {
            title: 'Property Damage Claims',
            description: 'Fast assessment and valuation of property damage from fire, water, theft, and other perils.',
        },
        {
            title: 'Loss Adjusting',
            description: 'Comprehensive loss adjustment services with detailed documentation and claims support.',
        },
        {
            title: 'Subrogation',
            description: 'Detailed loss valuations for subrogation and third-party recovery proceedings.',
        },
        {
            title: 'Pre-Claim Surveys',
            description: 'Pre-insurance surveys and condition assessments to support claims processing.',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=600&fit=crop"
                        alt="Insurance Adjustments - Quick claims assessment and documentation"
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
                                Insurance Adjustments
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed">
                                Specialized claim assessment and loss valuation solution for insurance professionals. Fast, accurate, and compliant damage assessments with comprehensive documentation.
                            </p>

                            <Button 
                                onClick={() => window.open('https://valusoftpro.vercel.app/dashboard', '_blank')}
                                className="px-8 py-3 text-base font-semibold rounded-xl"
                            >
                                Get Started Today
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
                            Everything you need for efficient insurance claim assessment.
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
                                    Fast & Accurate Claims
                                </h2>
                                <p className="text-lg text-slate-600">
                                    Streamline your loss adjusting process with mobile-first assessment tools.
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
                                    <div className="text-5xl font-bold text-blue-600 mb-2">70%</div>
                                    <p className="text-slate-600">Faster assessments</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
                                    <p className="text-slate-600">Documented claims</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">48hrs</div>
                                    <p className="text-slate-600">Report turnaround</p>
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
                            Proven applications across insurance claim workflows.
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
                            Streamline Your Claims Process
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Deliver faster claim assessments with comprehensive documentation and accurate valuations.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Button className="px-8 py-3 font-semibold">
                                Schedule a Demo
                            </Button>
                            <Button variant="outline" className="px-8 py-3 font-semibold">
                                Download Brochure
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
