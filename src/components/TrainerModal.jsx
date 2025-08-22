import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { trackEvent, trackFormSubmission } from '../utils/analytics';

const TrainerModal = ({ isOpen, onClose }) => {
  const [trainerForm, setTrainerForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    nativeLanguage: '',
    otherLanguages: '',
    teachableLanguages: [],
    teachingExperience: '',
    certifications: '',
    resume: null,
    message: ''
  });

  const handleTrainerChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setTrainerForm({
      ...trainerForm,
      [name]: type === 'checkbox' ? checked : 
              type === 'file' ? files[0] : value
    });
  };

  const handleLanguageChange = (language) => {
    const updatedLanguages = trainerForm.teachableLanguages.includes(language)
      ? trainerForm.teachableLanguages.filter(lang => lang !== language)
      : [...trainerForm.teachableLanguages, language];
    setTrainerForm({
      ...trainerForm,
      teachableLanguages: updatedLanguages
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Trainer Application
      const enquiryData = {
        type: 'trainer_application',
        name: trainerForm.fullName,
        email: trainerForm.email,
        phone: trainerForm.phone,
        trainerApplication: {
          nativeLanguage: trainerForm.nativeLanguage,
          otherLanguages: trainerForm.otherLanguages,
          languagesTaught: trainerForm.teachableLanguages,
          teachingExperience: trainerForm.teachingExperience,
          certifications: trainerForm.certifications
        }
      };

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
        trackFormSubmission('trainer_modal', 'trainer');
        
        // Reset form data
        setTrainerForm({
          fullName: '',
          email: '',
          phone: '',
          nativeLanguage: '',
          otherLanguages: '',
          teachableLanguages: [],
          teachingExperience: '',
          certifications: '',
          resume: null,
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
      alert('There was an error submitting your application. Please try again.');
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
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[var(--color-muted-green)] to-[var(--color-soft-blue)] text-white p-6 rounded-t-2xl">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">👨‍🏫 Become a Language Trainer</h2>
                <p className="text-white/90">Join our team of passionate language educators and help others discover the joy of learning languages.</p>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white transition-colors p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Success Message */}
          {submitSuccess && (
            <div className="bg-green-50 border border-green-200 p-6 text-center">
              <div className="text-green-600 text-lg font-semibold mb-2">🎉 Thank you for your application!</div>
              <p className="text-green-700">I've received your trainer application and will review it carefully. I'll get back to you within 48 hours with next steps.</p>
            </div>
          )}

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {/* Personal Information */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-muted-green)] mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={trainerForm.fullName}
                    onChange={handleTrainerChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={trainerForm.email}
                    onChange={handleTrainerChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={trainerForm.phone}
                    onChange={handleTrainerChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>
            </div>

            {/* Languages & Teaching */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-muted-green)] mb-4">Languages & Teaching</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Native Language *
                  </label>
                  <select
                    name="nativeLanguage"
                    value={trainerForm.nativeLanguage}
                    onChange={handleTrainerChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                  >
                    <option value="">Select your native language</option>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Other Languages You Speak
                  </label>
                  <input
                    type="text"
                    name="otherLanguages"
                    value={trainerForm.otherLanguages}
                    onChange={handleTrainerChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                    placeholder="e.g., English, Spanish, French"
                  />
                </div>
              </div>
            </div>

            {/* Languages You Can Teach */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Languages You Can Teach * (Select all that apply)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {[
                  'German', 'Spanish', 'French', 'Italian', 'Portuguese', 'Dutch', 'Russian', 
                  'Chinese', 'Japanese', 'Korean', 'Arabic', 'Turkish', 'English', 'Hindi', 
                  'Bengali', 'Urdu', 'Persian', 'Hebrew', 'Greek', 'Latin'
                ].map((language) => (
                  <label key={language} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={trainerForm.teachableLanguages.includes(language.toLowerCase())}
                      onChange={() => handleLanguageChange(language.toLowerCase())}
                      className="rounded border-gray-300 text-[var(--color-muted-green)] focus:ring-[var(--color-muted-green)]"
                    />
                    <span className="text-sm text-gray-700">{language}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Experience & Certifications */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-muted-green)] mb-4">Experience & Certifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Teaching Experience *
                  </label>
                  <select
                    name="teachingExperience"
                    value={trainerForm.teachingExperience}
                    onChange={handleTrainerChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                  >
                    <option value="">Select experience level</option>
                    <option value="no-experience">No teaching experience</option>
                    <option value="less-than-1-year">Less than 1 year</option>
                    <option value="1-3-years">1-3 years</option>
                    <option value="3-5-years">3-5 years</option>
                    <option value="5-10-years">5-10 years</option>
                    <option value="more-than-10-years">More than 10 years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certifications & Qualifications
                  </label>
                  <input
                    type="text"
                    name="certifications"
                    value={trainerForm.certifications}
                    onChange={handleTrainerChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all"
                    placeholder="e.g., TEFL, CELTA, DELTA, University degree"
                  />
                </div>
              </div>
            </div>

            {/* Documents */}
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-muted-green)] mb-4">Documents</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resume/CV * (PDF, DOC, DOCX - Max 5MB)
                </label>
                <input
                  type="file"
                  name="resume"
                  onChange={handleTrainerChange}
                  accept=".pdf,.doc,.docx"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--color-muted-green)] file:text-white hover:file:bg-[var(--color-muted-green)]/90"
                />
                <p className="text-xs text-gray-500 mt-1">No file chosen</p>
              </div>
            </div>

            {/* Additional Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Additional Information
              </label>
              <textarea
                name="message"
                value={trainerForm.message}
                onChange={handleTrainerChange}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent transition-all resize-none"
                placeholder="Any additional information about your teaching style, availability, or specializations?"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[var(--color-muted-green)] text-white py-4 px-6 rounded-xl font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TrainerModal; 