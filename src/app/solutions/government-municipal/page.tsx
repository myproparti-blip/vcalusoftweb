'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, Building2, Zap, Users, FileCheck } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function GovernmentMunicipalPage() {
    const router = useRouter()
    const features = [
        {
            icon: Building2,
            title: 'Municipal Asset Valuation',
            description: 'Comprehensive valuation of municipal properties, public assets, and infrastructure for accounting and planning purposes.',
        },
        {
            icon: FileCheck,
            title: 'Property Tax Assessment',
            description: 'Standardized valuation methodology for fair and accurate municipal property tax assessments across jurisdictions.',
        },
        {
            icon: Zap,
            title: 'Infrastructure Planning',
            description: 'Property valuations to support municipal infrastructure development, expansion planning, and capital allocation.',
        },
        {
            icon: Users,
            title: 'Public Asset Management',
            description: 'Complete portfolio management of government-owned properties with transparent valuation for governance and reporting.',
        },
    ]

    const benefits = [
        'Ensure fair and transparent property tax assessments for residents',
        'Support evidence-based municipal budgeting and capital planning',
        'Maintain audit-ready valuation records for government compliance',
        'Enable efficient public asset management and optimization',
        'Provide transparent valuations for stakeholder reporting',
        'Accelerate land acquisition and development projects',
    ]

    const useCases = [
        {
            title: 'Municipal Tax Assessment',
            description: 'Fair market value assessment for property tax collection, grievance resolution, and tax appeals.',
        },
        {
            title: 'Public Land Management',
            description: 'Valuation of government-owned land for development projects, leasing, and asset optimization.',
        },
        {
            title: 'Infrastructure Development',
            description: 'Property valuations supporting infrastructure projects, road expansion, and public facility development.',
        },
        {
            title: 'Urban Planning & Zoning',
            description: 'Land valuations for urban planning initiatives, zoning decisions, and development approval processes.',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-white">
                <div className="relative h-96 sm:h-[500px] lg:h-[600px] overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&h=600&fit=crop"
                        alt="Government & Municipal Services - Technology and governance"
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
                                Government & Municipal Services
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed">
                                Specialized valuation and asset management solutions for government bodies and municipal corporations. Support transparent governance, fair taxation, and efficient public asset management.
                            </p>

                            <Button className="px-8 py-3 text-base font-semibold rounded-xl">
                                Learn More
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
                            Comprehensive solutions for government property valuation and asset management.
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
                                    Why Government Agencies Choose Valu Soft
                                </h2>
                                <p className="text-lg text-slate-600">
                                    Trusted valuation partner for municipal corporations and government bodies seeking transparent, standardized, and audit-ready solutions.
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
                                    <div className="text-5xl font-bold text-blue-600 mb-2">10,000+</div>
                                    <p className="text-slate-600">Properties valued annually</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
                                    <p className="text-slate-600">Audit compliant</p>
                                </div>
                                <div className="border-t border-slate-100" />
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-blue-600 mb-2">50+</div>
                                    <p className="text-slate-600">Municipal bodies served</p>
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
                            How government agencies leverage our solutions for better governance.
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
                            Transform Your Municipal Asset Management
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Join government bodies across the country using Valu Soft for transparent, fair, and audit-ready property valuations.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <button 
                                onClick={() => router.push('/contact?subject=demo')}
                                className="px-8 py-3 font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200"
                            >
                                Schedule Demo
                            </button>
                            <Button variant="outline" className="px-8 py-3 font-semibold">
                                Download White Paper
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
