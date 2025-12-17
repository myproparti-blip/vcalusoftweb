'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, Clock, Shield, BarChart3, FileText } from 'lucide-react'
import Link from 'next/link'

export default function BankNBFCPage() {
    const features = [
        {
            icon: Shield,
            title: 'NPA Valuations',
            description: 'Comprehensive non-performing asset valuations with regulatory compliance for SARFAESI Act requirements.',
        },
        {
            icon: FileText,
            title: 'Loan Collateral Assessment',
            description: 'Detailed property assessments for loan security valuation and periodic re-assessment cycles.',
        },
        {
            icon: BarChart3,
            title: 'Regulatory Compliance',
            description: 'Full compliance with RBI guidelines, prudential norms, and statutory requirements for financial institutions.',
        },
        {
            icon: Clock,
            title: 'Quick TAT',
            description: 'Fast turnaround time without compromising accuracy - critical for time-sensitive lending decisions.',
        },
    ]

    const benefits = [
        'Standardized report formats accepted by all major banks',
        'Automated compliance checklists for regulatory requirements',
        'Digital audit trail for all valuations and modifications',
        'Batch processing for bulk loan portfolios',
        'Real-time dashboard for valuation status tracking',
        'Integration with bank core systems',
    ]

    const useCases = [
        {
            title: 'Home Loan Valuations',
            description: 'Standard valuations for home loan processing with quick turnaround and regulatory compliance.',
        },
        {
            title: 'Commercial Property Loans',
            description: 'Complex multi-property valuations for commercial lending with detailed market analysis.',
        },
        {
            title: 'NPA Recovery',
            description: 'Specialized valuations for non-performing assets and recovery proceedings.',
        },
        {
            title: 'Periodic Re-Assessment',
            description: 'Scheduled valuation updates for loan portfolio management and risk assessment.',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=600&fit=crop"
                        alt="Bank & NBFC Valuations - Financial data and reporting"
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
                                Bank & NBFC Valuations
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed">
                                Specialized property valuation solutions designed for banking sector compliance, lending decisions, and regulatory requirements. Trusted by major financial institutions for standardized, defensible valuations.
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
                            Everything you need for comprehensive bank and NBFC valuations.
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
                                    Why Banks Choose Valu Soft
                                </h2>
                                <p className="text-lg text-slate-600">
                                    Industry-leading solution for financial institutions managing high-volume valuation requirements.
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
                                    <div className="text-5xl font-bold text-blue-600 mb-2">95%</div>
                                    <p className="text-slate-600">Faster report generation</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
                                    <p className="text-slate-600">Regulatory compliant</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">24hrs</div>
                                    <p className="text-slate-600">Average TAT</p>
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
                            Proven applications across banking sector workflows.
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
                            Ready to Streamline Your Valuations?
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Join leading banks and financial institutions using Valu Soft for efficient, compliant property valuations.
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
