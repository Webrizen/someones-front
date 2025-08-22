import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { trackEvent, trackFormSubmission } from '../utils/analytics';

const ContactModal = ({ isOpen, onClose, initialTab = 'individual', selectedCourse = null, showOnlyIndividual = false }) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  
  // Separate form data for each category
  const [individualForm, setIndividualForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    language: '',
    level: '',
    currentExperienceLevel: '',
    learningPurpose: '',
    revisionClasses: false,
    offlineMaterials: false,
    message: ''
  });

  const [corporateForm, setCorporateForm] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    companySize: '',
    languages: [],
    employeeCount: '',
    trainingGoals: '',
    timeline: '',
    budget: '',
    message: ''
  });

  const [schoolForm, setSchoolForm] = useState({
    institutionName: '',
    contactName: '',
    email: '',
    phone: '',
    institutionType: '',
    studentCount: '',
    languages: [],
    currentProgram: '',
    goals: '',
    academicYear: '',
    message: ''
  });

  // Update activeTab when initialTab prop changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Pre-fill form when course is selected
  useEffect(() => {
    if (selectedCourse && activeTab === 'individual') {
      setIndividualForm(prev => ({
        ...prev,
        language: selectedCourse.language,
        level: selectedCourse.level,
        message: `I'm interested in enrolling in ${selectedCourse.title} (${selectedCourse.price}).`
      }));
    }
  }, [selectedCourse, activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    trackEvent('tab_change', {
      tab_name: tab,
      modal_name: 'contact_modal'
    });
  };

  const handleIndividualChange = (e) => {
    const { name, value, type, checked } = e.target;
    setIndividualForm({
      ...individualForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleCorporateChange = (e) => {
    setCorporateForm({
      ...corporateForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSchoolChange = (e) => {
    setSchoolForm({
      ...schoolForm,
      [e.target.name]: e.target.value
    });
  };

  const handleLanguageChange = (formType, language) => {
    if (formType === 'corporate') {
      const updatedLanguages = corporateForm.languages.includes(language)
        ? corporateForm.languages.filter(lang => lang !== language)
        : [...corporateForm.languages, language];
      setCorporateForm({
        ...corporateForm,
        languages: updatedLanguages
      });
    } else if (formType === 'school') {
      const updatedLanguages = schoolForm.languages.includes(language)
        ? schoolForm.languages.filter(lang => lang !== language)
        : [...schoolForm.languages, language];
      setSchoolForm({
        ...schoolForm,
        languages: updatedLanguages
      });
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let enquiryData = {};

      if (activeTab === 'individual') {
        // Individual Student Enrollment
        enquiryData = {
          type: 'student_enrollment',
          name: individualForm.fullName,
          email: individualForm.email,
          phone: individualForm.phone,
          studentEnrollment: {
            language: individualForm.language,
            level: individualForm.level,
            experience: individualForm.currentExperienceLevel,
            purpose: individualForm.learningPurpose,
            optedForRevision: individualForm.revisionClasses,
            optedForOfflineMaterials: individualForm.offlineMaterials
          }
        };
      } else if (activeTab === 'corporate') {
        // Corporate Workshop
        enquiryData = {
          type: 'corporate_workshop',
          name: corporateForm.contactName,
          email: corporateForm.email,
          phone: corporateForm.phone,
          corporateWorkshop: {
            organization: corporateForm.companyName,
            contactPerson: corporateForm.contactName,
            companySize: corporateForm.companySize,
            employeeCount: parseInt(corporateForm.employeeCount) || 0,
            languages: corporateForm.languages,
            trainingGoals: corporateForm.trainingGoals,
            timeline: corporateForm.timeline,
            budget: corporateForm.budget,
            requirements: corporateForm.message
          }
        };
      } else if (activeTab === 'school') {
        // College Course
        enquiryData = {
          type: 'college_course',
          name: schoolForm.contactName,
          email: schoolForm.email,
          phone: schoolForm.phone,
          collegeCourse: {
            institution: schoolForm.institutionName,
            contactPerson: schoolForm.contactName,
            institutionType: schoolForm.institutionType,
            studentCount: parseInt(schoolForm.studentCount) || 0,
            languages: schoolForm.languages,
            currentLanguageProgram: schoolForm.currentProgram,
            academicYear: schoolForm.academicYear,
            programGoals: schoolForm.goals,
            additionalInformation: schoolForm.message
          }
        };
      }

      // Submit to API
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const response = await fetch(`${apiUrl}/api/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enquiryData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        trackFormSubmission('contact_modal', activeTab);
        
        // Reset form data
        setIndividualForm({
          fullName: '',
          email: '',
          phone: '',
          language: '',
          level: '',
          currentExperienceLevel: '',
          learningPurpose: '',
          revisionClasses: false,
          offlineMaterials: false,
          message: ''
        });
        setCorporateForm({
          companyName: '',
          contactName: '',
          email: '',
          phone: '',
          companySize: '',
          languages: [],
          employeeCount: '',
          trainingGoals: '',
          timeline: '',
          budget: '',
          message: ''
        });
        setSchoolForm({
          institutionName: '',
          contactName: '',
          email: '',
          phone: '',
          institutionType: '',
          studentCount: '',
          languages: [],
          currentProgram: '',
          goals: '',
          academicYear: '',
          message: ''
        });
        
        // Close modal after 3 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
          onClose();
        }, 3000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
                  <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[98vh] overflow-y-auto relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Modal Title */}
          <div className="text-center pt-6 pb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              {showOnlyIndividual ? 'Course Enrollment' : 'Get Started Today'}
            </h2>
            <p className="text-gray-600 mt-2">
              {showOnlyIndividual 
                ? 'Complete your enrollment by filling out the form below'
                : 'Let\'s connect and start your language learning journey'
              }
            </p>
          </div>
            

          {/* Success Message */}
          {submitSuccess && (
            <div className="bg-green-50 border border-green-200 p-6 text-center">
              <div className="text-green-600 text-lg font-semibold mb-2">🎉 Thank you for your interest!</div>
              <p className="text-green-700">I've received your message and will get back to you within 24 hours with personalized language learning solutions.</p>
            </div>
          )}

                    {/* Tab Navigation */}
          {!showOnlyIndividual && (
            <div className="border-b border-gray-200">
              <div className="flex">
                <button
                  onClick={() => handleTabChange('individual')}
                  className={`flex-1 py-3 px-4 text-sm font-medium rounded-t-md transition-colors ${
                    activeTab === 'individual'
                      ? 'bg-[var(--color-muted-green)] text-white'
                      : 'text-gray-600 hover:text-[var(--color-muted-green)] hover:bg-gray-50'
                  }`}
                >
                  👤 Individual
                </button>
                <button
                  onClick={() => handleTabChange('corporate')}
                  className={`flex-1 py-3 px-4 text-sm font-medium rounded-t-md transition-colors ${
                    activeTab === 'corporate'
                      ? 'bg-[var(--color-muted-green)] text-white'
                      : 'text-gray-600 hover:text-[var(--color-muted-green)] hover:bg-gray-50'
                  }`}
                >
                  🏢 Corporate
                </button>
                <button
                  onClick={() => handleTabChange('school')}
                  className={`flex-1 py-3 px-4 text-sm font-medium rounded-t-md transition-colors ${
                    activeTab === 'school'
                      ? 'bg-[var(--color-muted-green)] text-white'
                      : 'text-gray-600 hover:text-[var(--color-muted-green)] hover:bg-gray-50'
                  }`}
                >
                  🎓 Schools
                </button>
              </div>
            </div>
          )}

                      {/* Form Content */}
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
                          {/* Individual Form */}
            {activeTab === 'individual' && (
              <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={individualForm.fullName}
                      onChange={handleIndividualChange}
                      required
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={individualForm.email}
                      onChange={handleIndividualChange}
                      required
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      placeholder="Enter your email address"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={individualForm.phone}
                      onChange={handleIndividualChange}
                      required
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      placeholder="Enter your phone number"
                    />
                  </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Language *
                    </label>
                    <select
                      name="language"
                      value={individualForm.language}
                      onChange={handleIndividualChange}
                      required
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                    >
                      <option value="">Select a language</option>
                      <option value="english">English</option>
                      <option value="spanish">Spanish</option>
                      <option value="french">French</option>
                      <option value="german">German</option>
                      <option value="italian">Italian</option>
                      <option value="portuguese">Portuguese</option>
                      <option value="russian">Russian</option>
                      <option value="chinese">Chinese</option>
                      <option value="japanese">Japanese</option>
                      <option value="korean">Korean</option>
                      <option value="arabic">Arabic</option>
                      <option value="hindi">Hindi</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Level *
                    </label>
                    <select
                      name="level"
                      value={individualForm.level}
                      onChange={handleIndividualChange}
                      required
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                    >
                      <option value="">Select a level</option>
                      <option value="beginner">Beginner (A1-A2)</option>
                      <option value="intermediate">Intermediate (B1-B2)</option>
                      <option value="advanced">Advanced (C1-C2)</option>
                      <option value="conversational">Conversational</option>
                      <option value="business">Business</option>
                      <option value="exam-preparation">Exam Preparation</option>
                    </select>
                  </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Current Experience Level
                    </label>
                    <select
                      name="currentExperienceLevel"
                      value={individualForm.currentExperienceLevel}
                      onChange={handleIndividualChange}
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                    >
                    <option value="">Select your current level</option>
                    <option value="no-experience">No prior experience</option>
                      <option value="basic-knowledge">Basic knowledge</option>
                    <option value="intermediate-knowledge">Intermediate knowledge</option>
                    <option value="advanced-knowledge">Advanced knowledge</option>
                    <option value="native-like">Native-like proficiency</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Learning Purpose
                    </label>
                    <select
                      name="learningPurpose"
                      value={individualForm.learningPurpose}
                      onChange={handleIndividualChange}
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                    >
                    <option value="">Select your learning goal</option>
                    <option value="personal-development">Personal development</option>
                      <option value="travel">Travel</option>
                    <option value="work">Work/Professional</option>
                    <option value="academic">Academic studies</option>
                      <option value="immigration">Immigration</option>
                    <option value="cultural-interest">Cultural interest</option>
                      <option value="exam-preparation">Exam preparation</option>
                    <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                  <label className="block text-xs font-medium text-gray-700">Additional Services</label>
                  <div className="space-y-1">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="revisionClasses"
                        checked={individualForm.revisionClasses}
                        onChange={handleIndividualChange}
                        className="rounded border-gray-300 text-[var(--color-muted-green)] focus:ring-[var(--color-muted-green)]"
                      />
                      <span className="text-sm text-gray-700">I'm interested in revision classes</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="offlineMaterials"
                        checked={individualForm.offlineMaterials}
                        onChange={handleIndividualChange}
                        className="rounded border-gray-300 text-[var(--color-muted-green)] focus:ring-[var(--color-muted-green)]"
                      />
                      <span className="text-sm text-gray-700">I'd like offline study materials</span>
                    </label>
                  </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Additional Message
                    </label>
                    <textarea
                      name="message"
                      value={individualForm.message}
                      onChange={handleIndividualChange}
                      rows="4"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all resize-none text-sm"
                    placeholder="Tell me more about your learning goals, schedule preferences, or any specific requirements..."
                    />
                  </div>
                </div>
              )}

                          {/* Corporate Form */}
            {activeTab === 'corporate' && (
              <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={corporateForm.companyName}
                        onChange={handleCorporateChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter company name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        name="contactName"
                        value={corporateForm.contactName}
                        onChange={handleCorporateChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter contact person name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={corporateForm.email}
                        onChange={handleCorporateChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter email address"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={corporateForm.phone}
                        onChange={handleCorporateChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                      Company Size *
                      </label>
                      <select
                        name="companySize"
                        value={corporateForm.companySize}
                        onChange={handleCorporateChange}
                      required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      >
                        <option value="">Select company size</option>
                        <option value="startup">Startup (1-10 employees)</option>
                        <option value="small">Small (11-50 employees)</option>
                        <option value="medium">Medium (51-200 employees)</option>
                        <option value="large">Large (201-1000 employees)</option>
                        <option value="enterprise">Enterprise (1000+ employees)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                      Number of Employees to Train
                      </label>
                      <input
                      type="number"
                        name="employeeCount"
                        value={corporateForm.employeeCount}
                        onChange={handleCorporateChange}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      placeholder="Enter number of employees"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                    Languages Required (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                      {[
                      'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 
                      'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Business English', 'IELTS'
                      ].map((language) => (
                        <label key={language} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={corporateForm.languages.includes(language.toLowerCase())}
                            onChange={() => handleLanguageChange('corporate', language.toLowerCase())}
                            className="rounded border-gray-300 text-[var(--color-muted-green)] focus:ring-[var(--color-muted-green)]"
                          />
                          <span className="text-sm text-gray-700">{language}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Training Goals
                      </label>
                      <select
                        name="trainingGoals"
                        value={corporateForm.trainingGoals}
                        onChange={handleCorporateChange}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      >
                        <option value="">Select training goals</option>
                      <option value="communication-skills">Improve communication skills</option>
                      <option value="business-english">Business English proficiency</option>
                      <option value="customer-service">Customer service training</option>
                      <option value="presentation-skills">Presentation skills</option>
                      <option value="negotiation-skills">Negotiation skills</option>
                      <option value="cultural-awareness">Cultural awareness</option>
                      <option value="exam-preparation">Exam preparation (IELTS, TOEFL)</option>
                      <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Timeline
                      </label>
                      <select
                        name="timeline"
                        value={corporateForm.timeline}
                        onChange={handleCorporateChange}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      >
                        <option value="">Select timeline</option>
                      <option value="immediate">Immediate (within 1 month)</option>
                      <option value="1-3-months">1-3 months</option>
                      <option value="3-6-months">3-6 months</option>
                      <option value="6-12-months">6-12 months</option>
                      <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={corporateForm.budget}
                      onChange={handleCorporateChange}
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                    >
                                              <option value="">Select budget range</option>
                    <option value="under-5000">Under ₹5,000 per employee</option>
                    <option value="5000-10000">₹5,000 - ₹10,000 per employee</option>
                    <option value="10000-20000">₹10,000 - ₹20,000 per employee</option>
                    <option value="20000-50000">₹20,000 - ₹50,000 per employee</option>
                    <option value="over-50000">Over ₹50,000 per employee</option>
                    <option value="custom">Custom budget</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                    Additional Requirements
                    </label>
                    <textarea
                      name="message"
                      value={corporateForm.message}
                      onChange={handleCorporateChange}
                      rows="4"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all resize-none text-sm"
                    placeholder="Tell us about your specific requirements, preferred training format, or any other details..."
                    />
                  </div>
                </div>
              )}

                          {/* School Form */}
            {activeTab === 'school' && (
              <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Institution Name *
                      </label>
                      <input
                        type="text"
                        name="institutionName"
                        value={schoolForm.institutionName}
                        onChange={handleSchoolChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter institution name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        name="contactName"
                        value={schoolForm.contactName}
                        onChange={handleSchoolChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter contact person name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={schoolForm.email}
                        onChange={handleSchoolChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter email address"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={schoolForm.phone}
                        onChange={handleSchoolChange}
                        required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                        placeholder="Enter phone number"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                      Institution Type *
                      </label>
                      <select
                        name="institutionType"
                        value={schoolForm.institutionType}
                        onChange={handleSchoolChange}
                      required
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      >
                        <option value="">Select institution type</option>
                      <option value="school">School</option>
                      <option value="college">College</option>
                      <option value="university">University</option>
                      <option value="training-institute">Training Institute</option>
                      <option value="language-center">Language Center</option>
                      <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                      Number of Students
                      </label>
                      <input
                      type="number"
                        name="studentCount"
                        value={schoolForm.studentCount}
                        onChange={handleSchoolChange}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      placeholder="Enter number of students"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                    Languages Required (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                      {[
                      'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian', 
                      'Chinese', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Business English', 'IELTS'
                      ].map((language) => (
                        <label key={language} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={schoolForm.languages.includes(language.toLowerCase())}
                            onChange={() => handleLanguageChange('school', language.toLowerCase())}
                            className="rounded border-gray-300 text-[var(--color-muted-green)] focus:ring-[var(--color-muted-green)]"
                          />
                          <span className="text-sm text-gray-700">{language}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Current Language Program
                      </label>
                    <input
                      type="text"
                        name="currentProgram"
                        value={schoolForm.currentProgram}
                        onChange={handleSchoolChange}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      placeholder="Describe current language program"
                    />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Academic Year
                      </label>
                      <select
                        name="academicYear"
                        value={schoolForm.academicYear}
                        onChange={handleSchoolChange}
                        className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all text-sm"
                      >
                        <option value="">Select academic year</option>
                        <option value="2024-2025">2024-2025</option>
                        <option value="2025-2026">2025-2026</option>
                        <option value="2026-2027">2026-2027</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Program Goals
                    </label>
                    <textarea
                      name="goals"
                      value={schoolForm.goals}
                      onChange={handleSchoolChange}
                      rows="4"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all resize-none text-sm"
                    placeholder="Describe your program goals, expected outcomes, and any specific requirements..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Additional Information
                    </label>
                    <textarea
                      name="message"
                      value={schoolForm.message}
                      onChange={handleSchoolChange}
                      rows="4"
                      className="w-full px-2 py-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all resize-none text-sm"
                    placeholder="Any additional information about your institution, students, or specific needs..."
                    />
                  </div>
                </div>
              )}

                        {/* Submit Button */}
            <div className="p-2 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[var(--color-muted-green)] text-white py-1.5 px-2 rounded-md font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
            </form>
          </motion.div>
        </motion.div>
    </AnimatePresence>
  );
};

export default ContactModal; 