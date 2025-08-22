import React from 'react';
import { Helmet } from 'react-helmet-async';

const EducationalResources = () => {
  const resourceCategories = [
    {
      title: "Learning Tips & Strategies",
      description: "Master proven language learning techniques and strategies",
      icon: "🎯",
      link: "/resources/language-learning-tips",
      features: [
        "Daily immersion techniques",
        "Memory retention strategies",
        "Study schedule optimization",
        "Motivation and consistency tips"
      ]
    },
    {
      title: "Grammar Guides",
      description: "Comprehensive grammar resources for multiple languages",
      icon: "📚",
      link: "/resources/grammar-guides",
      features: [
        "English, Spanish, French grammar",
        "Verb conjugation patterns",
        "Tense explanations",
        "Practice exercises"
      ]
    },
    {
      title: "Pronunciation Practice",
      description: "Improve your speaking skills with pronunciation exercises",
      icon: "🎤",
      link: "/resources/pronunciation-practice",
      features: [
        "Vowel and consonant sounds",
        "Stress and intonation",
        "Language-specific tips",
        "Audio examples"
      ]
    },
    {
      title: "Free Worksheets",
      description: "Downloadable practice materials for all levels",
      icon: "📝",
      link: "/resources/free-worksheets",
      features: [
        "Beginner to advanced levels",
        "Vocabulary exercises",
        "Grammar practice",
        "Multiple languages"
      ]
    },
    {
      title: "Vocabulary Builders",
      description: "Expand your vocabulary with word lists and techniques",
      icon: "📖",
      link: "/resources/vocabulary-builders",
      features: [
        "Essential daily vocabulary",
        "Learning techniques",
        "Context-based learning",
        "Multi-language support"
      ]
    },
    {
      title: "Learning Community",
      description: "Connect with fellow learners and native speakers",
      icon: "👥",
      link: "/resources/learning-community",
      features: [
        "Language exchange partners",
        "Study groups",
        "Discussion forums",
        "Virtual events"
      ]
    }
  ];

  const featuredResources = [
    {
      title: "Complete Beginner's Guide",
      description: "Everything you need to start your language learning journey",
      type: "Guide",
      level: "Beginner",
      languages: ["All Languages"],
      estimatedTime: "30 min read"
    },
    {
      title: "Advanced Conversation Practice",
      description: "Take your speaking skills to the next level",
      type: "Practice",
      level: "Advanced",
      languages: ["English", "Spanish", "French"],
      estimatedTime: "45 min practice"
    },
    {
      title: "Business Language Essentials",
      description: "Professional vocabulary and communication skills",
      type: "Specialized",
      level: "Intermediate+",
      languages: ["English", "Spanish", "French"],
      estimatedTime: "60 min course"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Educational Resources - Tunalismus</title>
        <meta name="description" content="Comprehensive educational resources for language learning. Access tips, guides, worksheets, and community support to accelerate your language journey." />
        <meta name="keywords" content="educational resources, language learning resources, language tips, grammar guides, pronunciation practice, vocabulary builders" />
        <meta property="og:title" content="Educational Resources - Tunalismus" />
        <meta property="og:description" content="Comprehensive educational resources for language learning." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/resources" />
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
              Educational Resources
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Your comprehensive hub for language learning resources. From beginner tips to advanced techniques, 
              find everything you need to accelerate your language learning journey.
            </p>
          </div>
        </div>

        {/* Resource Categories */}
        <div className="container mx-auto px-8 pb-16">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Resource Categories
            </h2>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {resourceCategories.map((category, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{category.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{category.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <h4 className="font-semibold text-gray-800 mb-3">Includes:</h4>
                    <ul className="space-y-2">
                      {category.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-2">
                          <span className="text-[var(--color-muted-green)] mt-1">•</span>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a 
                    href={category.link}
                    className="inline-block w-full bg-[var(--color-muted-green)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors text-center"
                  >
                    Explore {category.title}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Resources */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Featured Resources
            </h2>
            
            <div className="grid gap-8 md:grid-cols-3">
              {featuredResources.map((resource, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      resource.type === 'Guide' ? 'bg-blue-100 text-blue-800' :
                      resource.type === 'Practice' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {resource.type}
                    </span>
                    <span className="text-sm text-gray-500">{resource.estimatedTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{resource.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Level:</span>
                      <span className="text-gray-800 font-medium">{resource.level}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Languages:</span>
                      <span className="text-gray-800 font-medium">{resource.languages.join(', ')}</span>
                    </div>
                  </div>

                  <a 
                    href="#" 
                    className="inline-block w-full bg-[var(--color-soft-blue)] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[var(--color-soft-blue)]/90 transition-colors text-center text-sm"
                  >
                    Access Resource
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Learning Path */}
          <div className="text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Start Your Learning Journey
              </h2>
              <p className="text-gray-600 mb-6">
                Choose your path and begin your language learning adventure with our structured resources.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/resources/language-learning-tips" 
                  className="inline-block bg-[var(--color-muted-green)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
                >
                  Start with Tips
                </a>
                <a 
                  href="/courses" 
                  className="inline-block bg-[var(--color-soft-blue)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-soft-blue)]/90 transition-colors"
                >
                  Explore Courses
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EducationalResources; 