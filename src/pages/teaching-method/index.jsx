import React from 'react';
import { Helmet } from 'react-helmet-async';

const TeachingMethodPage = () => {
  return (
    <>
      <Helmet>
        <title>Teaching Method - Human-Centered Language Learning | Tunalismus</title>
        <meta name="description" content="Discover Tunalismus's revolutionary human-centered teaching method. Learn how our personalized, patient, and loving approach transforms language learning through meaningful connections and real conversations." />
        <meta name="keywords" content="teaching method, human-centered learning, language learning approach, personalized education, conversational learning, language teaching philosophy" />
        <meta property="og:title" content="Teaching Method - Human-Centered Language Learning | Tunalismus" />
        <meta property="og:description" content="Discover Tunalismus's revolutionary human-centered teaching method that transforms language learning through meaningful connections." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/teaching-method" />
        <link rel="canonical" href="https://tunalismus.com/teaching-method" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Teaching Method</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              A revolutionary approach that puts human connection at the heart of language learning, creating lasting relationships and genuine fluency.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            
            {/* Introduction */}
            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Why Our Method Works</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Traditional language learning often focuses on memorization and grammar rules, leaving students feeling disconnected and unmotivated. Our human-centered approach changes everything by making learning personal, meaningful, and enjoyable.
                </p>
              </div>
            </section>

            {/* Core Principles */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Core Principles</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Personal Connection</h3>
                  <p className="text-gray-600">
                    Every student is unique. We take the time to understand your goals, learning style, and personal interests to create a truly personalized learning experience.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Conversation-First</h3>
                  <p className="text-gray-600">
                    We believe in learning through real conversations. From day one, you'll be speaking and listening, building confidence and fluency naturally.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Emotional Support</h3>
                  <p className="text-gray-600">
                    Learning a new language can be challenging. Our teachers provide emotional support, patience, and encouragement every step of the way.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Progress Tracking</h3>
                  <p className="text-gray-600">
                    We celebrate every milestone and provide clear feedback on your progress, helping you stay motivated and focused on your goals.
                  </p>
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">How Our Method Works</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Initial Assessment & Goal Setting</h3>
                    <p className="text-gray-600 leading-relaxed">
                      We begin by understanding your current level, learning goals, and personal interests. This helps us create a customized learning plan that's perfect for you.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Personalized Learning Sessions</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Each session is tailored to your needs, incorporating topics and activities that interest you. We focus on real-world conversations and practical language use.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Continuous Support & Feedback</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Our teachers provide ongoing support, encouragement, and constructive feedback. We celebrate your progress and help you overcome challenges.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">Community Integration</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Join our supportive community of learners. Practice with peers, share experiences, and build lasting friendships while improving your language skills.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Benefits */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Benefits of Our Method</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Faster Progress</h4>
                  <p className="text-gray-600">Learn more effectively with personalized attention and targeted practice.</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Increased Confidence</h4>
                  <p className="text-gray-600">Build confidence through supportive relationships and positive reinforcement.</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Lasting Relationships</h4>
                  <p className="text-gray-600">Form meaningful connections with teachers and fellow learners.</p>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">What Our Students Say</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-blue-600 font-bold">M</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Maria S.</h4>
                      <p className="text-gray-600 text-sm">Spanish Student</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "The personal connection with my teacher made all the difference. I felt supported and encouraged throughout my learning journey."
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-purple-600 font-bold">A</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Ahmed K.</h4>
                      <p className="text-gray-600 text-sm">English Student</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "Learning through real conversations helped me gain confidence quickly. The method is truly revolutionary."
                  </p>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">Experience Our Method Today</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of students who have transformed their language skills with our human-centered approach.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/courses" 
                  className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Start Learning
                </a>
                <a 
                  href="/contact" 
                  className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                >
                  Talk to Us
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeachingMethodPage; 