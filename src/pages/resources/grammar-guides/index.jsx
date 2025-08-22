import React from 'react';
import { Helmet } from 'react-helmet-async';

const GrammarGuides = () => {
  const grammarTopics = [
    {
      language: "English",
      topics: [
        {
          title: "Present Tenses",
          description: "Master the different present tense forms in English",
          rules: [
            "Present Simple: Used for habits, facts, and general truths",
            "Present Continuous: Used for actions happening now or temporary situations",
            "Present Perfect: Used for past actions with present relevance",
            "Present Perfect Continuous: Used for ongoing actions that started in the past"
          ]
        },
        {
          title: "Past Tenses",
          description: "Understanding past tense forms and their usage",
          rules: [
            "Past Simple: Used for completed actions in the past",
            "Past Continuous: Used for ongoing actions in the past",
            "Past Perfect: Used for actions completed before another past action",
            "Past Perfect Continuous: Used for ongoing actions before another past action"
          ]
        },
        {
          title: "Future Forms",
          description: "Different ways to express future actions and plans",
          rules: [
            "Will: Used for predictions and spontaneous decisions",
            "Going to: Used for planned future actions",
            "Present Continuous: Used for arranged future events",
            "Present Simple: Used for scheduled future events"
          ]
        }
      ]
    },
    {
      language: "Spanish",
      topics: [
        {
          title: "Verb Conjugations",
          description: "Essential verb conjugation patterns in Spanish",
          rules: [
            "Regular -ar verbs: hablar, estudiar, trabajar",
            "Regular -er verbs: comer, beber, aprender",
            "Regular -ir verbs: vivir, escribir, recibir",
            "Common irregular verbs: ser, estar, tener, hacer"
          ]
        },
        {
          title: "Gender and Articles",
          description: "Understanding noun gender and article usage",
          rules: [
            "Masculine nouns typically end in -o",
            "Feminine nouns typically end in -a",
            "Use 'el' for masculine singular, 'la' for feminine singular",
            "Use 'los' for masculine plural, 'las' for feminine plural"
          ]
        },
        {
          title: "Subjunctive Mood",
          description: "Using the subjunctive mood in Spanish",
          rules: [
            "Used after expressions of doubt, desire, or emotion",
            "Common triggers: querer que, esperar que, dudar que",
            "Regular subjunctive conjugations follow specific patterns",
            "Practice with common phrases and expressions"
          ]
        }
      ]
    },
    {
      language: "French",
      topics: [
        {
          title: "Verb Conjugations",
          description: "French verb conjugation patterns and rules",
          rules: [
            "Regular -er verbs: parler, étudier, travailler",
            "Regular -ir verbs: finir, choisir, réussir",
            "Regular -re verbs: vendre, attendre, répondre",
            "Common irregular verbs: être, avoir, aller, faire"
          ]
        },
        {
          title: "Gender and Articles",
          description: "French noun gender and article system",
          rules: [
            "Masculine nouns often end in consonants",
            "Feminine nouns often end in -e",
            "Use 'le' for masculine singular, 'la' for feminine singular",
            "Use 'les' for plural nouns (both genders)"
          ]
        },
        {
          title: "Past Tenses",
          description: "Understanding French past tense forms",
          rules: [
            "Passé Composé: Used for completed past actions",
            "Imparfait: Used for ongoing past actions or descriptions",
            "Plus-que-parfait: Used for actions before another past action",
            "Passé Simple: Used in formal writing and literature"
          ]
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Grammar Guides - Tunalismus</title>
        <meta name="description" content="Comprehensive grammar guides for English, Spanish, French and more. Learn essential grammar rules and improve your language skills." />
        <meta name="keywords" content="grammar guides, language grammar, English grammar, Spanish grammar, French grammar, grammar rules" />
        <meta property="og:title" content="Grammar Guides - Tunalismus" />
        <meta property="og:description" content="Comprehensive grammar guides for multiple languages." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://tunalismus.com/resources/grammar-guides" />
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
              Grammar Guides
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Master essential grammar rules and patterns for different languages. 
              Our comprehensive guides cover everything from basic concepts to advanced structures.
            </p>
          </div>
        </div>

        {/* Grammar Topics */}
        <div className="container mx-auto px-8 pb-16">
          {grammarTopics.map((language, langIndex) => (
            <div key={langIndex} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                {language.language} Grammar
              </h2>
              
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {language.topics.map((topic, topicIndex) => (
                  <div key={topicIndex} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <div className="text-4xl mb-4">📚</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{topic.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{topic.description}</p>
                    
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-800 mb-3">Key Rules:</h4>
                      <ul className="space-y-2">
                        {topic.rules.map((rule, ruleIndex) => (
                          <li key={ruleIndex} className="flex items-start space-x-2">
                            <span className="text-[var(--color-muted-green)] mt-1">•</span>
                            <span className="text-gray-700 text-sm">{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Practice Section */}
          <div className="mt-16 text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Practice Makes Perfect
              </h2>
              <p className="text-gray-600 mb-6">
                Join our grammar-focused classes and get personalized feedback on your language skills.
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

export default GrammarGuides; 