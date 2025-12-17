import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Privacy Policy | Valu Soft',
  description: 'Privacy policy and data protection information for Valu Soft.',
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 mb-8">Privacy Policy</h1>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">1. Introduction</h2>
              <p>
                Valu Soft ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you visit our website and use 
                our enterprise property valuation software.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">2. Information We Collect</h2>
              <p>We may collect information about you in a variety of ways. The information we may collect on our site includes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Personal Data:</strong> Name, email address, phone number, company name, and location</li>
                <li><strong>Account Information:</strong> Username, password, and account preferences</li>
                <li><strong>Valuation Data:</strong> Property details and valuation information you input into the system</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent, clicks, and other interaction metrics</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system, and device identifiers</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">3. Use of Information</h2>
              <p>
                Valu Soft uses the collected information for various purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To provide, maintain, and improve our services</li>
                <li>To process transactions and send related information</li>
                <li>To send promotional communications and updates</li>
                <li>To respond to your inquiries and support requests</li>
                <li>To analyze usage patterns and improve user experience</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">4. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                over the Internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">5. Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to provide our services and fulfill the 
                purposes outlined in this Privacy Policy. You may request deletion of your data at any time, subject to 
                legal and contractual obligations.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">6. Cookies</h2>
              <p>
                Our website uses cookies to enhance your experience. These cookies help us understand how you use our site 
                and remember your preferences. You can control cookie settings through your browser. Disabling cookies may 
                affect some functionality of our site.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">7. Third-Party Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share information with 
                service providers who assist us in operating our website and conducting our business, subject to confidentiality 
                agreements. We may disclose information when required by law or to protect our rights.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">8. Your Rights</h2>
              <p>
                Depending on your location, you may have the following rights:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Right to access your personal information</li>
                <li>Right to correct inaccurate data</li>
                <li>Right to request deletion of your data</li>
                <li>Right to restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to opt-out of marketing communications</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">9. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new 
                Privacy Policy on this page and updating the "Last Updated" date. Your continued use of Valu Soft following 
                the posting of revised Privacy Policy means you accept those changes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">10. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-slate-50 p-6 rounded-lg">
                <p className="font-semibold text-slate-950 mb-2">Valu Soft Privacy Team</p>
                <p>Email: <a href="mailto:support@valusoft.in" className="text-blue-600 hover:text-blue-700">support@valusoft.in</a></p>
                <p>Phone: <a href="tel:+919876543210" className="text-blue-600 hover:text-blue-700">+91 98765 43210</a></p>
              </div>
            </section>

            <section className="space-y-4">
              <p className="text-sm text-slate-500">
                Last Updated: December 2024
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
