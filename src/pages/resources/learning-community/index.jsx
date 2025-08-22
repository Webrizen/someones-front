import React from 'react';
import { Helmet } from 'react-helmet-async';

const LearningCommunity = () => {
  const communityFeatures = [
    {
      title: "Language Exchange Partners",
      description: "Connect with native speakers and practice your target language",
      features: [
        "Find conversation partners for your target language",
        "Practice speaking with native speakers",
        "Help others learn your native language",
        "Cultural exchange and friendship building"
      ],
      icon: "🤝"
    },
    {
      title: "Study Groups",
      description: "Join study groups with learners at your level",
      features: [
        "Group study sessions for specific languages",
        "Homework help and peer support",
        "Motivation and accountability partners",
        "Shared learning resources and tips"
      ],
      icon: "👥"
    },
    {
      title: "Discussion Forums",
      description: "Ask questions and share experiences with the community",
      features: [
        "Grammar and vocabulary questions",
        "Cultural discussions and insights",
        "Learning tips and strategies",
        "Success stories and motivation"
      ],
      icon: "💬"
    },
    {
      title: "Virtual Events",
      description: "Participate in online language learning events",
      features: [
        "Weekly conversation practice sessions",
        "Cultural workshops and presentations",
        "Language learning webinars",
        "Virtual meetups and networking"
      ],
      icon: "🎉"
    }
  ];

  const successStories = [
    {
      name: "Maria Santos",
      language: "English",
      story: "I started learning English 6 months ago and through the community, I found amazing conversation partners. Now I can confidently speak English in my job interviews!",
      progress: "Beginner to Intermediate",
      avatar: "👩‍💼"
    },
    {
      name: "Ahmed Hassan",
      language: "Spanish",
      story: "The study groups helped me stay motivated and consistent. I went from knowing just 'hola' to having full conversations in Spanish within a year.",
      progress: "Complete Beginner to Conversational",
      avatar: "👨‍🎓"
    },
    {
      name: "Sarah Johnson",
      language: "French",
      story: "Through the community, I found a French pen pal who became my best friend. We practice together weekly and I've learned so much about French culture.",
      progress: "Intermediate to Advanced",
      avatar: "👩‍🎨"
    }
  ];

  const upcomingEvents = [
    {
      title: "Spanish Conversation Club",
      date: "Every Tuesday, 7:00 PM",
      description: "Practice Spanish with native speakers and other learners",
      participants: "15-20 people",
      level: "All Levels"
    },
    {
      title: "French Grammar Workshop",
      date: "Every Thursday, 6:00 PM",
      description: "Deep dive into French grammar with expert instructors",
      participants: "10-15 people",
      level: "Intermediate+"
    },
    {
      title: "English Pronunciation Practice",
      date: "Every Saturday, 10:00 AM",
      description: "Improve your English pronunciation with guided practice",
      participants: "20-25 people",
      level: "All Levels"
    },
    {
      title: "Cultural Exchange Night",
      date: "Monthly, Last Friday",
      description: "Learn about different cultures while practicing languages",
      participants: "30+ people",
      level: "All Levels"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Learning Community - Tunalismus</title>
        <meta name="description" content="Join our vibrant language learning community. Connect with fellow learners, find study partners, and participate in language exchange programs." />
        <meta name="keywords" content="learning community, language exchange, study groups, language partners, online language learning" />
        <meta property="og:title" content="Learning Community - Tunalismus" />
        <meta property="og:description" content="Join our vibrant language learning community and connect with fellow learners." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://tunalismus.com/resources/learning-community" />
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
              Learning Community
            </h1>
            <p className="text-xl text-white/90 mb-12 max-w-3xl">
              Join our vibrant community of language learners from around the world. 
              Connect, practice, and grow together in your language learning journey.
            </p>
          </div>
        </div>

        {/* Community Features */}
        <div className="container mx-auto px-8 pb-16">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Community Features
            </h2>
            
            <div className="grid gap-8 md:grid-cols-2">
              {communityFeatures.map((feature, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                  
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 mb-3">What you can do:</h4>
                    <ul className="space-y-2">
                      {feature.features.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-2">
                          <span className="text-[var(--color-muted-green)] mt-1">•</span>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Success Stories */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Success Stories
            </h2>
            
            <div className="grid gap-8 md:grid-cols-3">
              {successStories.map((story, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{story.avatar}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{story.name}</h3>
                    <span className="bg-[var(--color-muted-green)]/20 text-[var(--color-muted-green)] px-3 py-1 rounded-full text-sm font-medium">
                      {story.language}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed italic">"{story.story}"</p>
                  
                  <div className="text-center">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {story.progress}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
              Upcoming Events
            </h2>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
                  <div className="text-3xl mb-3">📅</div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Date:</span>
                      <span className="text-gray-800 font-medium">{event.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Level:</span>
                      <span className="text-gray-800 font-medium">{event.level}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Participants:</span>
                      <span className="text-gray-800 font-medium">{event.participants}</span>
                    </div>
                  </div>

                  <a 
                    href="/contact" 
                    className="inline-block w-full bg-[var(--color-soft-blue)] text-white px-4 py-2 rounded-lg font-semibold hover:bg-[var(--color-soft-blue)]/90 transition-colors text-center text-sm"
                  >
                    Join Event
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Join Community */}
          <div className="text-center">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Ready to Join Our Community?
              </h2>
              <p className="text-gray-600 mb-6">
                Connect with thousands of language learners, find study partners, and accelerate your language learning journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/contact" 
                  className="inline-block bg-[var(--color-muted-green)] text-white px-8 py-4 rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors"
                >
                  Join Community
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

export default LearningCommunity; 