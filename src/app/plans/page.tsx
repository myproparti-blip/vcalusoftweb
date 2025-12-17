'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function PlansPage() {
  const plans = [
    {
      name: 'Enthusiast',
      setupFee: '₹ 40,000/-',
      monthlyPrice: '₹ 12,500/- PM (Paid Annually)',
      digitalSignature: '₹ 9,999/-',
      apiConnectivity: '₹ 9,999/-',
      formats: '5',
      features: {
        general: ['Customer\'s Own Cloud Server'],
        business: ['Manual Report Generation'],
        reportGen: ['Dynamic Report Format Selection'],
        review: [],
        initiate: []
      }
    },
    {
      name: 'Exquisite',
      setupFee: '₹ 40,000/-',
      monthlyPrice: '₹ 25,000/*- PM (Paid Annually)',
      digitalSignature: '₹ 9,999/-',
      apiConnectivity: '₹ 9,999/-',
      formats: '25',
      features: {
        general: ['Customer\'s Own Cloud Server'],
        business: ['Automated Report Generation'],
        reportGen: ['Dynamic Report Format Selection'],
        review: [],
        initiate: []
      }
    }
  ]

  const allFeatures = [
    { category: 'General', items: ['Hybrid SaaS', 'Data Storage', 'Encryption in Fly', 'Encryption in Rest', 'API Integration with Banks', 'Digital Signature'] },
    { category: 'Business Features', items: ['Business Process Integration', 'Site Engg Travel Insight', 'Multi Role Assignment', 'Email Templates', 'Receivable Management', 'Filter Based MIS', 'Map Based Valuation Comparable', 'Historical Data Management', 'Caution Property Tagging', 'EOD Business Mail Update', 'Intra Office Chat Messenger', 'Valuation Wave Chart', 'Robin The Virtual Assistant', 'Load Optimization Algorithm'] },
    { category: 'Report Generation', items: ['Offline Report Management', 'Automated Satellite Images', 'Annexure & Image Upload', 'Duplication Check', 'Available Templates', 'Report Input Management', 'Report Generation', 'Import Data from Previous Visit', 'State of the Art Split Screen UI', 'Robin Alerts', 'Dynamic Report Format Selection', 'Productivity Enhancing Algorithm', 'Query/Conclusive Report Management', 'Generate Query Report Without Value', 'Arithmetic Calculator', 'Depreciation Calculator', 'Area & Rate Convertor'] },
    { category: 'Review & Approve', items: ['Duplication Check', 'Dynamic Email Content', 'Direct Access to Site Engg Data', 'Edit Reports Directly', 'Multi Layered Delegation Matrix', 'Intra Office Peer Review', 'Robin Alerts', 'e-GIS Maps', 'State of the Art Split Screen UI', 'Robin\'s AI Powered Reports', 'Digital Signature Integration'] },
    { category: 'Initiate & Assign', items: ['Bank/Branch/Emp Wise Initiation', 'Automated Address Coordinates', 'Upload Property Documents', 'Duplication Check', 'Manage Visit Dates', 'Automated Document Sharing with Site Engg', 'Import Data from Previous Visit', 'Advanced Visit Assign Tool'] }
  ]

  const mobileAppFeatures = [
    'Recurring Charges', 'Offline Data Input', 'Failed Visit Updates', 'Site Engg Real Time Tracking',
    'New Job Initiation from App', 'Geo Coordinates', 'Image Tagging', 'Dial Out from App',
    'Travel Route Optimization', 'Sale Comparable Capture', 'Detailed Data Capture', 'Video Capture',
    'Audio Upload', 'Site Visit PDF Report', 'Duration at Site Algorithm', 'Dynamic Field Management',
    'Document Upload'
  ]

  return (
    <div className="w-full min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-950">Our Plans</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Property Valuation Software tailored to your business needs
            </p>
          </div>
        </div>
      </section>

      {/* Web Version Plans */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-950 mb-2">Web Version</h2>
          </div>

          {/* Features Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-4 px-4 font-semibold text-slate-900">Features</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className="text-center py-4 px-4 font-semibold text-slate-900">{plan.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((featureGroup) => (
                  <tr key={featureGroup.category} className="border-b border-slate-200">
                    <td colSpan={3} className="py-3 px-4 font-semibold text-slate-700 bg-slate-100">
                      {featureGroup.category}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {plans.map((plan) => (
              <div key={plan.name} className="bg-white rounded-lg border border-slate-200 p-8 shadow-card-lg hover:shadow-card-hover transition-all duration-200 ease-smooth">
                <h3 className="text-2xl font-bold text-slate-950 mb-6">{plan.name}</h3>
                <div className="space-y-4 mb-8">
                  <div>
                    <p className="text-sm text-slate-600">One Time Setup Fee</p>
                    <p className="text-2xl font-bold text-slate-950">{plan.setupFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Recurring Charges</p>
                    <p className="text-2xl font-bold text-slate-950">{plan.monthlyPrice}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Digital Signature</p>
                    <p className="text-2xl font-bold text-slate-950">{plan.digitalSignature}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">API Connectivity fee per integration</p>
                    <p className="text-2xl font-bold text-slate-950">{plan.apiConnectivity}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">No of Institution Formats</p>
                    <p className="text-2xl font-bold text-slate-950">{plan.formats}</p>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Contact Us</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Apps */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-950 mb-2">Mobile Apps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg border border-slate-200 p-8 shadow-card-lg hover:shadow-card-hover transition-all duration-200 ease-smooth">
              <h3 className="text-2xl font-bold text-slate-950 mb-6">Basic App</h3>
              <p className="text-3xl font-bold text-slate-950 mb-8">₹ 30,000/-</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Contact Us</Button>
            </div>

            <div className="bg-white rounded-lg border border-slate-200 p-8 shadow-card-lg hover:shadow-card-hover transition-all duration-200 ease-smooth">
              <h3 className="text-2xl font-bold text-slate-950 mb-6">Dynamic App</h3>
              <p className="text-3xl font-bold text-slate-950 mb-2">₹ 1,00,000</p>
              <p className="text-xl text-slate-600 mb-2">₹ 30,000/- <span className="text-xs">*</span></p>
              <p className="text-sm text-slate-600 mb-8">Launch Offer</p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Contact Us</Button>
            </div>
          </div>

          <p className="text-center text-sm text-slate-600 mt-8">* Terms and Condition</p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
