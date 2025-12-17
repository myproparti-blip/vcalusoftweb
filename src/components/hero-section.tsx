import { Button } from '@/components/ui/button'

export function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-surface-elevated/20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Main Hero - Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-20 sm:py-24 lg:py-32">
                    {/* Left Column - Structured Content */}
                    <div className="flex flex-col space-y-10 z-10">
                        {/* Introducing Label - Elite */}
                        <div className="space-y-3">
                            <h2 className="heading-3xl tracking-tighter">
                                INTRODUCING
                            </h2>
                            <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
                                First of its kind
                            </p>
                        </div>

                        {/* Core Messaging - Structured & Clear */}
                        <div className="space-y-6 border-l-2 border-blue-600 pl-8">
                            <div>
                                <p className="text-2xl font-bold text-slate-950 leading-tight">
                                    State-of-the-art,
                                </p>
                                <p className="text-2xl font-bold text-slate-950 leading-tight">
                                    Made in India
                                </p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-lg font-semibold text-slate-700">
                                    Retail valuation software
                                </p>
                                <p className="text-lg text-slate-600">
                                    to experience never before
                                </p>
                            </div>
                        </div>

                        {/* Large Bold Statement */}
                        <div className="space-y-4 pt-6">
                            <p className="text-5xl sm:text-6xl font-bold text-slate-950 leading-tight">
                                <span className="block">Ease of</span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">
                                    Valuation
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Right Column - Image with Professional Framing */}
                    <div className="relative h-96 lg:h-full lg:min-h-[600px]">
                        {/* Image Container with Enterprise Styling */}
                        <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-card-lg">
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-slate-400/5 pointer-events-none z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&h=900&fit=crop&crop=entropy&q=80"
                                alt="Team collaborating on real estate valuation"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Value Proposition Section - Below Hero */}
                <div className="border-t border-slate-200 py-20 sm:py-24 lg:py-32">
                    <div className="max-w-3xl mx-auto space-y-12">
                        {/* Main Heading with Clarity */}
                        <div className="space-y-6 text-center">
                            <h2 className="text-5xl sm:text-6xl font-bold text-slate-950 leading-tight tracking-tighter">
                                Create Better Real Estate Appraisal
                                <span className="block">In Less Time</span>
                            </h2>

                            {/* Accent Line */}
                            <div className="flex justify-center">
                                <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full" />
                            </div>
                        </div>

                        {/* Value Description - Professional & Dense */}
                        <div className="space-y-6">
                            <p className="text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
                                Valu Soft, Software for Property Valuation Business, is robust and meticulously designed to save your time at every step. It is revealed in our mobile and web applications which are used to collect property details from the site by the field engineer and report preparation (Maker & Checker) in your office by the operator & reviewer/approver.
                            </p>

                            <p className="text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
                                It's Data Entry shortcuts and Drop Downs to reduce error & rework, Dedupe Functionality to replicate Valuations into various Formats to reduce effort, Valuation Comparables to Strengthen your Opinion, Structured Data stored in your server to comply with your Client's NDA, and so much more.
                            </p>
                        </div>

                        {/* CTA Buttons - Elite Weight */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                            <Button
                                className="px-8 py-3 text-base font-semibold rounded-xl"
                            >
                                Subscribe to Valu Soft
                            </Button>
                            <Button
                                variant="outline"
                                className="px-8 py-3 text-base font-semibold rounded-xl"
                            >
                                Book a Live Demo
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
