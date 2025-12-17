import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata = {
  title: 'Refund Policy | Valu Soft',
  description: 'Refund and return policy for Valu Soft services.',
}

export default function RefundPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-950 mb-8">Refund Policy</h1>
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-600">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">1. Overview</h2>
              <p>
                At Valu Soft, we are committed to providing high-quality enterprise property valuation software and services. 
                This Refund Policy outlines the terms and conditions under which refunds may be issued for subscription plans 
                and services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">2. Trial Period</h2>
              <p>
                Valu Soft offers a complimentary trial period for new users. If you are not satisfied with our service during 
                the trial period, you may cancel without any charges. Once the trial period expires, charges will apply based 
                on your selected plan.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">3. Subscription Refunds</h2>
              <p>
                <strong>30-Day Money-Back Guarantee:</strong> If you are not completely satisfied with Valu Soft within 30 days 
                of your subscription purchase, you may request a full refund. To qualify:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Request must be made within 30 days of the initial purchase</li>
                <li>You must provide a detailed reason for the refund request</li>
                <li>The account must not be used excessively or in violation of our terms</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">4. Refund Process</h2>
              <p>
                To request a refund:
              </p>
              <ul className="list-decimal list-inside space-y-2 ml-4">
                <li>Contact our support team at support@valusoft.in with your request</li>
                <li>Provide your account details and reason for the refund</li>
                <li>Our team will review and respond within 5-7 business days</li>
                <li>If approved, refunds will be processed to the original payment method within 10 business days</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">5. Non-Refundable Items</h2>
              <p>
                The following are non-refundable:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Payments made more than 30 days after the purchase date</li>
                <li>Services that have been fully utilized or completed</li>
                <li>Custom development or consultation services</li>
                <li>Refunds for account cancellations after the 30-day period</li>
                <li>Charges due to violations of our Terms & Conditions</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">6. Partial Refunds</h2>
              <p>
                Partial refunds may be issued at our discretion on a case-by-case basis. If you have used the service for a 
                portion of the billing period, you may receive a prorated refund based on usage.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">7. Cancellation of Subscription</h2>
              <p>
                You may cancel your subscription at any time through your account settings or by contacting our support team. 
                Cancellation will take effect at the end of your current billing period. No refunds will be issued for unused 
                portions of a prepaid subscription after the 30-day refund period.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">8. Service Issues and Credits</h2>
              <p>
                If you experience service outages or technical issues, we may issue service credits instead of refunds. Credits 
                can be applied to your account for future use or services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">9. Special Cases</h2>
              <p>
                We evaluate refund requests for special circumstances on a case-by-case basis, including:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Billing errors or duplicate charges</li>
                <li>Unauthorized transactions</li>
                <li>Death or disability of account holder</li>
                <li>Significant technical failures on our part</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-950">10. Contact Support</h2>
              <p>
                If you have questions about refunds or need assistance, please contact our support team:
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
