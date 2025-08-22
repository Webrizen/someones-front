import React from 'react';
import { Helmet } from 'react-helmet-async';

const IELTSPreparationPage = () => {
  return (
    <>
      <Helmet>
        <title>IELTS Preparation Course - Expert Training | Tunalismus</title>
        <meta name="description" content="Master IELTS with our comprehensive preparation course. Expert training for all four modules - Reading, Writing, Speaking, and Listening. Achieve your target band score with personalized coaching." />
        <meta name="keywords" content="IELTS preparation, IELTS course, IELTS training, IELTS exam, IELTS speaking, IELTS writing, IELTS reading, IELTS listening, band score, English proficiency test" />
        <meta property="og:title" content="IELTS Preparation Course - Expert Training | Tunalismus" />
        <meta property="og:description" content="Master IELTS with our comprehensive preparation course. Expert training for all four modules with personalized coaching." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/courses/ielts-preparation" />
        <link rel="canonical" href="https://tunalismus.com/courses/ielts-preparation" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">IELTS Preparation Course</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Master the IELTS exam with our comprehensive preparation program. Expert training for all four modules to help you achieve your target band score.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Enroll Now
              </a>
              <a 
                href="#course-details" 
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Course Overview */}
        <section id="course-details" className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Course Overview</h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Our IELTS Preparation Course is designed to help you achieve your target band score through comprehensive training in all four modules: Reading, Writing, Speaking, and Listening.
                  </p>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    With personalized coaching, practice tests, and expert guidance, you'll develop the skills and confidence needed to excel in the IELTS exam.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">Comprehensive module training</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">Practice tests and mock exams</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">Personalized feedback and guidance</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-gray-700">Target band score guarantee</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Course Details</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold text-gray-800">8-12 weeks</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Classes per week:</span>
                      <span className="font-semibold text-gray-800">3-4 sessions</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Class duration:</span>
                      <span className="font-semibold text-gray-800">90 minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Practice tests:</span>
                      <span className="font-semibold text-gray-800">10+ full tests</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Study materials:</span>
                      <span className="font-semibold text-gray-800">Included</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mock exams:</span>
                      <span className="font-semibold text-gray-800">5 complete tests</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modules */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">IELTS Modules</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Reading Module</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Skimming and scanning techniques</li>
                    <li>• Understanding question types</li>
                    <li>• Time management strategies</li>
                    <li>• Vocabulary enhancement</li>
                    <li>• Practice with academic texts</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Writing Module</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Task 1: Data description</li>
                    <li>• Task 2: Essay writing</li>
                    <li>• Structure and organization</li>
                    <li>• Grammar and vocabulary</li>
                    <li>• Time management</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Speaking Module</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Part 1: Personal questions</li>
                    <li>• Part 2: Cue card preparation</li>
                    <li>• Part 3: Discussion skills</li>
                    <li>• Pronunciation and fluency</li>
                    <li>• Confidence building</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Listening Module</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Note-taking strategies</li>
                    <li>• Understanding accents</li>
                    <li>• Predicting answers</li>
                    <li>• Multiple choice techniques</li>
                    <li>• Practice with various contexts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Features */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Choose Our IELTS Course?</h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Expert Trainers</h3>
                  <p className="text-gray-600">Learn from certified IELTS trainers with years of experience and proven track records.</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Comprehensive Materials</h3>
                  <p className="text-gray-600">Access to official IELTS practice materials, mock tests, and study resources.</p>
                </div>

                <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Personalized Approach</h3>
                  <p className="text-gray-600">Customized learning plans based on your current level and target band score.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Student Success Stories</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-blue-600 font-bold">P</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Priya M.</h4>
                      <p className="text-gray-600 text-sm">Achieved Band 7.5</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "The personalized approach and expert guidance helped me improve from Band 5.5 to 7.5 in just 8 weeks. The practice tests were incredibly helpful!"
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-purple-600 font-bold">R</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Rahul K.</h4>
                      <p className="text-gray-600 text-sm">Achieved Band 8.0</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "The speaking practice sessions were amazing. My trainer helped me overcome my nervousness and improve my fluency significantly."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Achieve Your Target Band Score?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join our IELTS preparation course and get expert guidance to excel in your exam.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Enroll Now
              </a>
              <a 
                href="/contact" 
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                Free Consultation
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default IELTSPreparationPage; 