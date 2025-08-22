import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function Community() {
  return (
    <>
      <Helmet>
        <title>Language Learning Community - Tunalismus</title>
        <meta name="description" content="Join our vibrant language learning community. Connect with fellow learners, practice languages, and share your learning journey." />
        <meta name="keywords" content="language learning community, language practice, language exchange, Tunalismus community" />
        <link rel="canonical" href="https://tunalismus.com/community" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Language Learning Community - Tunalismus" />
        <meta property="og:description" content="Join our vibrant language learning community." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/community" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Language Learning Community - Tunalismus" />
        <meta name="twitter:description" content="Join our vibrant language learning community." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[var(--color-dusty-rose)] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">T</span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">Tunalismus</h1>
              </div>
              <a href="/" className="text-[var(--color-dusty-rose)] hover:text-[var(--color-muted-green)] transition-colors duration-300">
                ← Back to Home
              </a>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-8">
                <span className="inline-flex items-center px-4 py-2 bg-[var(--color-dusty-rose)] bg-opacity-10 text-[var(--color-dusty-rose)] rounded-full text-sm font-medium">
                  👥 Language Learning Community
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Join Our
                <span className="text-[var(--color-dusty-rose)]"> Language Learning</span>
                <br />Community
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Connect with fellow language learners from around the world. Practice together, share experiences, and support each other on your language learning journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#join" className="inline-flex items-center px-8 py-4 bg-[var(--color-dusty-rose)] text-white rounded-lg hover:bg-[var(--color-muted-green)] transition-colors duration-300 font-semibold">
                  Join Community
                </a>
                <a href="#features" className="inline-flex items-center px-8 py-4 border-2 border-[var(--color-dusty-rose)] text-[var(--color-dusty-rose)] rounded-lg hover:bg-[var(--color-dusty-rose)] hover:text-white transition-colors duration-300 font-semibold">
                  Explore Features
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Community Stats */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-[var(--color-dusty-rose)] mb-2">500+</div>
                <p className="text-gray-600">Active Learners</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--color-dusty-rose)] mb-2">15+</div>
                <p className="text-gray-600">Languages</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--color-dusty-rose)] mb-2">50+</div>
                <p className="text-gray-600">Countries</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-[var(--color-dusty-rose)] mb-2">1000+</div>
                <p className="text-gray-600">Practice Sessions</p>
              </div>
            </div>
          </div>
        </section>

        {/* Community Features */}
        <section id="features" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Community Features
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to connect, practice, and grow with fellow language learners
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  💬
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Language Exchange</h3>
                <p className="text-gray-600">Find language partners to practice speaking and improve your conversational skills.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-green-500 text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  🎯
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Study Groups</h3>
                <p className="text-gray-600">Join study groups for specific languages or levels and learn together.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-purple-500 text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  📚
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Resource Sharing</h3>
                <p className="text-gray-600">Share and discover helpful learning materials, tips, and resources.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-orange-500 text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  🏆
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Challenges</h3>
                <p className="text-gray-600">Participate in language learning challenges and competitions.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-red-500 text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  🎉
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Events</h3>
                <p className="text-gray-600">Join virtual events, workshops, and cultural exchange sessions.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-teal-500 text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  🤝
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Mentorship</h3>
                <p className="text-gray-600">Connect with experienced learners and get guidance on your journey.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Join Community */}
        <section id="join" className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Ready to Join Our Community?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Start connecting with fellow language learners today and accelerate your learning journey.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gray-50 rounded-xl p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Free Membership</h3>
                  <ul className="space-y-3 text-left">
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Access to community forums
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Basic language exchange
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Resource library access
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Monthly events
                    </li>
                  </ul>
                  <button className="w-full mt-6 py-3 bg-[var(--color-dusty-rose)] text-white rounded-lg hover:bg-[var(--color-muted-green)] transition-colors duration-300 font-semibold">
                    Join Free
                  </button>
                </div>

                <div className="bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-dusty-rose)] rounded-xl p-8 text-white">
                  <h3 className="text-xl font-bold mb-4">Premium Membership</h3>
                  <ul className="space-y-3 text-left">
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-white text-[var(--color-dusty-rose)] rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      All free features
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-white text-[var(--color-dusty-rose)] rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Priority language matching
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-white text-[var(--color-dusty-rose)] rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Exclusive study groups
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-white text-[var(--color-dusty-rose)] rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Weekly workshops
                    </li>
                    <li className="flex items-center">
                      <span className="w-5 h-5 bg-white text-[var(--color-dusty-rose)] rounded-full flex items-center justify-center text-xs mr-3">✓</span>
                      Personal mentorship
                    </li>
                  </ul>
                  <button className="w-full mt-6 py-3 bg-white text-[var(--color-dusty-rose)] rounded-lg hover:bg-gray-100 transition-colors duration-300 font-semibold">
                    Upgrade to Premium
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-[var(--color-muted-green)] to-[var(--color-dusty-rose)]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Start Your Language Learning Journey Today
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join thousands of learners who have found their language learning community with Tunalismus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="inline-flex items-center px-8 py-4 bg-white text-[var(--color-dusty-rose)] rounded-lg hover:bg-gray-100 transition-colors duration-300 font-semibold">
                Get Started
              </a>
              <a href="/about" className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-[var(--color-dusty-rose)] transition-colors duration-300 font-semibold">
                Learn More
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 