'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { href: '/solutions', label: 'Solutions' },
        { href: '/features', label: 'Features' },
        { href: '/blog', label: 'Blog' },
        { href: '/pricing', label: 'Pricing' },
        { href: '/faq', label: 'FAQ' },
        { href: '/contact', label: 'Contact' },
    ]

    return (
        <nav
            className={`sticky top-0 z-50 w-full transition-all duration-150 ease-smooth ${isScrolled
                    ? 'bg-white/95 backdrop-blur-xs border-b border-slate-100/40 shadow-card-sm'
                    : 'bg-white border-b border-slate-100/20'
                }`}
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo - Elite styling */}
                    <Link href="/" className="flex-shrink-0 cursor-pointer group">
                        <div className="text-xl font-bold tracking-tighter transition-opacity duration-150 group-hover:opacity-70">
                            <span className="text-blue-600">Valu</span>
                            <span className="text-slate-950">Soft</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 transition-all duration-150 ease-smooth rounded-lg hover:bg-slate-100/30"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA Button */}
                    <div className="hidden md:flex items-center space-x-3">
                        <button
                            onClick={() => window.open('https://valusoftpro.vercel.app/dashboard', '_blank')}
                            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-150 ease-smooth shadow-card-sm hover:shadow-card-md"
                        >
                            Login
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-slate-100 bg-white">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block px-4 py-2 rounded-lg text-base font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/30 transition-colors duration-150"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <button
                            onClick={() => {
                                setMobileMenuOpen(false)
                                window.open('https://valusoftpro.vercel.app/dashboard', '_blank')
                            }}
                            className="w-full mt-4 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-150 ease-smooth"
                        >
                            Login
                        </button>
                    </div>
                </div>
            )}
        </nav>
    )
}
