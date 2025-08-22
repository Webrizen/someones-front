import React from 'react';
import { Helmet } from 'react-helmet-async';

const VocabularyBuilders = () => {
  const vocabularyCategories = [
    {
      category: "Essential Daily Vocabulary",
      words: [
        {
          english: "Hello",
          spanish: "Hola",
          french: "Bonjour",
          german: "Hallo",
          context: "Greeting someone"
        },
        {
          english: "Thank you",
          spanish: "Gracias",
          french: "Merci",
          german: "Danke",
          context: "Expressing gratitude"
        },
        {
          english: "Please",
          spanish: "Por favor",
          french: "S'il vous plaît",
          german: "Bitte",
          context: "Making polite requests"
        },
        {
          english: "Goodbye",
          spanish: "Adiós",
          french: "Au revoir",
          german: "Auf Wiedersehen",
          context: "Saying farewell"
        }
      ]
    },
    {
      category: "Food & Dining",
      words: [
        {
          english: "Water",
          spanish: "Agua",
          french: "Eau",
          german: "Wasser",
          context: "Basic beverage"
        },
        {
          english: "Bread",
          spanish: "Pan",
          french: "Pain",
          german: "Brot",
          context: "Staple food"
        },
        {
          english: "Coffee",
          spanish: "Café",
          french: "Café",
          german: "Kaffee",
          context: "Popular drink"
        },
        {
          english: "Restaurant",
          spanish: "Restaurante",
          french: "Restaurant",
          german: "Restaurant",
          context: "Dining establishment"
        }
      ]
    },
    {
      category: "Travel & Transportation",
      words: [
        {
          english: "Airport",
          spanish: "Aeropuerto",
          french: "Aéroport",
          german: "Flughafen",
          context: "Air travel hub"
        },
        {
          english: "Hotel",
          spanish: "Hotel",
          french: "Hôtel",
          german: "Hotel",
          context: "Accommodation"
        },
        {
          english: "Train",
          spanish: "Tren",
          french: "Train",
          german: "Zug",
          context: "Rail transportation"
        },
        {
          english: "Passport",
          spanish: "Pasaporte",
          french: "Passeport",
          german: "Reisepass",
          context: "Travel document"
        }
      ]
    },
    {
      category: "Business & Professional",
      words: [
        {
          english: "Meeting",
          spanish: "Reunión",
          french: "Réunion",
          german: "Besprechung",
          context: "Business gathering"
        },
        {
          english: "Project",
          spanish: "Proyecto",
          french: "Projet",
          german: "Projekt",
          context: "Work assignment"
        },
        {
          english: "Client",
          spanish: "Cliente",
          french: "Client",
          german: "Kunde",
          context: "Business customer"
        },
        {
          english: "Deadline",
          spanish: "Fecha límite",
          french: "Date limite",
          german: "Frist",
          context: "Time constraint"
        }
      ]
    }
  ];

  const learningTechniques = [
    {
      title: "Flashcard Method",
      description: "Create flashcards with words on one side and translations on the other",
      steps: [
        "Write the word in your target language on one side",
        "Write the translation and context on the other side",
        "Review cards daily, starting with 10-15 new words",
        "Use spaced repetition: review at increasing intervals"
      ]
    },
    {
      title: "Context Learning",
      description: "Learn words in context rather than in isolation",
      steps: [
        "Learn words within sentences or phrases",
        "Create your own example sentences",
        "Use words in conversations immediately",
        "Connect words to personal experiences"
      ]
    },
    {
      title: "Word Association",
      description: "Create mental connections between new words and familiar concepts",
      steps: [
        "Find similarities with words you already know",
        "Create mental images or stories",
        "Use mnemonic devices",
        "Group related words together"
      ]
    },
    {
      title: "Active Usage",
      description: "Actively use new vocabulary in speaking and writing",
      steps: [
        "Practice speaking with native speakers",
        "Write daily journal entries using new words",
        "Participate in language exchange programs",
        "Use vocabulary in real-life situations"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Vocabulary Builders - Tunalismus</title>
        <meta name="description" content="Build your vocabulary with our comprehensive word lists and learning techniques for multiple languages." />
        <meta name="keywords" content="vocabulary builders, language vocabulary, word lists, vocabulary learning, language words" />
        <meta property="og:title" content="Vocabulary Builders - Tunalismus" />
        <meta property="og:description" content="Comprehensive vocabulary building resources for multiple languages." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://tunalismus.com/resources/vocabulary-builders" />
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
              Vocabulary Builders
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Expand your vocabulary with our comprehensive word lists and proven learning techniques. 
              Master essential words and phrases in multiple languages.
            </p>
          </div>
        </div>

        {/* Vocabulary Categories */}
        <div className="container mx-auto px-8 pb-16">
          {vocabularyCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                {category.category}
              </h2>
              
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {category.words.map((word, wordIndex) => (
                    <div key={wordIndex} className="bg-gray-50 p-6 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="text-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 mb-2">{word.english}</h3>
                        <p className="text-sm text-gray-600 mb-1">{word.context}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-gray-600">Spanish:</span>
                          <span className="text-sm text-gray-800">{word.spanish}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-gray-600">French:</span>
                          <span className="text-sm text-gray-800">{word.french}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm font-medium text-gray-600">German:</span>
                          <span className="text-sm text-gray-800">{word.german}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Learning Techniques */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Learning Techniques
            </h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              {learningTechniques.map((technique, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{technique.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{technique.description}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 mb-3">Steps:</h4>
                    <ol className="space-y-2">
                      {technique.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start space-x-3">
                          <span className="bg-[var(--color-muted-green)] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                            {stepIndex + 1}
                          </span>
                          <span className="text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Practice */}
          <div className="text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Practice Your Vocabulary
              </h2>
              <p className="text-gray-600 mb-6">
                Join our vocabulary-focused classes and practice with native speakers in real conversations.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-[var(--color-muted-green)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
              >
                Start Vocabulary Practice
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VocabularyBuilders; 