import React from 'react';
import { Helmet } from 'react-helmet-async';

const TermsOfService = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - Tunalismus</title>
        <meta name="description" content="Read our terms of service to understand the rules and guidelines for using Tunalismus language learning platform." />
        <meta name="keywords" content="terms of service, terms and conditions, user agreement, Tunalismus terms" />
        <meta property="og:title" content="Terms of Service - Tunalismus" />
        <meta property="og:description" content="Read our terms of service to understand the rules and guidelines for using Tunalismus." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/terms" />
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
              Terms of Service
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
              <h2 className="text-2xl font-bold text-gray-800 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-700 mb-6">
                By accessing and using Tunalismus ("we," "our," or "us"), you accept and agree to be bound by the terms and provision of this agreement. 
                If you do not agree to abide by the above, please do not use this service.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">2. Description of Service</h2>
              <p className="text-gray-700 mb-6">
                Tunalismus provides online language learning services, including but not limited to:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Online language courses and tutorials</li>
                <li>Live video sessions with language trainers</li>
                <li>Learning materials and resources</li>
                <li>Progress tracking and assessments</li>
                <li>Community features and discussion forums</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">3. User Accounts</h2>
              <p className="text-gray-700 mb-6">
                To access certain features of our service, you must create an account. You agree to:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Notify us immediately of any unauthorized use</li>
                <li>Accept responsibility for all activities under your account</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Payment Terms</h2>
              <p className="text-gray-700 mb-6">
                Payment for our services is processed through secure third-party payment processors. You agree to:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Pay all fees associated with your selected courses</li>
                <li>Provide accurate billing information</li>
                <li>Authorize us to charge your payment method</li>
                <li>Understand that fees are non-refundable except as stated in our refund policy</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">5. User Conduct</h2>
              <p className="text-gray-700 mb-6">
                You agree not to use our service to:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Harass, abuse, or harm other users</li>
                <li>Share inappropriate or offensive content</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the proper functioning of our platform</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Intellectual Property</h2>
              <p className="text-gray-700 mb-6">
                All content on our platform, including but not limited to text, graphics, images, videos, and software, 
                is owned by Tunalismus or its licensors and is protected by copyright and other intellectual property laws.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Privacy Policy</h2>
              <p className="text-gray-700 mb-6">
                Your privacy is important to us. Please review our Privacy Policy, which also governs your use of our service, 
                to understand our practices regarding the collection and use of your information.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Disclaimers</h2>
              <p className="text-gray-700 mb-6">
                Our service is provided "as is" without warranties of any kind. We do not guarantee:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700">
                <li>Uninterrupted or error-free service</li>
                <li>Specific learning outcomes or results</li>
                <li>Compatibility with all devices or browsers</li>
                <li>Accuracy of all content or materials</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">9. Limitation of Liability</h2>
              <p className="text-gray-700 mb-6">
                In no event shall Tunalismus be liable for any indirect, incidental, special, consequential, or punitive damages, 
                including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">10. Termination</h2>
              <p className="text-gray-700 mb-6">
                We may terminate or suspend your account and access to our service at any time, with or without cause, 
                with or without notice, effective immediately.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">11. Changes to Terms</h2>
              <p className="text-gray-700 mb-6">
                We reserve the right to modify these terms at any time. We will notify users of any material changes 
                by posting the new terms on our website and updating the "Last updated" date.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">12. Governing Law</h2>
              <p className="text-gray-700 mb-6">
                These terms shall be governed by and construed in accordance with the laws of India, 
                without regard to its conflict of law provisions.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mb-4">13. Contact Information</h2>
              <p className="text-gray-700 mb-6">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <p className="text-gray-700">
                  <strong>Email:</strong> legal@tunalismus.com<br />
                  <strong>Address:</strong> Tunalismus, Hyderabad, India<br />
                  <strong>Phone:</strong> +91-XXXXXXXXXX
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsOfService; 