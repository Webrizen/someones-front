import React from 'react';
import { Helmet } from 'react-helmet-async';

const RefundPolicy = () => {
  return (
    <>
      <Helmet>
        <title>Refund Policy - Tunalismus</title>
        <meta name="description" content="Learn about Tunalismus refund policy, cancellation terms, and how to request a refund for our language learning courses." />
        <meta name="keywords" content="refund policy, cancellation policy, money back guarantee, Tunalismus refund" />
        <meta property="og:title" content="Refund Policy - Tunalismus" />
        <meta property="og:description" content="Learn about Tunalismus refund policy and cancellation terms." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/refund" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-soft-blue)]">
        {/* Header */}
        <div className="relative z-20 p-8">
          <div className="container mx-auto">
            <nav className="mb-8">
              <a href="/" className="text-white hover:text-gray-200 transition-colors">
                ← Back to Home
              </a>
            </nav>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Refund Policy
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-8 pb-16">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Overview</h2>
              <p className="text-gray-700 mb-6">
                At Tunalismus, we are committed to providing high-quality language learning experiences. 
                We understand that sometimes circumstances change, and you may need to cancel your enrollment. 
                This policy outlines our refund and cancellation terms.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Refund Eligibility</h2>
              <p className="text-gray-700 mb-6">
                Refunds are available under the following conditions:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li><strong>7-Day Money-Back Guarantee:</strong> Full refund within 7 days of enrollment if you're not satisfied</li>
                <li><strong>Technical Issues:</strong> Refund if we cannot resolve platform access issues within 48 hours</li>
                <li><strong>Course Cancellation:</strong> Full refund if we cancel a course before it begins</li>
                <li><strong>Trainer Unavailability:</strong> Refund if we cannot provide a suitable replacement trainer</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">3. Non-Refundable Items</h2>
              <p className="text-gray-700 mb-6">
                The following are not eligible for refunds:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Completed courses or sessions</li>
                <li>Downloaded course materials</li>
                <li>Processing fees and taxes</li>
                <li>Enrollment after the 7-day guarantee period</li>
                <li>No-show for scheduled sessions without prior notice</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Refund Process</h2>
              <p className="text-gray-700 mb-6">
                To request a refund:
              </p>
              <ol className="list-decimal pl-6 mb-6 text-gray-700">
                <li>Contact our support team at support@tunalismus.com</li>
                <li>Provide your enrollment details and reason for refund</li>
                <li>Include any relevant documentation or screenshots</li>
                <li>We will review your request within 3-5 business days</li>
                <li>If approved, refund will be processed within 7-10 business days</li>
              </ol>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Refund Methods</h2>
              <p className="text-gray-700 mb-6">
                Refunds will be processed using the original payment method:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li><strong>Credit/Debit Cards:</strong> 7-10 business days</li>
                <li><strong>Digital Wallets:</strong> 3-5 business days</li>
                <li><strong>Bank Transfers:</strong> 5-7 business days</li>
                <li><strong>UPI Payments:</strong> 1-3 business days</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Cancellation Policy</h2>
              <p className="text-gray-700 mb-6">
                Course cancellations are subject to the following terms:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Cancellation Timeline:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Before course starts:</strong> Full refund</li>
                  <li><strong>Within first week:</strong> 80% refund</li>
                  <li><strong>After first week:</strong> No refund</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Special Circumstances</h2>
              <p className="text-gray-700 mb-6">
                We may consider refunds in special circumstances:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Medical emergencies with documentation</li>
                <li>Family emergencies</li>
                <li>Technical issues preventing course access</li>
                <li>Significant platform downtime</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Course Transfers</h2>
              <p className="text-gray-700 mb-6">
                Instead of a refund, you may be eligible for:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Transfer to a different course</li>
                <li>Credit for future courses</li>
                <li>Extension of course access</li>
                <li>One-on-one makeup sessions</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">9. Dispute Resolution</h2>
              <p className="text-gray-700 mb-6">
                If you disagree with our refund decision:
              </p>
              <ol className="list-decimal pl-6 mb-6 text-gray-700">
                <li>Contact our customer service team</li>
                <li>Provide additional documentation if needed</li>
                <li>Request escalation to management</li>
                <li>We will review and respond within 5 business days</li>
              </ol>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">10. Contact Information</h2>
              <p className="text-gray-700 mb-6">
                For refund requests or questions about this policy:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <p className="text-gray-700">
                  <strong>Email:</strong> support@tunalismus.com<br />
                  <strong>Phone:</strong> +91-XXXXXXXXXX<br />
                  <strong>Response Time:</strong> Within 24 hours<br />
                  <strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM IST
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Important Note:</h3>
                <p className="text-blue-800">
                  This refund policy is subject to change. Please check this page regularly for updates. 
                  Your continued use of our services constitutes acceptance of any changes to this policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RefundPolicy; 