'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, TrendingUp, Briefcase, Globe, PieChart } from 'lucide-react'
import Link from 'next/link'

export default function CorporateRealEstatePage() {
    const features = [
        {
            icon: Briefcase,
            title: 'Portfolio Management',
            description: 'Centralized management of multi-location property portfolios with real-time insights and analytics.',
        },
        {
            icon: TrendingUp,
            title: 'Acquisition Support',
            description: 'Due diligence valuations and market analysis to support strategic property acquisitions.',
        },
        {
            icon: PieChart,
            title: 'Asset Valuation',
            description: 'Regular asset valuations for financial reporting, accounting, and strategic decision-making.',
        },
        {
            icon: Globe,
            title: 'Market Analysis',
            description: 'Comprehensive market intelligence and trend analysis for investment decisions.',
        },
    ]

    const benefits = [
        'Unified platform for all property assets across locations',
        'Automated portfolio performance tracking and reporting',
        'Market-comparable analysis for acquisition decisions',
        'Standardized valuation methodology across properties',
        'Real-time dashboard for asset monitoring',
        'Integration with corporate accounting systems',
    ]

    const useCases = [
        {
            title: 'Office Space Management',
            description: 'Centralized management and valuation of corporate office properties across multiple cities.',
        },
        {
            title: 'Real Estate Portfolio',
            description: 'Comprehensive assessment of investment properties and rental portfolios.',
        },
        {
            title: 'Expansion Planning',
            description: 'Market analysis and site selection support for new facility locations.',
        },
        {
            title: 'Asset Accounting',
            description: 'Regular revaluation for financial statement preparation and compliance.',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=600&fit=crop"
                        alt="Corporate Real Estate - Modern office buildings and portfolios"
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
                                Corporate Real Estate
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed">
                                Comprehensive property portfolio management solution for enterprises. Manage multiple locations, track asset performance, and make data-driven real estate decisions.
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
                            Everything needed for enterprise property portfolio management.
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
                                    Enterprise Asset Management
                                </h2>
                                <p className="text-lg text-slate-600">
                                    Purpose-built for large organizations managing complex real estate portfolios.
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
                                    <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
                                    <p className="text-slate-600">Properties managed</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">40%</div>
                                    <p className="text-slate-600">Time savings</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">24/7</div>
                                    <p className="text-slate-600">Dashboard access</p>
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
                            Proven applications across corporate real estate operations.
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
                            Manage Your Portfolio Efficiently
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Simplify corporate real estate management with centralized valuations and analytics.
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
