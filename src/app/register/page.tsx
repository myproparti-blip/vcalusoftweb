'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { ArrowRight, Check } from 'lucide-react'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    firmName: '',
    valuationsPerMonth: '',
    numValuers: '',
    phone: '',
    email: '',
    city: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        firmName: '',
        valuationsPerMonth: '',
        numValuers: '',
        phone: '',
        email: '',
        city: '',
      })
    }, 3000)
  }

  const benefits = [
    '14-day free trial',
    'Full feature access',
    'Priority onboarding',
    'Dedicated support',
  ]

  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2">
                  <div className="h-1 w-8 bg-blue-600 rounded-full" />
                  <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Get Started</span>
                  <div className="h-1 w-8 bg-blue-600 rounded-full" />
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-950 leading-tight">
                  Register for Valu Soft
                </h1>
                <p className="text-xl text-slate-600">
                  Join thousands of property valuation professionals using Valu Soft to streamline their workflow.
                </p>
              </div>

              {/* Benefits List */}
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    <span className="text-slate-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <Card className="p-4 border border-slate-200 text-center shadow-card-md hover:shadow-card-lg transition-all duration-200 ease-smooth">
                  <p className="text-2xl font-bold text-blue-600">5000+</p>
                  <p className="text-xs text-slate-600 mt-1">Active Users</p>
                </Card>
                <Card className="p-4 border border-slate-200 text-center shadow-card-md hover:shadow-card-lg transition-all duration-200 ease-smooth">
                  <p className="text-2xl font-bold text-blue-600">9+ Years</p>
                  <p className="text-xs text-slate-600 mt-1">In Service</p>
                </Card>
              </div>
            </div>

            {/* Right Column - Form */}
            <Card className="p-8 md:p-12 border border-slate-200 shadow-card-lg">
              {submitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <p className="text-green-700 font-medium">
                    Registration successful! We'll contact you soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Your Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Firm Name *
                  </label>
                  <Input
                    type="text"
                    name="firmName"
                    value={formData.firmName}
                    onChange={handleChange}
                    placeholder="Your Company"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-950">
                      Valuations/Month *
                    </label>
                    <Input
                      type="number"
                      name="valuationsPerMonth"
                      value={formData.valuationsPerMonth}
                      onChange={handleChange}
                      placeholder="100"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-950">
                      No. of Valuers *
                    </label>
                    <Input
                      type="number"
                      name="numValuers"
                      value={formData.numValuers}
                      onChange={handleChange}
                      placeholder="5"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Contact Number *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    City *
                  </label>
                  <Input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Bangalore"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold rounded-xl flex items-center justify-center gap-2 mt-6"
                >
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              <p className="text-xs text-slate-600 text-center mt-6">
                By registering, you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
