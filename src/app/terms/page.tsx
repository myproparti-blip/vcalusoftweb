import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Terms & Condition | Valu Soft',
  description: 'Terms and conditions for using Valu Soft services.',
}

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 mb-8">Terms & Conditions</h1>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">1. Introduction</h2>
              <p>
                Welcome to Valu Soft. These Terms & Conditions govern your access and use of our enterprise 
                property valuation software and related services. By accessing or using Valu Soft, you agree to 
                be bound by these terms. If you do not agree with any part of these terms, please do not use our services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">2. User Accounts</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials and for all 
                activities that occur under your account. You agree to notify us immediately of any unauthorized use 
                of your account. You must be at least 18 years old to use Valu Soft.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">3. Intellectual Property Rights</h2>
              <p>
                All content, software, features, and functionality of Valu Soft are the exclusive property of Valu Soft 
                and its licensors. You may not reproduce, modify, distribute, or transmit any content without our prior 
                written consent.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">4. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, Valu Soft shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages arising from your use of or inability to use the service, 
                even if we have been advised of the possibility of such damages.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">5. Disclaimer</h2>
              <p>
                Valu Soft is provided on an "AS IS" and "AS AVAILABLE" basis. We do not warrant that the service 
                will be uninterrupted or error-free. We disclaim all warranties, express or implied, including but 
                not limited to implied warranties of merchantability and fitness for a particular purpose.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">6. Acceptable Use</h2>
              <p>
                You agree not to use Valu Soft for any unlawful purposes or in violation of any applicable laws. 
                You shall not engage in unauthorized access, hacking, or any form of system manipulation.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">7. Termination</h2>
              <p>
                We reserve the right to suspend or terminate your account at any time for violations of these terms 
                or any applicable laws. Upon termination, your right to use Valu Soft will immediately cease.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">8. Changes to Terms</h2>
              <p>
                We may modify these Terms & Conditions at any time. Your continued use of Valu Soft following the 
                posting of revised Terms means that you accept and agree to the changes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">9. Contact Us</h2>
              <p>
                If you have any questions about these Terms & Conditions, please contact us at:
              </p>
              <div className="bg-slate-50 p-6 rounded-lg">
                <p className="font-semibold text-slate-950 mb-2">Valu Soft Support</p>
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
