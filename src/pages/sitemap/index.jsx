import React from 'react';
import { Helmet } from 'react-helmet-async';

const Sitemap = () => {
  const siteStructure = [
    {
      title: "Main Pages",
      pages: [
        { name: "Home", url: "/", description: "Main landing page with fish animation and course overview" },
        { name: "About", url: "/about", description: "About Tunalismus and our mission" },
        { name: "Contact", url: "/contact", description: "Contact information and inquiry form" },
        { name: "Courses", url: "/courses", description: "Overview of all available language courses" },
        { name: "Community", url: "/community", description: "Language learning community features" },
        { name: "Blog", url: "/blog", description: "Language learning tips and articles" }
      ]
    },
    {
      title: "Educational Resources",
      pages: [
        { name: "Educational Resources Hub", url: "/resources", description: "Main resources landing page" },
        { name: "Language Learning Tips", url: "/resources/language-learning-tips", description: "Proven language learning strategies" },
        { name: "Grammar Guides", url: "/resources/grammar-guides", description: "Comprehensive grammar resources" },
        { name: "Pronunciation Practice", url: "/resources/pronunciation-practice", description: "Pronunciation exercises and tips" },
        { name: "Free Worksheets", url: "/resources/free-worksheets", description: "Downloadable practice materials" },
        { name: "Vocabulary Builders", url: "/resources/vocabulary-builders", description: "Vocabulary expansion tools" },
        { name: "Learning Community", url: "/resources/learning-community", description: "Community learning features" }
      ]
    },
    {
      title: "Course-Specific Pages",
      pages: [
        { name: "English Language", url: "/courses/english", description: "English language courses" },
        { name: "Spanish Language", url: "/courses/spanish", description: "Spanish language courses" },
        { name: "French Language", url: "/courses/french", description: "French language courses" },
        { name: "German Language", url: "/courses/german", description: "German language courses" },
        { name: "Business English", url: "/courses/business-english", description: "Business English courses" },
        { name: "IELTS Preparation", url: "/courses/ielts-preparation", description: "IELTS exam preparation" }
      ]
    },
    {
      title: "Blog & Resources",
      pages: [
        { name: "Grammar Guides Blog", url: "/blog/grammar-guides", description: "Blog posts about grammar" },
        { name: "Pronunciation Blog", url: "/blog/pronunciation", description: "Blog posts about pronunciation" }
      ]
    },
    {
      title: "Legal & Policy Pages",
      pages: [
        { name: "Privacy Policy", url: "/privacy", description: "Data protection and privacy information" },
        { name: "Terms of Service", url: "/terms", description: "Terms and conditions of use" },
        { name: "Refund Policy", url: "/refund", description: "Refund and cancellation policy" },
        { name: "Sitemap", url: "/sitemap", description: "Complete site structure" }
      ]
    },
    {
      title: "Special Pages",
      pages: [
        { name: "Success Stories", url: "/success-stories", description: "Student success stories and testimonials" },
        { name: "Teaching Method", url: "/teaching-method", description: "Our teaching methodology and approach" }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Sitemap - Tunalismus</title>
        <meta name="description" content="Complete sitemap of Tunalismus language learning platform. Find all pages, resources, and courses." />
        <meta name="keywords" content="sitemap, site structure, Tunalismus pages, language learning resources" />
        <meta property="og:title" content="Sitemap - Tunalismus" />
        <meta property="og:description" content="Complete sitemap of Tunalismus language learning platform." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/sitemap" />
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
              Sitemap
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Complete overview of all pages and sections on Tunalismus. 
              Find everything you need for your language learning journey.
            </p>
          </div>
        </div>

        {/* Sitemap Content */}
        <div className="container mx-auto px-8 pb-16">
          <div className="space-y-12">
            {siteStructure.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-4">
                  {section.title}
                </h2>
                
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {section.pages.map((page, pageIndex) => (
                    <div key={pageIndex} className="bg-gray-50 p-6 rounded-xl hover:bg-gray-100 transition-colors">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        <a 
                          href={page.url} 
                          className="hover:text-[var(--color-muted-green)] transition-colors"
                        >
                          {page.name}
                        </a>
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">{page.description}</p>
                      <a 
                        href={page.url}
                        className="inline-block bg-[var(--color-muted-green)] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[var(--color-muted-green)]/90 transition-colors"
                      >
                        Visit Page
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Navigation */}
          <div className="mt-16 text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Quick Navigation
              </h2>
              <p className="text-gray-600 mb-6">
                Popular destinations for language learners
              </p>
              <div className="grid grid-cols-2 gap-4">
                <a 
                  href="/courses" 
                  className="bg-[var(--color-muted-green)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
                >
                  Browse Courses
                </a>
                <a 
                  href="/resources" 
                  className="bg-[var(--color-soft-blue)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-soft-blue)]/90 transition-colors"
                >
                  Learning Resources
                </a>
                <a 
                  href="/community" 
                  className="bg-[var(--color-dusty-rose)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-dusty-rose)]/90 transition-colors"
                >
                  Join Community
                </a>
                <a 
                  href="/contact" 
                  className="bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sitemap; 