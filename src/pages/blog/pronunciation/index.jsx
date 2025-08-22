import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const PronunciationBlog = () => {
  useEffect(() => {
    // Redirect to the resources pronunciation practice page
    window.location.href = '/resources/pronunciation-practice';
  }, []);

  return (
    <>
      <Helmet>
        <title>Pronunciation Practice - Tunalismus</title>
        <meta name="description" content="Redirecting to pronunciation practice resources..." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-soft-blue)] flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
          <p>Taking you to our pronunciation practice resources.</p>
        </div>
      </div>
    </>
  );
};

export default PronunciationBlog; 