import React from 'react';
import { Helmet } from 'react-helmet-async';

const FreeWorksheets = () => {
  const worksheets = [
    {
      category: "Beginner Level",
      worksheets: [
        {
          title: "Basic Vocabulary - Colors & Numbers",
          description: "Learn essential colors and numbers in multiple languages",
          languages: ["English", "Spanish", "French"],
          difficulty: "Beginner",
          downloadUrl: "#",
          preview: "Color matching exercises, number writing practice, and vocabulary games"
        },
        {
          title: "Greetings & Introductions",
          description: "Practice common greetings and self-introduction phrases",
          languages: ["English", "Spanish", "French", "German"],
          difficulty: "Beginner",
          downloadUrl: "#",
          preview: "Dialog practice, role-playing scenarios, and cultural notes"
        },
        {
          title: "Family Members",
          description: "Learn family vocabulary and relationships",
          languages: ["English", "Spanish", "French"],
          difficulty: "Beginner",
          downloadUrl: "#",
          preview: "Family tree exercises, relationship matching, and conversation practice"
        }
      ]
    },
    {
      category: "Intermediate Level",
      worksheets: [
        {
          title: "Daily Routines",
          description: "Practice describing daily activities and schedules",
          languages: ["English", "Spanish", "French"],
          difficulty: "Intermediate",
          downloadUrl: "#",
          preview: "Schedule creation, time expressions, and verb conjugation practice"
        },
        {
          title: "Food & Dining",
          description: "Learn restaurant vocabulary and ordering phrases",
          languages: ["English", "Spanish", "French", "Italian"],
          difficulty: "Intermediate",
          downloadUrl: "#",
          preview: "Menu reading, ordering dialogues, and cultural dining etiquette"
        },
        {
          title: "Travel & Transportation",
          description: "Essential vocabulary for traveling and getting around",
          languages: ["English", "Spanish", "French", "German"],
          difficulty: "Intermediate",
          downloadUrl: "#",
          preview: "Transportation vocabulary, booking dialogues, and travel scenarios"
        }
      ]
    },
    {
      category: "Advanced Level",
      worksheets: [
        {
          title: "Business Communication",
          description: "Professional vocabulary and business conversation skills",
          languages: ["English", "Spanish", "French"],
          difficulty: "Advanced",
          downloadUrl: "#",
          preview: "Meeting vocabulary, email writing, and presentation phrases"
        },
        {
          title: "Academic Writing",
          description: "Essay structure and academic vocabulary",
          languages: ["English", "Spanish", "French"],
          difficulty: "Advanced",
          downloadUrl: "#",
          preview: "Essay templates, argumentative writing, and research vocabulary"
        },
        {
          title: "Idioms & Expressions",
          description: "Learn common idioms and cultural expressions",
          languages: ["English", "Spanish", "French"],
          difficulty: "Advanced",
          downloadUrl: "#",
          preview: "Idiom matching, context exercises, and cultural explanations"
        }
      ]
    }
  ];

  const grammarWorksheets = [
    {
      title: "Present Tense Practice",
      description: "Comprehensive exercises for present tense forms",
      languages: ["English", "Spanish", "French"],
      difficulty: "All Levels",
      downloadUrl: "#"
    },
    {
      title: "Past Tense Mastery",
      description: "Practice past tense forms and usage",
      languages: ["English", "Spanish", "French"],
      difficulty: "Intermediate+",
      downloadUrl: "#"
    },
    {
      title: "Future Forms",
      description: "Learn different ways to express future actions",
      languages: ["English", "Spanish", "French"],
      difficulty: "Intermediate+",
      downloadUrl: "#"
    },
    {
      title: "Conditional Sentences",
      description: "Practice if-clauses and conditional structures",
      languages: ["English", "Spanish", "French"],
      difficulty: "Advanced",
      downloadUrl: "#"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Free Worksheets - Tunalismus</title>
        <meta name="description" content="Download free language learning worksheets for all levels. Practice vocabulary, grammar, and conversation skills with our comprehensive exercises." />
        <meta name="keywords" content="free worksheets, language worksheets, language exercises, vocabulary worksheets, grammar worksheets, language practice" />
        <meta property="og:title" content="Free Worksheets - Tunalismus" />
        <meta property="og:description" content="Free downloadable language learning worksheets and exercises." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://tunalismus.com/resources/free-worksheets" />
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
              Free Worksheets
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Download free language learning worksheets and exercises for all levels. 
              Practice vocabulary, grammar, and conversation skills at your own pace.
            </p>
          </div>
        </div>

        {/* Worksheets by Level */}
        <div className="container mx-auto px-8 pb-16">
          {worksheets.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                {category.category}
              </h2>
              
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {category.worksheets.map((worksheet, worksheetIndex) => (
                  <div key={worksheetIndex} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <div className="text-4xl mb-4">📝</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{worksheet.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{worksheet.description}</p>
                    
                    {/* Languages */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Languages:</h4>
                      <div className="flex flex-wrap gap-2">
                        {worksheet.languages.map((language, langIndex) => (
                          <span key={langIndex} className="bg-[var(--color-muted-green)]/20 text-[var(--color-muted-green)] px-3 py-1 rounded-full text-sm font-medium">
                            {language}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Difficulty */}
                    <div className="mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        worksheet.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                        worksheet.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {worksheet.difficulty}
                      </span>
                    </div>

                    {/* Preview */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-2">Includes:</h4>
                      <p className="text-gray-600 text-sm">{worksheet.preview}</p>
                    </div>

                    {/* Download Button */}
                    <a 
                      href={worksheet.downloadUrl}
                      className="inline-block w-full bg-[var(--color-muted-green)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors text-center"
                    >
                      Download Worksheet
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Grammar Worksheets */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Grammar Worksheets
            </h2>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {grammarWorksheets.map((worksheet, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="text-3xl mb-3">📚</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{worksheet.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{worksheet.description}</p>
                  
                  <div className="mb-4">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {worksheet.difficulty}
                    </span>
                  </div>

                  <a 
                    href={worksheet.downloadUrl}
                    className="inline-block w-full bg-[var(--color-soft-blue)] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[var(--color-soft-blue)]/90 transition-colors text-center text-sm"
                  >
                    Download
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Need More Practice?
              </h2>
              <p className="text-gray-600 mb-6">
                Join our structured courses for comprehensive language learning with expert guidance.
              </p>
              <a 
                href="/courses" 
                className="inline-block bg-[var(--color-muted-green)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
              >
                Explore Our Courses
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreeWorksheets; 