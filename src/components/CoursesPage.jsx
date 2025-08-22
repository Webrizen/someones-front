import React, { useState } from 'react';
import ContactModal from './ContactModal';

const CoursesPage = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [filters, setFilters] = useState({
    level: '',
    language: '',
    startDate: '',
    endDate: '',
    courseStartDate: '',
    courseEndDate: ''
  });

  const [courses] = useState([
    {
      id: 1,
      title: "English A1 - Beginner",
      language: "English",
      level: "A1",
      startDate: "2024-01-15",
      endDate: "2024-03-15",
      courseStartDate: "2024-01-15",
      courseEndDate: "2024-03-15",
      description: "Perfect for those starting their English learning journey",
      price: "$299",
      duration: "8 weeks"
    },
    {
      id: 2,
      title: "English A2 - Elementary",
      language: "English",
      level: "A2",
      startDate: "2024-02-01",
      endDate: "2024-04-01",
      courseStartDate: "2024-02-01",
      courseEndDate: "2024-04-01",
      description: "Build basic English communication skills",
      price: "$349",
      duration: "8 weeks"
    },
    {
      id: 3,
      title: "English B1 - Intermediate",
      language: "English",
      level: "B1",
      startDate: "2024-01-20",
      endDate: "2024-05-20",
      courseStartDate: "2024-01-20",
      courseEndDate: "2024-05-20",
      description: "Develop intermediate English proficiency",
      price: "$449",
      duration: "16 weeks"
    },
    {
      id: 4,
      title: "English B2 - Upper Intermediate",
      language: "English",
      level: "B2",
      startDate: "2024-03-01",
      endDate: "2024-06-01",
      courseStartDate: "2024-03-01",
      courseEndDate: "2024-06-01",
      description: "Achieve upper-intermediate English fluency",
      price: "$549",
      duration: "12 weeks"
    },
    {
      id: 5,
      title: "Spanish A1 - Beginner",
      language: "Spanish",
      level: "A1",
      startDate: "2024-02-15",
      endDate: "2024-04-15",
      courseStartDate: "2024-02-15",
      courseEndDate: "2024-04-15",
      description: "Start your Spanish learning journey",
      price: "$299",
      duration: "8 weeks"
    },
    {
      id: 6,
      title: "Spanish A2 - Elementary",
      language: "Spanish",
      level: "A2",
      startDate: "2024-03-01",
      endDate: "2024-05-01",
      courseStartDate: "2024-03-01",
      courseEndDate: "2024-05-01",
      description: "Build confidence in basic Spanish conversation",
      price: "$349",
      duration: "8 weeks"
    },
    {
      id: 7,
      title: "French B1 - Intermediate",
      language: "French",
      level: "B1",
      startDate: "2024-01-20",
      endDate: "2024-05-20",
      courseStartDate: "2024-01-20",
      courseEndDate: "2024-05-20",
      description: "Master intermediate French communication",
      price: "$499",
      duration: "16 weeks"
    },
    {
      id: 8,
      title: "German C1 - Advanced",
      language: "German",
      level: "C1",
      startDate: "2024-03-01",
      endDate: "2024-08-01",
      courseStartDate: "2024-03-01",
      courseEndDate: "2024-08-01",
      description: "Achieve advanced German proficiency",
      price: "$699",
      duration: "20 weeks"
    }
  ]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleEnroll = (course) => {
    setSelectedCourse(course);
    setIsEnquiryModalOpen(true);
  };

  const filteredCourses = courses.filter(course => {
    return (
      (!filters.level || course.level === filters.level) &&
      (!filters.language || course.language === filters.language) &&
      (!filters.startDate || course.startDate >= filters.startDate) &&
      (!filters.endDate || course.endDate <= filters.endDate) &&
      (!filters.courseStartDate || course.courseStartDate >= filters.courseStartDate) &&
      (!filters.courseEndDate || course.courseEndDate <= filters.courseEndDate)
    );
  });

  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const languages = ["English", "Spanish", "French", "German"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-[var(--color-muted-green)] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Language Courses</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Discover our comprehensive language learning programs designed to help you achieve fluency
          </p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Filter Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Level Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
              <select
                value={filters.level}
                onChange={(e) => handleFilterChange('level', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent"
              >
                <option value="">All Levels</option>
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>

            {/* Language Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
              <select
                value={filters.language}
                onChange={(e) => handleFilterChange('language', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent"
              >
                <option value="">All Languages</option>
                {languages.map(language => (
                  <option key={language} value={language}>{language}</option>
                ))}
              </select>
            </div>

            {/* Start Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent"
              />
            </div>

            {/* End Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent"
              />
            </div>

            {/* Course Start Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Course Start Date</label>
              <input
                type="date"
                value={filters.courseStartDate}
                onChange={(e) => handleFilterChange('courseStartDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent"
              />
            </div>

            {/* Course End Date Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Course End Date</label>
              <input
                type="date"
                value={filters.courseEndDate}
                onChange={(e) => handleFilterChange('courseEndDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-muted-green)] focus:border-transparent"
              />
            </div>
          </div>

          {/* Clear Filters Button */}
          <div className="mt-6">
            <button
              onClick={() => setFilters({
                level: '',
                language: '',
                startDate: '',
                endDate: '',
                courseStartDate: '',
                courseEndDate: ''
              })}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
                  <span className="text-2xl font-bold text-[var(--color-muted-green)]">{course.price}</span>
                </div>
                
                <p className="text-gray-600 mb-4">{course.description}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Language:</span>
                    <span className="text-sm font-medium">{course.language}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Level:</span>
                    <span className="text-sm font-medium">{course.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Duration:</span>
                    <span className="text-sm font-medium">{course.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Start Date:</span>
                    <span className="text-sm font-medium">{new Date(course.startDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">End Date:</span>
                    <span className="text-sm font-medium">{new Date(course.endDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleEnroll(course)}
                  className="w-full bg-[var(--color-muted-green)] text-white py-3 rounded-lg font-semibold hover:bg-[var(--color-dusty-rose)] transition-colors"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No courses found</h3>
            <p className="text-gray-600">Try adjusting your filters to find more courses.</p>
          </div>
        )}
      </div>

      {/* Contact Modal for Course Enrollment */}
      <ContactModal 
        isOpen={isEnquiryModalOpen} 
        onClose={() => {
          setIsEnquiryModalOpen(false);
          setSelectedCourse(null);
        }}
        initialTab="individual"
        selectedCourse={selectedCourse}
        showOnlyIndividual={true}
      />
    </div>
  );
};

export default CoursesPage; 