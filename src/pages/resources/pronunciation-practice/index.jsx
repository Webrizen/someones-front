import React from 'react';
import { Helmet } from 'react-helmet-async';

const PronunciationPractice = () => {
  const pronunciationExercises = [
    {
      language: "English",
      exercises: [
        {
          title: "Vowel Sounds",
          description: "Master the different vowel sounds in English",
          examples: [
            { word: "sheep", sound: "/ʃiːp/", note: "Long 'ee' sound" },
            { word: "ship", sound: "/ʃɪp/", note: "Short 'i' sound" },
            { word: "cat", sound: "/kæt/", note: "Short 'a' sound" },
            { word: "car", sound: "/kɑː/", note: "Long 'a' sound" }
          ],
          tips: [
            "Practice minimal pairs (sheep vs ship)",
            "Use a mirror to watch your mouth shape",
            "Record yourself and compare with native speakers",
            "Focus on mouth position and tongue placement"
          ]
        },
        {
          title: "Consonant Sounds",
          description: "Perfect your consonant pronunciation",
          examples: [
            { word: "think", sound: "/θɪŋk/", note: "Voiceless 'th' sound" },
            { word: "this", sound: "/ðɪs/", note: "Voiced 'th' sound" },
            { word: "ship", sound: "/ʃɪp/", note: "Sh sound" },
            { word: "measure", sound: "/ˈmeʒər/", note: "Zh sound" }
          ],
          tips: [
            "Practice tongue twisters",
            "Focus on aspiration in p, t, k sounds",
            "Learn the difference between voiced and voiceless sounds",
            "Practice linking sounds between words"
          ]
        },
        {
          title: "Stress and Intonation",
          description: "Learn word stress and sentence intonation patterns",
          examples: [
            { word: "REcord (noun)", sound: "/ˈrekɔːd/", note: "Stress on first syllable" },
            { word: "reCORD (verb)", sound: "/rɪˈkɔːd/", note: "Stress on second syllable" },
            { word: "I'm going to the store", sound: "Rising intonation", note: "Question intonation" },
            { word: "I'm going to the store.", sound: "Falling intonation", note: "Statement intonation" }
          ],
          tips: [
            "Practice stress patterns in multi-syllable words",
            "Learn rising and falling intonation patterns",
            "Use stress to emphasize important words",
            "Practice rhythm and timing"
          ]
        }
      ]
    },
    {
      language: "Spanish",
      exercises: [
        {
          title: "Rolling R Sound",
          description: "Master the distinctive Spanish rolling 'r' sound",
          examples: [
            { word: "perro", sound: "/ˈpero/", note: "Double 'r' - strong roll" },
            { word: "pero", sound: "/ˈpeɾo/", note: "Single 'r' - light tap" },
            { word: "carro", sound: "/ˈkaro/", note: "Car - strong roll" },
            { word: "cara", sound: "/ˈkaɾa/", note: "Face - light tap" }
          ],
          tips: [
            "Practice with 'butter' in English as a starting point",
            "Place tongue behind upper teeth",
            "Blow air while vibrating tongue",
            "Start with single 'r' before double 'rr'"
          ]
        },
        {
          title: "Vowel Sounds",
          description: "Spanish has five pure vowel sounds",
          examples: [
            { word: "casa", sound: "/ˈkasa/", note: "A as in 'father'" },
            { word: "mesa", sound: "/ˈmesa/", note: "E as in 'bed'" },
            { word: "vida", sound: "/ˈbiða/", note: "I as in 'see'" },
            { word: "copa", sound: "/ˈkopa/", note: "O as in 'go'" },
            { word: "luna", sound: "/ˈluna/", note: "U as in 'boot'" }
          ],
          tips: [
            "Keep vowels pure - no diphthongs",
            "Each vowel has only one sound",
            "Practice vowel combinations",
            "Focus on clear, crisp vowel sounds"
          ]
        }
      ]
    },
    {
      language: "French",
      exercises: [
        {
          title: "Nasal Vowels",
          description: "Master French nasal vowel sounds",
          examples: [
            { word: "bon", sound: "/bɔ̃/", note: "Nasal 'o' sound" },
            { word: "pain", sound: "/pɛ̃/", note: "Nasal 'e' sound" },
            { word: "vin", sound: "/vɛ̃/", note: "Nasal 'i' sound" },
            { word: "un", sound: "/œ̃/", note: "Nasal 'u' sound" }
          ],
          tips: [
            "Air flows through nose and mouth",
            "Practice with 'ng' sound in English",
            "Keep mouth slightly open",
            "Feel vibration in nasal cavity"
          ]
        },
        {
          title: "Silent Letters",
          description: "Understanding French silent letter patterns",
          examples: [
            { word: "paris", sound: "/paʁi/", note: "Silent 's' at end" },
            { word: "beaucoup", sound: "/boku/", note: "Silent 'p' at end" },
            { word: "fils", sound: "/fis/", note: "Silent 'l'" },
            { word: "temps", sound: "/tɑ̃/", note: "Silent 'p' and 's'" }
          ],
          tips: [
            "Learn common silent letter patterns",
            "Focus on final consonants",
            "Practice liaison (linking sounds)",
            "Listen to native speakers carefully"
          ]
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Pronunciation Practice - Tunalismus</title>
        <meta name="description" content="Improve your pronunciation with our comprehensive practice exercises for English, Spanish, French and more languages." />
        <meta name="keywords" content="pronunciation practice, language pronunciation, English pronunciation, Spanish pronunciation, French pronunciation, pronunciation exercises" />
        <meta property="og:title" content="Pronunciation Practice - Tunalismus" />
        <meta property="og:description" content="Comprehensive pronunciation practice exercises for multiple languages." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://tunalismus.com/resources/pronunciation-practice" />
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
              Pronunciation Practice
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Master the sounds of different languages with our comprehensive pronunciation exercises. 
              Practice with audio examples and expert tips.
            </p>
          </div>
        </div>

        {/* Pronunciation Exercises */}
        <div className="container mx-auto px-8 pb-16">
          {pronunciationExercises.map((language, langIndex) => (
            <div key={langIndex} className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
                {language.language} Pronunciation
              </h2>
              
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {language.exercises.map((exercise, exerciseIndex) => (
                  <div key={exerciseIndex} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <div className="text-4xl mb-4">🎤</div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{exercise.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{exercise.description}</p>
                    
                    {/* Examples */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Examples:</h4>
                      <div className="space-y-2">
                        {exercise.examples.map((example, exampleIndex) => (
                          <div key={exampleIndex} className="bg-gray-50 p-3 rounded-lg">
                            <div className="font-medium text-gray-800">{example.word}</div>
                            <div className="text-sm text-gray-600 font-mono">{example.sound}</div>
                            <div className="text-xs text-gray-500">{example.note}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tips */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Practice Tips:</h4>
                      <ul className="space-y-2">
                        {exercise.tips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="flex items-start space-x-2">
                            <span className="text-[var(--color-muted-green)] mt-1">•</span>
                            <span className="text-gray-700 text-sm">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Practice Tools */}
          <div className="mt-16 text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Practice with Native Speakers
              </h2>
              <p className="text-gray-600 mb-6">
                Get personalized pronunciation feedback from our expert instructors in live classes.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-[var(--color-muted-green)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
              >
                Book a Pronunciation Session
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PronunciationPractice; 