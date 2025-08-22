import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

const GrammarGuidesBlog = () => {
  useEffect(() => {
    // Redirect to the resources grammar guides page
    window.location.href = '/resources/grammar-guides';
  }, []);

  return (
    <>
      <Helmet>
        <title>Grammar Guides - Tunalismus</title>
        <meta name="description" content="Redirecting to comprehensive grammar guides..." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-soft-blue)] flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
          <p>Taking you to our comprehensive grammar guides.</p>
        </div>
      </div>
    </>
  );
};

export default GrammarGuidesBlog; 