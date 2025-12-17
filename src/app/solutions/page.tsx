import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, Target, Users, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
    title: 'Solutions - Valu Soft',
    description: 'Industry-specific valuation solutions for property professionals.',
}

export default function SolutionsPage() {
    const solutions = [
        {
            icon: Target,
            title: 'Bank & NBFC Valuations',
            description: 'Standardized reports for lending decisions with compliance to all regulatory requirements.',
            benefits: ['NPA Valuations', 'Loan Collateral Assessment', 'Regulatory Compliance', 'Quick TAT'],
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
            href: '/solutions/bank-nbfc',
        },
        {
            icon: Users,
            title: 'Corporate Real Estate',
            description: 'Manage multiple property portfolios with centralized data and automated reporting.',
            benefits: ['Portfolio Management', 'Acquisition Support', 'Asset Valuation', 'Market Analysis'],
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
            href: '/solutions/corporate-real-estate',
        },
        {
            icon: Zap,
            title: 'Insurance Adjustments',
            description: 'Accurate damage assessments and claim valuations with detailed documentation.',
            benefits: ['Claim Assessment', 'Quick Reports', 'Photo Documentation', 'Area Calculation'],
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
            href: '/solutions/insurance-adjustments',
        },
        {
            icon: Target,
            title: 'Legal & Dispute Resolution',
            description: 'Defensible valuations for litigation support and legal proceedings.',
            benefits: ['Expert Reports', 'Audit Trail', 'Version Control', 'Full Compliance'],
            image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop',
            href: '/solutions/legal-dispute',
        },
        {
            icon: Users,
            title: 'Real Estate Advisory',
            description: 'Market insights and valuation reports for investment decisions.',
            benefits: ['Market Analysis', 'Comparative Valuation', 'Trend Analysis', 'Client Dashboards'],
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
            href: '/solutions/real-estate-advisory',
        },
        {
            icon: Zap,
            title: 'Government & Municipal',
            description: 'Standardized valuations for land acquisition and property taxation.',
            benefits: ['Bulk Processing', 'Standardized Formats', 'Audit Ready', 'High Volume'],
            image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop',
            href: '/solutions/government-municipal',
        },
    ]

    return (
        <div className="w-full min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-gradient-to-b from-white via-surface-elevated/20 to-white py-16 sm:py-24 lg:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
                        <div className="inline-flex items-center space-x-2">
                            <div className="h-px w-8 bg-blue-600 rounded-full" />
                            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Solutions</span>
                            <div className="h-px w-8 bg-blue-600 rounded-full" />
                        </div>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight tracking-tighter">
                            Industry-Specific Solutions
                        </h1>
                        <p className="text-xl text-slate-600">
                            Valu Soft adapts to your business needs with specialized workflows for different valuation sectors.
                        </p>
                    </div>

                    {/* Solutions Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {solutions.map((solution, index) => {
                            const Icon = solution.icon
                            return (
                                <Card
                                    key={index}
                                    className="overflow-hidden border border-slate-100/40 shadow-card-sm hover:shadow-card-md hover:border-slate-200 transition-all duration-150 ease-smooth flex flex-col group"
                                >
                                    <div className="relative h-48 overflow-hidden bg-slate-200">
                                        <img
                                            src={solution.image}
                                            alt={solution.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                                    </div>

                                    <div className="p-8 flex flex-col flex-1">
                                        <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-blue-50 mb-4 -mt-10 relative z-10">
                                            <Icon className="h-7 w-7 text-blue-600" />
                                        </div>

                                        <h3 className="text-xl font-bold text-slate-950 mb-2">
                                            {solution.title}
                                        </h3>

                                        <p className="text-slate-600 text-sm mb-6 flex-1 leading-relaxed">
                                            {solution.description}
                                        </p>

                                        <ul className="space-y-3 mb-6">
                                            {solution.benefits.map((benefit, idx) => (
                                                <li key={idx} className="flex items-start gap-2">
                                                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-1" />
                                                    <span className="text-sm text-slate-700">{benefit}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <Link href={solution.href}>
                                            <Button
                                                variant="outline"
                                                className="w-full"
                                            >
                                                Learn More
                                                <ArrowRight className="h-4 w-4 ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Implementation Support */}
            <section className="bg-white py-16 sm:py-20 lg:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 space-y-4">
                        <div className="inline-flex items-center space-x-2">
                            <div className="h-1 w-8 bg-blue-600 rounded-full" />
                            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Implementation</span>
                            <div className="h-1 w-8 bg-blue-600 rounded-full" />
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-bold text-slate-950">
                            Seamless Deployment
                        </h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Our implementation team ensures smooth transition with minimal disruption to your operations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                number: '1',
                                title: 'Assessment',
                                description: 'We understand your current process and requirements.',
                            },
                            {
                                number: '2',
                                title: 'Customization',
                                description: 'Configure Valu Soft to match your specific workflows.',
                            },
                            {
                                number: '3',
                                title: 'Training & Support',
                                description: 'Comprehensive training for your entire team.',
                            },
                        ].map((step, index) => (
                            <Card key={index} className="p-8 border border-slate-200 text-center shadow-card-md hover:shadow-card-lg hover:-translate-y-1 transition-all duration-200 ease-smooth">
                                <div className="text-4xl font-bold text-blue-600 mb-4">{step.number}</div>
                                <h3 className="text-xl font-bold text-slate-950 mb-2">{step.title}</h3>
                                <p className="text-slate-600">{step.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
