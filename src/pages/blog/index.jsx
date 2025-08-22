import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Language Learning Tips & Resources - Tunalismus Blog</title>
        <meta name="description" content="Discover expert language learning tips, strategies, and resources. Improve your language skills with our comprehensive guides and advice." />
        <meta name="keywords" content="language learning tips, language learning strategies, language resources, Tunalismus blog" />
        <link rel="canonical" href="https://tunalismus.com/blog" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Language Learning Tips & Resources - Tunalismus Blog" />
        <meta property="og:description" content="Discover expert language learning tips and strategies." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/blog" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Language Learning Tips & Resources - Tunalismus Blog" />
        <meta name="twitter:description" content="Discover expert language learning tips and strategies." />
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
                  📚 Language Learning Blog
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Language Learning
                <span className="text-[var(--color-dusty-rose)]"> Tips & Resources</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Discover expert strategies, proven techniques, and valuable resources to accelerate your language learning journey. From beginners to advanced learners, find everything you need to succeed.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Featured Articles
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our most popular and helpful language learning guides
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Article 1 */}
              <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-8">
                  <div className="mb-4">
                    <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      Beginner
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    10 Essential Tips for Language Learning Beginners
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Start your language learning journey on the right foot with these proven strategies that work for everyone.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">5 min read</span>
                    <a href="#" className="text-[var(--color-dusty-rose)] hover:text-[var(--color-muted-green)] font-medium">
                      Read More →
                    </a>
                  </div>
                </div>
              </article>

              {/* Article 2 */}
              <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-8">
                  <div className="mb-4">
                    <span className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Intermediate
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    How to Build a Daily Language Learning Routine
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Create a sustainable daily routine that fits your lifestyle and accelerates your progress.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">7 min read</span>
                    <a href="#" className="text-[var(--color-dusty-rose)] hover:text-[var(--color-muted-green)] font-medium">
                      Read More →
                    </a>
                  </div>
                </div>
              </article>

              {/* Article 3 */}
              <article className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="p-8">
                  <div className="mb-4">
                    <span className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                      Advanced
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Overcoming the Intermediate Plateau
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Break through the frustrating intermediate plateau with these advanced techniques.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">8 min read</span>
                    <a href="#" className="text-[var(--color-dusty-rose)] hover:text-[var(--color-muted-green)] font-medium">
                      Read More →
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Learning Categories */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Learning Categories
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Explore our comprehensive guides organized by learning areas
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <a href="/blog/grammar-guides" className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center text-xl mb-4 group-hover:bg-[var(--color-dusty-rose)] transition-colors duration-300">
                  📖
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Grammar Guides</h3>
                <p className="text-gray-600 text-sm">Master grammar rules and structures</p>
              </a>

              <a href="/blog/pronunciation" className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-12 h-12 bg-green-500 text-white rounded-lg flex items-center justify-center text-xl mb-4 group-hover:bg-[var(--color-dusty-rose)] transition-colors duration-300">
                  🎤
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Pronunciation</h3>
                <p className="text-gray-600 text-sm">Perfect your speaking skills</p>
              </a>

              <a href="/resources/free-worksheets" className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-12 h-12 bg-purple-500 text-white rounded-lg flex items-center justify-center text-xl mb-4 group-hover:bg-[var(--color-dusty-rose)] transition-colors duration-300">
                  📝
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Practice Worksheets</h3>
                <p className="text-gray-600 text-sm">Free downloadable exercises</p>
              </a>

              <a href="/resources/vocabulary-builders" className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-12 h-12 bg-orange-500 text-white rounded-lg flex items-center justify-center text-xl mb-4 group-hover:bg-[var(--color-dusty-rose)] transition-colors duration-300">
                  📚
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Vocabulary</h3>
                <p className="text-gray-600 text-sm">Expand your word bank</p>
              </a>
            </div>
          </div>
        </section>

        {/* Latest Articles */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest Articles
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Fresh insights and tips for language learners
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Latest Article 1 */}
              <article className="bg-gray-50 rounded-xl p-8">
                <div className="mb-4">
                  <span className="inline-flex items-center px-3 py-1 bg-[var(--color-dusty-rose)] bg-opacity-10 text-[var(--color-dusty-rose)] rounded-full text-sm font-medium">
                    New
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  The Power of Immersion: Learning Languages Through Culture
                </h3>
                <p className="text-gray-600 mb-4">
                  Discover how cultural immersion can dramatically accelerate your language learning and make it more meaningful.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">December 15, 2024</span>
                  <a href="#" className="text-[var(--color-dusty-rose)] hover:text-[var(--color-muted-green)] font-medium">
                    Read More →
                  </a>
                </div>
              </article>

              {/* Latest Article 2 */}
              <article className="bg-gray-50 rounded-xl p-8">
                <div className="mb-4">
                  <span className="inline-flex items-center px-3 py-1 bg-[var(--color-dusty-rose)] bg-opacity-10 text-[var(--color-dusty-rose)] rounded-full text-sm font-medium">
                    New
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Technology in Language Learning: Best Apps and Tools
                </h3>
                <p className="text-gray-600 mb-4">
                  Explore the most effective apps and digital tools that can complement your language learning journey.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">December 12, 2024</span>
                  <a href="#" className="text-[var(--color-dusty-rose)] hover:text-[var(--color-muted-green)] font-medium">
                    Read More →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-gradient-to-r from-[var(--color-muted-green)] to-[var(--color-dusty-rose)]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Stay Updated with Language Learning Tips
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Get weekly language learning tips, resources, and motivation delivered to your inbox.
            </p>
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-opacity-50"
                />
                <button className="px-8 py-3 bg-white text-[var(--color-dusty-rose)] rounded-lg hover:bg-gray-100 transition-colors duration-300 font-semibold">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
} 