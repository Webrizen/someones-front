import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const EnglishCourses = () => {
  useEffect(() => {
    // Redirect to the backend courses page
    window.location.href = 'https://backend.tunalismus.in/courses';
  }, []);

  return (
    <>
      <Helmet>
        <title>English Courses - Tunalismus</title>
        <meta name="description" content="Redirecting to English language courses..." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-soft-blue)] flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
          <p>Taking you to our English language courses.</p>
        </div>
      </div>
    </>
  );
};

export default EnglishCourses; 