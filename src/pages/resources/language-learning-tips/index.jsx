import React from 'react';
import { Helmet } from 'react-helmet-async';

const LanguageLearningTips = () => {
  const tips = [
    {
      title: "Immerse Yourself Daily",
      description: "Spend at least 30 minutes daily listening to, speaking, reading, or writing in your target language.",
      tips: [
        "Listen to podcasts in your target language",
        "Watch movies with subtitles",
        "Read news articles or books",
        "Practice speaking with native speakers"
      ]
    },
    {
      title: "Use Spaced Repetition",
      description: "Review vocabulary and grammar concepts at increasing intervals to strengthen memory retention.",
      tips: [
        "Use flashcards with spaced repetition apps",
        "Review new words after 1 day, 3 days, 1 week",
        "Practice grammar rules regularly",
        "Test yourself periodically"
      ]
    },
    {
      title: "Focus on High-Frequency Words",
      description: "Learn the most commonly used words first - they make up 80% of everyday conversation.",
      tips: [
        "Start with the 1000 most common words",
        "Learn words in context, not isolation",
        "Practice using them in sentences",
        "Build vocabulary systematically"
      ]
    },
    {
      title: "Practice Active Listening",
      description: "Don't just hear the language - actively listen and try to understand the meaning.",
      tips: [
        "Listen for key words and phrases",
        "Pay attention to intonation and stress",
        "Practice shadowing (repeat what you hear)",
        "Use audio with transcripts"
      ]
    },
    {
      title: "Make Mistakes and Learn",
      description: "Don't be afraid to make mistakes - they're essential for learning and improvement.",
      tips: [
        "Speak even if you're not perfect",
        "Learn from your errors",
        "Ask for correction from native speakers",
        "Keep a journal of common mistakes"
      ]
    },
    {
      title: "Use Technology Wisely",
      description: "Leverage language learning apps and tools to supplement your studies.",
      tips: [
        "Use language exchange apps",
        "Try speech recognition tools",
        "Use translation apps for quick help",
        "Join online language communities"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Language Learning Tips - Tunalismus</title>
        <meta name="description" content="Discover proven language learning strategies and tips to accelerate your language learning journey. Expert advice from Tunalismus language academy." />
        <meta name="keywords" content="language learning tips, language study strategies, language learning techniques, language learning advice" />
        <meta property="og:title" content="Language Learning Tips - Tunalismus" />
        <meta property="og:description" content="Proven strategies and tips to accelerate your language learning journey." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://tunalismus.com/resources/language-learning-tips" />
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
              Language Learning Tips
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Discover proven strategies and techniques to accelerate your language learning journey. 
              These tips are based on years of experience and research in language education.
            </p>
          </div>
        </div>

        {/* Tips Section */}
        <div className="container mx-auto px-8 pb-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tips.map((tip, index) => (
              <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{tip.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{tip.description}</p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800 mb-3">Practical Tips:</h4>
                  <ul className="space-y-2">
                    {tip.tips.map((item, tipIndex) => (
                      <li key={tipIndex} className="flex items-start space-x-2">
                        <span className="text-[var(--color-muted-green)] mt-1">•</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Ready to Apply These Tips?
              </h2>
              <p className="text-gray-600 mb-6">
                Join our language learning community and get personalized guidance from expert instructors.
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-[var(--color-muted-green)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
              >
                Start Your Language Journey
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LanguageLearningTips; 