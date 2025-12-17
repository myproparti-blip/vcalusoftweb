'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, TrendingUp, MapPin, Home, Briefcase } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function RealEstateAdvisoryPage() {
    const router = useRouter()
    const features = [
        {
            icon: TrendingUp,
            title: 'Market Analysis',
            description: 'Comprehensive market trends, pricing analysis, and investment opportunity identification across locations.',
        },
        {
            icon: Home,
            title: 'Portfolio Management',
            description: 'Strategic guidance for building and managing real estate investment portfolios aligned with investment goals.',
        },
        {
            icon: MapPin,
            title: 'Location Intelligence',
            description: 'Detailed area analysis including demographics, infrastructure, and growth potential for informed decisions.',
        },
        {
            icon: Briefcase,
            title: 'Investment Strategy',
            description: 'Personalized advisory on property selection, timing, and risk mitigation for optimal returns.',
        },
    ]

    const benefits = [
        'Identify high-growth investment opportunities before market peaks',
        'Expert guidance on property selection and location analysis',
        'Risk assessment and mitigation strategies',
        'ROI projections and financial modeling',
        'Ongoing portfolio monitoring and optimization',
        'Access to market intelligence and investment reports',
    ]

    const useCases = [
        {
            title: 'Investment Property Selection',
            description: 'Identify and evaluate investment properties with highest potential returns and growth prospects.',
        },
        {
            title: 'Portfolio Expansion',
            description: 'Strategic planning for diversifying real estate holdings across geographies and property types.',
        },
        {
            title: 'Asset Monetization',
            description: 'Optimize timing and strategy for selling properties at maximum market value.',
        },
        {
            title: 'Wealth Planning',
            description: 'Integrate real estate into comprehensive wealth management and succession planning.',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=600&fit=crop"
                        alt="Real Estate Advisory - Team collaboration and market insights"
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
                                Real Estate Advisory
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed">
                                Strategic real estate investment advisory services designed for individual and institutional investors. Get expert guidance on market opportunities, portfolio management, and wealth creation through real estate.
                            </p>

                            <Button className="px-8 py-3 text-base font-semibold rounded-xl">
                                Get Expert Advice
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
                            Comprehensive advisory services for real estate investment success.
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
                                    Why Choose Valu Soft for Real Estate Advisory
                                </h2>
                                <p className="text-lg text-slate-600">
                                    Expert guidance backed by data-driven market analysis and industry expertise for confident investment decisions.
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
                                    <div className="text-5xl font-bold text-blue-600 mb-2">25%</div>
                                    <p className="text-slate-600">Better returns vs average investors</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
                                    <p className="text-slate-600">Properties analyzed</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">15 yrs</div>
                                    <p className="text-slate-600">Average advisor experience</p>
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
                            How investors leverage our advisory for real estate success.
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
                            Ready to Maximize Your Real Estate Investments?
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Connect with our expert advisors to develop a personalized real estate strategy aligned with your investment goals.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Button 
                                onClick={() => router.push('/contact')}
                                className="px-8 py-3 font-semibold"
                            >
                                Schedule a Consultation
                            </Button>
                        </div>
                    </Card>
                </div>
            </section>

            <Footer />
        </div>
    )
}
