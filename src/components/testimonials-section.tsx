'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

// Slide animation styles
const slideStyles = `
    @keyframes slideInFromRight {
        from {
            opacity: 0;
            transform: translateX(40px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInFromLeft {
        from {
            opacity: 0;
            transform: translateX(-40px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutToLeft {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-40px);
        }
    }

    @keyframes slideOutToRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(40px);
        }
    }
`

export function TestimonialsSection() {
    const [activeIndex, setActiveIndex] = useState(0)
    const [direction, setDirection] = useState<'next' | 'prev'>('next')

    const testimonials = [
        {
            company: 'S&V Engineering Enterprises',
            author: 'K.S. Venkatakrishnan',
            role: 'Proprietor',
            location: 'Bengaluru',
            deploymentRating: 5,
            satisfactionRating: 5,
            text: 'Deployment Process Satisfaction with Valu Soft. Valu Soft is an effective software tool reducing the time taken from the initiation to completion of the report. Since the data fed reflects the transactions/ quotes of sale instances of the micro market in one go the decision making is faster. One need not rely totally on the memory as it used to happen few years ago. Also helps in quick statistical analysis using Algorithms in arriving a near precise market value estimate. The margin of errors is substantially reduced.',
        },
        {
            company: 'Sreenidhi Management Consultancy Services Pvt Ltd',
            author: 'Kumarenderan',
            role: 'Director',
            location: 'Chennai & Hyderabad',
            deploymentRating: 5,
            satisfactionRating: 5,
            text: 'We are using Valu Soft services for the past 9 + years. With Valu Soft in place, we have complete control of the Branch offices, Team and Valuation jobs that are in the system. Valu Soft has significantly reduced the TAT of each job.',
        },
        {
            company: 'Flowing Spaces',
            author: 'Virender Kumar Jain',
            role: 'Senior Valuer',
            location: 'Gurugram/Bahadurgarh/Rohtak',
            deploymentRating: 5,
            satisfactionRating: 5,
            text: 'The features provided in the application is well thought and indeed a great help to the Valuation Professionals. Further your continuous support in the coming future and efforts towards further improvements in the app shall make it an asset of any Firm.',
        },
        {
            company: 'NG Consultants',
            author: 'Ganeshan',
            role: 'Valuer',
            location: 'Pondicherry',
            deploymentRating: 5,
            satisfactionRating: 5,
            text: 'The way they approached us, the way they explained the product and the team work is fantastic. Very useful product.',
        },
        {
            company: 'AEGIS GROUP',
            author: 'Atul Puri',
            role: 'CEO',
            location: 'Delhi',
            deploymentRating: 5,
            satisfactionRating: 5,
            text: 'A Professionally Managed Organisation with Zeal to achieve Customer Satisfaction.',
        },
    ]

    const current = testimonials[activeIndex]
    const nextIndex = (activeIndex + 1) % testimonials.length
    const prevIndex = (activeIndex - 1 + testimonials.length) % testimonials.length

    // Auto-scroll testimonials every 6 seconds
    useEffect(() => {
        const autoScrollTimer = setInterval(() => {
            setDirection('next')
            setActiveIndex((prev) => (prev + 1) % testimonials.length)
        }, 6000)

        return () => clearInterval(autoScrollTimer)
    }, [testimonials.length])

    // Handle direction changes for navigation
    const handlePrevious = () => {
        setDirection('prev')
        setActiveIndex(prevIndex)
    }

    const handleNext = () => {
        setDirection('next')
        setActiveIndex(nextIndex)
    }

    const handleDotClick = (index: number) => {
        if (index > activeIndex) {
            setDirection('next')
        } else if (index < activeIndex) {
            setDirection('prev')
        }
        setActiveIndex(index)
    }

    return (
        <section className="bg-gradient-to-b from-white via-surface-elevated/20 to-white py-20 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16 space-y-6">
                    <div className="inline-flex items-center space-x-3">
                        <div className="h-px w-10 bg-slate-300/50" />
                        <span className="heading-xs text-blue-600">Trusted by Industry</span>
                        <div className="h-px w-10 bg-slate-300/50" />
                    </div>
                    <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight tracking-tighter">
                        Client Testimonials
                    </h2>
                </div>

                {/* Testimonial Card - Elite Elevation */}
                <Card className="border border-slate-100/40 shadow-card-md hover:shadow-card-lg transition-all duration-150 ease-smooth bg-white overflow-hidden">
                    <style>{slideStyles}</style>
                    <div 
                        className="p-10 md:p-14 space-y-10"
                        style={{
                            animation: direction === 'next' 
                                ? 'slideInFromRight 0.5s ease-out forwards' 
                                : 'slideInFromLeft 0.5s ease-out forwards'
                        }}
                    >
                        {/* Header Section */}
                        <div className="space-y-6">
                            <div className="flex items-start justify-between">
                                <div className="space-y-3">
                                    <h3 className="text-xl font-bold text-slate-950">
                                        {current.company}
                                    </h3>
                                    <div className="space-y-1">
                                        <p className="font-semibold text-slate-950 text-base">
                                            {current.author}
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            {current.role} • {current.location}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Ratings - Professional Display */}
                            <div className="space-y-3 pt-2">
                                <div className="flex items-center space-x-3">
                                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Deployment</span>
                                    <div className="flex gap-0.5">
                                        {Array.from({ length: current.deploymentRating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="h-4 w-4 fill-amber-400 text-amber-400"
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Satisfaction</span>
                                    <div className="flex gap-0.5">
                                        {Array.from({ length: current.satisfactionRating }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="h-4 w-4 fill-green-500 text-green-500"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Testimonial Quote */}
                        <blockquote className="space-y-6">
                            <div className="h-px w-16 bg-blue-600 rounded-full" />
                            <p className="text-lg leading-relaxed text-slate-600 text-secondary">
                                "{current.text}"
                            </p>
                        </blockquote>
                    </div>
                </Card>

                {/* Navigation Controls */}
                <div className="flex items-center justify-between mt-12">
                    {/* Dot Navigation */}
                    <div className="flex gap-2">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => handleDotClick(index)}
                                className={`rounded-full transition-all duration-150 ease-smooth ${
                                    index === activeIndex
                                        ? 'bg-blue-600 w-8 h-2.5 shadow-card-sm'
                                        : 'bg-slate-300/60 w-2.5 h-2.5 hover:bg-slate-300'
                                }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Arrow Navigation */}
                    <div className="flex gap-3">
                        <button
                            onClick={handlePrevious}
                            className="p-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300 shadow-card-sm hover:shadow-card-md transition-all duration-150 ease-smooth"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            onClick={handleNext}
                            className="p-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300 shadow-card-sm hover:shadow-card-md transition-all duration-150 ease-smooth"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
