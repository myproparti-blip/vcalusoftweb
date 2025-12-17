'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'

function ContactFormContent() {
  const searchParams = useSearchParams()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const subject = searchParams.get('subject')
    if (subject) {
      setFormData(prev => ({ ...prev, subject }))
    }
  }, [searchParams])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 3000)
        setFormData({ name: '', email: '', company: '', phone: '', subject: '', message: '' })
      } else {
        console.error('Failed to send message')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'support@valusoft.in', href: 'mailto:support@valusoft.in' },
    { icon: Phone, label: 'Phone', value: '+919327361477', href: 'tel:+919327361477' },
    { icon: MessageCircle, label: 'WhatsApp', value: 'WhatsApp Chat', href: 'https://wa.me/9327361477' },
    { icon: MapPin, label: 'Location', value: 'India', href: '#' },
  ]

  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6 mb-16">
            <div className="inline-flex items-center space-x-2">
              <div className="h-1 w-8 bg-blue-600 rounded-full" />
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Get in Touch</span>
              <div className="h-1 w-8 bg-blue-600 rounded-full" />
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-950 leading-tight">
              Contact Us
            </h1>
            <p className="text-xl text-slate-600">
              Have questions? Our team is here to help. Get in touch with us and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <Card key={index} className="p-8 text-center border border-slate-200 hover:border-blue-300 hover:shadow-card-lg hover:-translate-y-1 transition-all duration-200 ease-smooth">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-blue-100 mb-4">
                    <Icon className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-slate-950 mb-2">{info.label}</h3>
                  <a 
                    href={info.href} 
                    target={info.label === 'WhatsApp' ? '_blank' : undefined}
                    rel={info.label === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                    className="text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    {info.value}
                  </a>
                </Card>
              )
            })}
          </div>

          {/* Contact Form */}
          <Card className="max-w-2xl mx-auto p-8 md:p-12 border border-slate-200 shadow-card-lg">
            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-700 font-medium">
                  Thank you for your message! We'll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Full Name *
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Company
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-950">
                    Phone
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-950">
                  Subject *
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="flex h-10 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-950 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="sales">Sales Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="demo">Request a Demo</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-950">
                  Message *
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold rounded-xl flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="h-4 w-4" />
              </Button>
            </form>

            <p className="text-xs text-slate-600 text-center mt-6">
              We'll respond to your inquiry within 24 business hours.
            </p>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="w-full min-h-screen bg-slate-50">Loading...</div>}>
      <ContactFormContent />
    </Suspense>
  )
}
