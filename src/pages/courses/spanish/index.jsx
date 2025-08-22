import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const SpanishCourses = () => {
  useEffect(() => {
    window.location.href = 'https://backend.tunalismus.in/courses';
  }, []);

  return (
    <>
      <Helmet>
        <title>Spanish Courses - Tunalismus</title>
        <meta name="description" content="Redirecting to Spanish language courses..." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-soft-blue)] flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
          <p>Taking you to our Spanish language courses.</p>
        </div>
      </div>
    </>
  );
};

export default SpanishCourses; 