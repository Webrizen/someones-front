import React from 'react';
import { Helmet } from 'react-helmet-async';

const SuccessStoriesPage = () => {
  const successStories = [
    {
      id: 1,
      name: "Maria Santos",
      language: "Spanish",
      level: "Beginner to Advanced",
      duration: "8 months",
      image: "M",
      story: "When I started learning Spanish, I was completely lost. The traditional methods I tried left me frustrated and unmotivated. But at Tunalismus, everything changed. My teacher understood my learning style and created a personalized plan that worked for me. Now I can confidently speak Spanish with native speakers and even help others learn!",
      achievement: "Achieved C1 level in Spanish",
      color: "blue"
    },
    {
      id: 2,
      name: "Ahmed Khan",
      language: "English",
      level: "Intermediate to Fluent",
      duration: "6 months",
      image: "A",
      story: "I needed to improve my English for my job, but I was always nervous about speaking. The human-centered approach at Tunalismus helped me overcome my fear. My teacher was so patient and encouraging. Now I lead meetings in English and feel completely confident!",
      achievement: "Promoted to team lead position",
      color: "purple"
    },
    {
      id: 3,
      name: "Sophie Chen",
      language: "French",
      level: "Complete Beginner to Intermediate",
      duration: "10 months",
      image: "S",
      story: "Learning French was my dream, but I thought it was impossible at my age. The teachers at Tunalismus proved me wrong. They made learning fun and meaningful. I can now read French literature and have conversations with French friends. It's like a whole new world opened up!",
      achievement: "Passed DELF B1 exam",
      color: "green"
    },
    {
      id: 4,
      name: "Carlos Rodriguez",
      language: "German",
      level: "Beginner to Business Level",
      duration: "12 months",
      image: "C",
      story: "I needed German for my business expansion. The personalized approach at Tunalismus was perfect. My teacher focused on business German and real-world scenarios. Now I can negotiate contracts and build relationships with German partners. The investment in my language skills paid off!",
      achievement: "Successfully expanded business to Germany",
      color: "orange"
    },
    {
      id: 5,
      name: "Yuki Tanaka",
      language: "English",
      level: "Basic to Advanced",
      duration: "9 months",
      image: "Y",
      story: "I was struggling with English pronunciation and confidence. The conversation-first approach at Tunalismus helped me practice speaking naturally. My teacher was so supportive and helped me understand cultural nuances. Now I feel comfortable in any English-speaking environment!",
      achievement: "Accepted into international graduate program",
      color: "pink"
    },
    {
      id: 6,
      name: "Fatima Al-Zahra",
      language: "English",
      level: "Intermediate to Professional",
      duration: "7 months",
      image: "F",
      story: "As a healthcare professional, I needed to improve my medical English. Tunalismus created a specialized program for me. The teachers understood my field and helped me with medical terminology and patient communication. Now I can work confidently in international healthcare settings!",
      achievement: "Secured position at international hospital",
      color: "indigo"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: "bg-blue-100 text-blue-600",
      purple: "bg-purple-100 text-purple-600",
      green: "bg-green-100 text-green-600",
      orange: "bg-orange-100 text-orange-600",
      pink: "bg-pink-100 text-pink-600",
      indigo: "bg-indigo-100 text-indigo-600"
    };
    return colorMap[color] || "bg-blue-100 text-blue-600";
  };

  return (
    <>
      <Helmet>
        <title>Success Stories - Student Achievements | Tunalismus</title>
        <meta name="description" content="Discover inspiring success stories from Tunalismus students. See how our human-centered teaching method has transformed language learning and helped students achieve their goals." />
        <meta name="keywords" content="success stories, student testimonials, language learning success, student achievements, Tunalismus reviews, language learning results" />
        <meta property="og:title" content="Success Stories - Student Achievements | Tunalismus" />
        <meta property="og:description" content="Discover inspiring success stories from Tunalismus students who have transformed their language skills." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/success-stories" />
        <link rel="canonical" href="https://tunalismus.com/success-stories" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Success Stories</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Real stories from real students who have transformed their language skills and achieved their dreams with Tunalismus.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Students Enrolled</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">8</div>
                <div className="text-gray-600">Languages Taught</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">4.9/5</div>
                <div className="text-gray-600">Student Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Student Success Stories</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {successStories.map((story) => (
                  <div key={story.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="p-8">
                      <div className="flex items-center mb-6">
                        <div className={`w-16 h-16 ${getColorClasses(story.color)} rounded-full flex items-center justify-center mr-4`}>
                          <span className="text-2xl font-bold">{story.image}</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{story.name}</h3>
                          <p className="text-gray-600">{story.language} Student</p>
                        </div>
                      </div>
                      
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                            {story.level}
                          </span>
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                            {story.duration}
                          </span>
                        </div>
                      </div>

                      <blockquote className="text-gray-600 italic mb-6 leading-relaxed">
                        "{story.story}"
                      </blockquote>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                        <h4 className="font-semibold text-gray-800 mb-1">Achievement:</h4>
                        <p className="text-gray-700">{story.achievement}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">What Our Students Say</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-400 text-2xl">★★★★★</div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    "The personalized approach made all the difference. I learned faster than I ever thought possible."
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-bold">L</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Lisa M.</div>
                      <div className="text-gray-600 text-sm">English Student</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-400 text-2xl">★★★★★</div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    "The teachers are amazing! They really care about your progress and make learning fun."
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-purple-600 font-bold">R</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Raj K.</div>
                      <div className="text-gray-600 text-sm">Spanish Student</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="text-yellow-400 text-2xl">★★★★★</div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    "I went from zero confidence to speaking fluently. The method really works!"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-green-600 font-bold">E</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">Emma T.</div>
                      <div className="text-gray-600 text-sm">French Student</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievement Categories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Types of Achievements</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Academic Success</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      University admissions
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Language proficiency exams
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Scholarship awards
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Research opportunities
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Career Advancement</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Job promotions
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      International assignments
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Business expansion
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Client relationships
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Personal Growth</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      Confidence building
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      Cultural understanding
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      Travel experiences
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      New friendships
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Professional Skills</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                      Public speaking
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                      Negotiation skills
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                      Cross-cultural communication
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                      Leadership development
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of students who have transformed their language skills and achieved their dreams with Tunalismus.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/courses" 
                className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Your Journey
              </a>
              <a 
                href="/contact" 
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default SuccessStoriesPage; 