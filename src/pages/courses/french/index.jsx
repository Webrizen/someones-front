import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function FrenchCourse() {
  return (
    <>
      <Helmet>
        <title>French Language Courses - Tunalismus | Learn French Online</title>
        <meta name="description" content="Learn French with Tunalismus. Comprehensive French courses for all levels. Master French with native speakers and expert trainers." />
        <meta name="keywords" content="French courses, learn French online, French language learning, French speaking, French grammar, Tunalismus" />
        <link rel="canonical" href="https://tunalismus.com/courses/french" />
        
        {/* Open Graph */}
        <meta property="og:title" content="French Language Courses - Tunalismus" />
        <meta property="og:description" content="Learn French with Tunalismus. Comprehensive French courses for all levels." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/courses/french" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="French Language Courses - Tunalismus" />
        <meta name="twitter:description" content="Learn French with Tunalismus. Comprehensive French courses for all levels." />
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
                  🇫🇷 French Language Courses
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Learn French with
                <span className="text-[var(--color-dusty-rose)]"> Elegance</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Discover the beauty of French language and culture. From beginner to advanced, master French with our expert trainers and immersive learning experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#courses" className="inline-flex items-center px-8 py-4 bg-[var(--color-dusty-rose)] text-white rounded-lg hover:bg-[var(--color-muted-green)] transition-colors duration-300 font-semibold">
                  Explore Courses
                </a>
                <a href="#why-choose" className="inline-flex items-center px-8 py-4 border-2 border-[var(--color-dusty-rose)] text-[var(--color-dusty-rose)] rounded-lg hover:bg-[var(--color-dusty-rose)] hover:text-white transition-colors duration-300 font-semibold">
                  Why Choose Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Course Levels */}
        <section id="courses" className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Choose Your French Level
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our structured curriculum follows international standards (CEFR) to ensure you progress systematically and achieve fluency in French.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Beginner Level */}
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 border border-green-100">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    A1
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Beginner</h3>
                  <p className="text-green-600 font-medium">Basic User</p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">What you'll learn:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Basic greetings and introductions</li>
                    <li>• Present tense conjugation</li>
                    <li>• Everyday vocabulary</li>
                    <li>• French pronunciation</li>
                    <li>• Simple conversations</li>
                  </ul>
                  <div className="pt-4">
                    <p className="text-2xl font-bold text-[var(--color-dusty-rose)] mb-2">₹3,199</p>
                    <p className="text-sm text-gray-500">per month</p>
                  </div>
                  <a href="/contact" className="block w-full text-center py-3 bg-[var(--color-dusty-rose)] text-white rounded-lg hover:bg-[var(--color-muted-green)] transition-colors duration-300 font-semibold">
                    Enroll Now
                  </a>
                </div>
              </div>

              {/* Elementary Level */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    A2
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Elementary</h3>
                  <p className="text-blue-600 font-medium">Basic User</p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">What you'll learn:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Past and future tenses</li>
                    <li>• Describing daily activities</li>
                    <li>• Shopping and travel vocabulary</li>
                    <li>• Better pronunciation</li>
                    <li>• Short conversations</li>
                  </ul>
                  <div className="pt-4">
                    <p className="text-2xl font-bold text-[var(--color-dusty-rose)] mb-2">₹3,699</p>
                    <p className="text-sm text-gray-500">per month</p>
                  </div>
                  <a href="/contact" className="block w-full text-center py-3 bg-[var(--color-dusty-rose)] text-white rounded-lg hover:bg-[var(--color-muted-green)] transition-colors duration-300 font-semibold">
                    Enroll Now
                  </a>
                </div>
              </div>

              {/* Intermediate Level */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    B1
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Intermediate</h3>
                  <p className="text-purple-600 font-medium">Independent User</p>
                </div>
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-800">What you'll learn:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Complex grammar structures</li>
                    <li>• Expressing opinions and ideas</li>
                    <li>• Business vocabulary</li>
                    <li>• Advanced pronunciation</li>
                    <li>• Fluent conversations</li>
                  </ul>
                  <div className="pt-4">
                    <p className="text-2xl font-bold text-[var(--color-dusty-rose)] mb-2">₹4,399</p>
                    <p className="text-sm text-gray-500">per month</p>
                  </div>
                  <a href="/contact" className="block w-full text-center py-3 bg-[var(--color-dusty-rose)] text-white rounded-lg hover:bg-[var(--color-muted-green)] transition-colors duration-300 font-semibold">
                    Enroll Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-choose" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Tunalismus for French?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the difference with our personalized approach to French language learning.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-[var(--color-dusty-rose)] text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  👨‍🏫
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Native French Trainers</h3>
                <p className="text-gray-600">Learn from certified French trainers with native-level proficiency and cultural insights.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-[var(--color-dusty-rose)] text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  🎯
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Personalized Learning</h3>
                <p className="text-gray-600">Customized curriculum based on your goals, learning style, and current proficiency level.</p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-[var(--color-dusty-rose)] text-white rounded-lg flex items-center justify-center text-xl mb-4">
                  🎥
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Live Online Classes</h3>
                <p className="text-gray-600">Interactive live sessions with real-time feedback and practice opportunities.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-[var(--color-muted-green)] to-[var(--color-dusty-rose)]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Learn French?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join thousands of students who have mastered French with Tunalismus. Start your journey today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="inline-flex items-center px-8 py-4 bg-white text-[var(--color-dusty-rose)] rounded-lg hover:bg-gray-100 transition-colors duration-300 font-semibold">
                Start Learning Now
              </a>
              <a href="/about" className="inline-flex items-center px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-[var(--color-dusty-rose)] transition-colors duration-300 font-semibold">
                Learn More About Us
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 