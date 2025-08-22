import React from 'react';
import { Helmet } from 'react-helmet-async';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Sama - Founder of Tunalismus | Language Learning Expert</title>
        <meta name="description" content="Meet Sama, the passionate founder of Tunalismus. Discover her unique teaching philosophy, human-centered approach, and commitment to transforming language learning through personalized, patient, and loving methods." />
        <meta name="keywords" content="Sama, Tunalismus founder, language learning expert, teaching philosophy, human-centered education, personalized learning, language academy" />
        <meta property="og:title" content="About Sama - Founder of Tunalismus | Language Learning Expert" />
        <meta property="og:description" content="Meet Sama, the passionate founder of Tunalismus. Discover her unique teaching philosophy and human-centered approach to language learning." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/about" />
        <link rel="canonical" href="https://tunalismus.com/about" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">About Sama</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              The passionate founder behind Tunalismus, dedicated to transforming language learning through human connection and personalized teaching methods.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            
            {/* Founder Story */}
            <section className="mb-16">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">The Story Behind Tunalismus</h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Sama's journey into language education began with a simple realization: traditional language learning methods were missing the human element that makes learning truly effective and lasting.
                  </p>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    After years of teaching and observing students struggle with conventional approaches, Sama developed a revolutionary method that puts human connection at the center of language learning. This philosophy became the foundation of Tunalismus.
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Today, Tunalismus stands as a testament to her vision - a place where students don't just learn languages, they develop meaningful connections with their teachers and fellow learners.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <span className="text-white text-4xl font-bold">S</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Sama</h3>
                    <p className="text-gray-600">Founder & Lead Educator</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Teaching Philosophy */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Teaching Philosophy</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Learn with Love</h3>
                  <p className="text-gray-600">
                    We believe that learning happens best in an environment of love, patience, and understanding. Every student is unique, and we celebrate their individual journey.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Human-Centered Approach</h3>
                  <p className="text-gray-600">
                    Our teaching methods focus on building real connections between students and teachers, creating a supportive community where everyone thrives.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Lifelong Learning</h3>
                  <p className="text-gray-600">
                    We don't just teach languages; we inspire a love for learning that lasts a lifetime, creating connections that extend far beyond the classroom.
                  </p>
                </div>
              </div>
            </section>

            {/* Mission & Vision */}
            <section className="mb-16">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To transform language learning by creating meaningful human connections, fostering a supportive community, and empowering students to achieve their language goals through personalized, patient, and loving teaching methods.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
                  <p className="text-gray-700 leading-relaxed">
                    To become the world's most trusted language learning platform, known for our human-centered approach, exceptional teaching quality, and the lasting relationships we build with our students.
                  </p>
                </div>
              </div>
            </section>

            {/* Values */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Core Values</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Authenticity</h4>
                    <p className="text-gray-600">We believe in being genuine, honest, and transparent in all our interactions with students.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Empathy</h4>
                    <p className="text-gray-600">We understand and share the feelings of our students, creating a supportive learning environment.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Excellence</h4>
                    <p className="text-gray-600">We strive for the highest quality in our teaching methods and student outcomes.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">Community</h4>
                    <p className="text-gray-600">We foster a sense of belonging and connection among all our students and teachers.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
              <h2 className="text-3xl font-bold mb-4">Ready to Start Your Language Journey?</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of students who have transformed their language skills with our human-centered approach.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/courses" 
                  className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  Explore Courses
                </a>
                <a 
                  href="/contact" 
                  className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage; 