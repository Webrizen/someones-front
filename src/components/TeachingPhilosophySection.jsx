import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TeachingPhilosophySection = () => {
  const [activeCard, setActiveCard] = useState(0);

  const learningConcepts = [
    {
      id: 0,
      title: "Language Learning Myths vs Reality",
      subtitle: "Breaking Down Barriers",
      icon: "🎭",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      content: {
        myths: [
          { myth: "You need to be naturally gifted", reality: "Anyone can learn with the right approach" },
          { myth: "Grammar comes first", reality: "Conversation builds confidence naturally" },
          { myth: "It takes years to be fluent", reality: "You can communicate effectively in months" },
          { myth: "You need to live abroad", reality: "Immersion can happen anywhere" }
        ]
      }
    },
    {
      id: 1,
      title: "Your Language Learning Superpowers",
      subtitle: "Unlock Your Potential",
      icon: "⚡",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-gradient-to-br from-yellow-50 to-orange-50",
      content: {
        powers: [
          { power: "Memory Mastery", description: "Techniques to remember vocabulary effortlessly" },
          { power: "Confidence Builder", description: "Speak without fear from day one" },
          { power: "Cultural Intuition", description: "Understand context beyond words" },
          { power: "Fluency Accelerator", description: "Fast-track your speaking skills" }
        ]
      }
    },
    {
      id: 2,
      title: "The Language Learning Adventure",
      subtitle: "Your Journey Begins",
      icon: "🗺️",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      content: {
        destinations: [
          { destination: "Confidence Cove", milestone: "First conversation" },
          { destination: "Fluency Falls", milestone: "Natural speech flow" },
          { destination: "Culture Canyon", milestone: "Cultural understanding" },
          { destination: "Mastery Mountain", milestone: "Language mastery" }
        ]
      }
    },
    {
      id: 3,
      title: "Behind the Scenes: How I Teach",
      subtitle: "The Tunalismus Method",
      icon: "🎬",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
      content: {
        methods: [
          { method: "Personal Connection", description: "Building trust and rapport first" },
          { method: "Real Conversations", description: "Learning through actual dialogue" },
          { method: "Cultural Context", description: "Understanding the why behind words" },
          { method: "Progress Celebration", description: "Every step forward matters" }
        ]
      }
    },
    {
      id: 4,
      title: "Language Learning Made Simple",
      subtitle: "Complexity Simplified",
      icon: "✨",
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50",
      content: {
        simplifications: [
          { complex: "Complex grammar rules", simple: "Natural speech patterns" },
          { complex: "Memorization", simple: "Contextual learning" },
          { complex: "Perfect pronunciation", simple: "Clear communication" },
          { complex: "Academic approach", simple: "Real-world practice" }
        ]
      }
    },
    {
      id: 5,
      title: "Your Language Learning Toolkit",
      subtitle: "Tools for Success",
      icon: "🛠️",
      color: "from-red-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-red-50 to-pink-50",
      content: {
        tools: [
          { tool: "Conversation Starters", purpose: "Break the ice naturally" },
          { tool: "Cultural Compass", purpose: "Navigate cultural nuances" },
          { tool: "Memory Anchors", purpose: "Remember vocabulary easily" },
          { tool: "Confidence Boosters", purpose: "Overcome speaking fears" }
        ]
      }
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.8, y: -50 }
  };

  const contentVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <section className="py-20 z-50 relative bg-gradient-to-br from-gray-50 via-white to-gray-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-1/3 w-16 h-16 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-xl animate-pulse delay-3000"></div>
      </div>

      <div className="container mx-auto px-5 sm:px-10 md:px-12 lg:px-5 space-y-16 relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full text-sm font-semibold"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span>🚀</span>
            <span>Your Language Learning Journey</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Discover Your Path
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore different perspectives on language learning and find the approach that resonates with you
          </p>
        </motion.div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
          {learningConcepts.map((concept, index) => (
            <motion.button
              key={concept.id}
              onClick={() => setActiveCard(concept.id)}
              className={`relative p-4 rounded-2xl transition-all duration-300 ${
                activeCard === concept.id 
                  ? 'scale-110 shadow-2xl' 
                  : 'scale-100 shadow-lg hover:scale-105'
              } ${concept.bgColor} border-2 ${
                activeCard === concept.id 
                  ? 'border-purple-500' 
                  : 'border-transparent hover:border-gray-300'
              }`}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-center space-y-2">
                <div className="text-3xl">{concept.icon}</div>
                <div className="text-xs font-semibold text-gray-700 leading-tight">
                  {concept.title.split(' ').slice(0, 2).join(' ')}
                </div>
              </div>
              
              {/* Active indicator */}
              {activeCard === concept.id && (
                <motion.div
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                  layoutId="activeIndicator"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Content Display */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.5 }}
              className={`rounded-3xl p-8 md:p-12 shadow-2xl border ${learningConcepts[activeCard].bgColor}`}
            >
              <div className="text-center mb-8">
                <motion.div 
                  className="text-6xl mb-4"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  {learningConcepts[activeCard].icon}
                </motion.div>
                <motion.h2 
                  className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent"
                  variants={contentVariants}
                >
                  {learningConcepts[activeCard].title}
                </motion.h2>
                <motion.p 
                  className="text-lg text-gray-600"
                  variants={contentVariants}
                >
                  {learningConcepts[activeCard].subtitle}
                </motion.p>
              </div>

              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                variants={contentVariants}
              >
                {activeCard === 0 && (
                  <>
                    {learningConcepts[0].content.myths.map((item, index) => (
                      <motion.div
                        key={index}
                        className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50"
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="text-2xl">❌</div>
                          <div>
                            <h4 className="font-semibold text-red-600 mb-1">Myth</h4>
                            <p className="text-gray-700 text-sm">{item.myth}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-3 mt-4">
                          <div className="text-2xl">✅</div>
                          <div>
                            <h4 className="font-semibold text-green-600 mb-1">Reality</h4>
                            <p className="text-gray-700 text-sm">{item.reality}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}

                {activeCard === 1 && (
                  <>
                    {learningConcepts[1].content.powers.map((power, index) => (
                      <motion.div
                        key={index}
                        className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">⚡</div>
                          <div>
                            <h4 className="font-bold text-yellow-600 mb-1">{power.power}</h4>
                            <p className="text-gray-700 text-sm">{power.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}

                {activeCard === 2 && (
                  <>
                    {learningConcepts[2].content.destinations.map((dest, index) => (
                      <motion.div
                        key={index}
                        className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50"
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">🗺️</div>
                          <div>
                            <h4 className="font-bold text-blue-600 mb-1">{dest.destination}</h4>
                            <p className="text-gray-700 text-sm">{dest.milestone}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}

                {activeCard === 3 && (
                  <>
                    {learningConcepts[3].content.methods.map((method, index) => (
                      <motion.div
                        key={index}
                        className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">🎬</div>
                          <div>
                            <h4 className="font-bold text-green-600 mb-1">{method.method}</h4>
                            <p className="text-gray-700 text-sm">{method.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}

                {activeCard === 4 && (
                  <>
                    {learningConcepts[4].content.simplifications.map((item, index) => (
                      <motion.div
                        key={index}
                        className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50"
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">🔴</div>
                            <div>
                              <h4 className="font-semibold text-red-600 mb-1">Complex</h4>
                              <p className="text-gray-700 text-sm">{item.complex}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="text-2xl">🟢</div>
                            <div>
                              <h4 className="font-semibold text-green-600 mb-1">Simple</h4>
                              <p className="text-gray-700 text-sm">{item.simple}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}

                {activeCard === 5 && (
                  <>
                    {learningConcepts[5].content.tools.map((tool, index) => (
                      <motion.div
                        key={index}
                        className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/50"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        whileHover={{ scale: 1.02, rotate: 1 }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">🛠️</div>
                          <div>
                            <h4 className="font-bold text-red-600 mb-1">{tool.tool}</h4>
                            <p className="text-gray-700 text-sm">{tool.purpose}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Call to Action */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 p-8 rounded-3xl text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-lg mb-6 text-white/90">
              Let's discuss which approach resonates with you and create your personalized learning plan.
            </p>
            <motion.button 
              onClick={() => {
                // Redirect to Cal.com consultation
                window.open('https://cal.com/tunalismus/genral-consultation', '_blank');
              }}
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 text-lg shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Your Consultation
            </motion.button>
          </div>
        </motion.div>
      </div>


    </section>
  );
};

export default TeachingPhilosophySection; 