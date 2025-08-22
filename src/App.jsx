import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import Dolphin from './components/Dolphin';
import HorizontalScrollCarousel from './components/HorizontalScrollCarousel';
import TeachingPhilosophySection from './components/TeachingPhilosophySection';
import FAQ from './components/Faq';
import { TextAnimate } from './components/TextAnimate';
import ContactModal from './components/ContactModal';
import TrainerModal from './components/TrainerModal';
import StableGlobe from './components/StableGlobe';
import TestFishPage from './components/TestFishPage';
import CoursesPage from './components/CoursesPage';
import LanguageLearningTips from './pages/resources/language-learning-tips';
import GrammarGuides from './pages/resources/grammar-guides';
import PronunciationPractice from './pages/resources/pronunciation-practice';
import FreeWorksheets from './pages/resources/free-worksheets';
import VocabularyBuilders from './pages/resources/vocabulary-builders';
import LearningCommunity from './pages/resources/learning-community';
import EducationalResources from './pages/resources';
import SuccessStories from './pages/success-stories';
import TeachingMethod from './pages/teaching-method';
import About from './pages/about';
import Contact from './pages/contact';
import Blog from './pages/blog';
import Community from './pages/community';
import GrammarGuidesBlog from './pages/blog/grammar-guides';
import PronunciationBlog from './pages/blog/pronunciation';
import PrivacyPolicy from './pages/privacy';
import TermsOfService from './pages/terms';
import RefundPolicy from './pages/refund';
import Sitemap from './pages/sitemap';
import BubbleEffect from './components/BubbleEffect';
import Navbar from './components/navbar';
import Footer from './components/Footer.jsx';
import Globe3D from './components/earth-globe.jsx';

import { trackEvent, trackButtonClick, trackModalOpen, trackScrollDepth, trackFishAnimation } from './utils/analytics';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTrainerModalOpen, setIsTrainerModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState('home');
  const [navbarHidden, setNavbarHidden] = useState(false);

  // Simple routing
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/test-fish') {
      setCurrentPage('test-fish');
    } else if (path === '/courses') {
      setCurrentPage('courses');
    } else if (path === '/resources') {
      setCurrentPage('educational-resources');
    } else if (path === '/resources/language-learning-tips') {
      setCurrentPage('language-learning-tips');
    } else if (path === '/resources/grammar-guides') {
      setCurrentPage('grammar-guides');
    } else if (path === '/resources/pronunciation-practice') {
      setCurrentPage('pronunciation-practice');
    } else if (path === '/resources/free-worksheets') {
      setCurrentPage('free-worksheets');
    } else if (path === '/resources/vocabulary-builders') {
      setCurrentPage('vocabulary-builders');
    } else if (path === '/resources/learning-community') {
      setCurrentPage('learning-community');
    } else if (path === '/success-stories') {
      setCurrentPage('success-stories');
    } else if (path === '/teaching-method') {
      setCurrentPage('teaching-method');
    } else if (path === '/about') {
      setCurrentPage('about');
    } else if (path === '/contact') {
      setCurrentPage('contact');
    } else if (path === '/blog') {
      setCurrentPage('blog');
    } else if (path === '/community') {
      setCurrentPage('community');
    } else if (path === '/blog/grammar-guides') {
      setCurrentPage('grammar-guides-blog');
    } else if (path === '/blog/pronunciation') {
      setCurrentPage('pronunciation-blog');
    } else if (path === '/privacy') {
      setCurrentPage('privacy');
    } else if (path === '/terms') {
      setCurrentPage('terms');
    } else if (path === '/refund') {
      setCurrentPage('refund');
    } else if (path === '/sitemap') {
      setCurrentPage('sitemap');
    } else {
      setCurrentPage('home');
    }
  }, []);
  const [fishSwimming, setFishSwimming] = useState(false);
  const [swimProgress, setSwimProgress] = useState(0);
  const [fishPosition, setFishPosition] = useState('hidden'); // 'hidden', 'swimming', 'hero'
  const [hasSwumOnce, setHasSwumOnce] = useState(() => {
    // Check localStorage to see if fish has swum once before
    return localStorage.getItem('fishHasSwumOnce') === 'true';
  }); // Track if fish has swum once
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMouseFollowing, setIsMouseFollowing] = useState(false);
  const [fishAnimationPaused, setFishAnimationPaused] = useState(false);

  // Dynamic community statistics
  const [activeLearners, setActiveLearners] = useState(0);
  const [languagesTaught, setLanguagesTaught] = useState(3);
  const [successRate, setSuccessRate] = useState(90);

  // Globe configuration
  const globeConfig = {
    pointSize: 4,
    globeColor: "#000000",
    showAtmosphere: true,
    atmosphereColor: "#FFFFFF",
    atmosphereAltitude: 0.1,
    emissive: "#062056",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(255,255,255,0.9)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    arcTime: 1000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 22.3193, lng: 114.1694 },
    autoRotate: true,
    autoRotateSpeed: 0.9,
  };

  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];
  const sampleArcs = [
    {
      order: 1,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -22.9068,
      endLng: -43.1729,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 1,
      startLat: 28.6139,
      startLng: 77.209,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 1,
      startLat: -19.885592,
      startLng: -43.951191,
      endLat: -1.303396,
      endLng: 36.852443,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: 35.6762,
      endLng: 139.6503,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 3.139,
      endLng: 101.6869,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 2,
      startLat: -15.785493,
      startLng: -47.909029,
      endLat: 36.162809,
      endLng: -115.119411,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -33.8688,
      startLng: 151.2093,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: 21.3099,
      startLng: -157.8581,
      endLat: 40.7128,
      endLng: -74.006,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 3,
      startLat: -6.2088,
      startLng: 106.8456,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 11.986597,
      startLng: 8.571831,
      endLat: -15.595412,
      endLng: -56.05918,
      arcAlt: 0.5,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: -34.6037,
      startLng: -58.3816,
      endLat: 22.3193,
      endLng: 114.1694,
      arcAlt: 0.7,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 4,
      startLat: 51.5072,
      startLng: -0.1276,
      endLat: 48.8566,
      endLng: -2.3522,
      arcAlt: 0.1,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 14.5995,
      startLng: 120.9842,
      endLat: 51.5072,
      endLng: -0.1276,
      arcAlt: 0.3,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 1.3521,
      startLng: 103.8198,
      endLat: -33.8688,
      endLng: 151.2093,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
    {
      order: 5,
      startLat: 34.0522,
      startLng: -118.2437,
      endLat: 48.8566,
      endLng: -2.3522,
      arcAlt: 0.2,
      color: colors[Math.floor(Math.random() * (colors.length - 1))],
    },
  ];

  const openModal = () => {
    setIsModalOpen(true);
    setNavbarHidden(true);
    trackModalOpen('contact_modal');
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setNavbarHidden(false);
  };

  const openTrainerModal = () => {
    setIsTrainerModalOpen(true);
    setNavbarHidden(true);
    trackModalOpen('trainer_modal');
  };
  const closeTrainerModal = () => {
    setIsTrainerModalOpen(false);
    setNavbarHidden(false);
  };


  
  // Function to reset fish state (for testing - can be removed in production)
  const resetFishState = () => {
    localStorage.removeItem('fishHasSwumOnce');
    setHasSwumOnce(false);
    resetFishToLogo();
  };

  // Reset fish to hidden position
  const resetFishToHidden = () => {
    setFishPosition('hidden');
    setFishSwimming(false);
    setSwimProgress(0);
  };

  const handleFishSwim = () => {
    // Only swim if it hasn't swum once yet
    if (hasSwumOnce) {
      return; // Don't swim again, just stay in current position
    }
    
    // Track fish animation start
    trackFishAnimation('start');
    
    // Reset to hidden position first
    setFishPosition('hidden');
    setFishSwimming(false);
    setSwimProgress(0);
    
    // Small delay to ensure hidden position is set, then start swimming
    setTimeout(() => {
      setFishSwimming(true);
      setFishPosition('swimming');
      
      const startTime = performance.now(); // Use performance.now() for more precise timing
      const duration = 4000; // 4 seconds for smoother animation
      
      let lastFrameTime = 0;
      const frameInterval = 1000 / 60; // Target 60fps
      
        const animate = (currentTime) => {
    // Check if globe section is in view - if so, pause fish animation to prevent conflicts
    const globeSection = document.querySelector('[data-globe-section]');
    if (globeSection) {
      const rect = globeSection.getBoundingClientRect();
      const isGlobeVisible = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isGlobeVisible) {
        // Pause fish animation when globe is visible to prevent WebGL conflicts
        setFishAnimationPaused(true);
        return;
      }
    }
    
    // Check if fish should pause animation in the "Language Learning, Designed for Real Life" section
    const fishStopSection = document.querySelector('[data-fish-stop-section]');
    if (fishStopSection) {
      const rect = fishStopSection.getBoundingClientRect();
      const isInStopSection = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (isInStopSection) {
        // Pause fish animation when in the stop section
        setFishAnimationPaused(true);
        return;
      }
    }
    
    // Resume animation if it was paused
    if (fishAnimationPaused) {
      setFishAnimationPaused(false);
    }
    
    // Throttle to 60fps for consistent animation
    if (currentTime - lastFrameTime < frameInterval) {
      requestAnimationFrame(animate);
      return;
    }
    lastFrameTime = currentTime;
    
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // If animation is paused, don't update progress
    if (fishAnimationPaused) {
      requestAnimationFrame(animate);
      return;
    }
    
    // Simplified smooth easing - cubic ease-in-out for consistent motion
    const smoothProgress = progress < 0.5 
      ? 4 * progress * progress * progress 
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    
    setSwimProgress(smoothProgress);
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      // Smooth transition to settling state
              setTimeout(() => {
          setFishPosition('settling');
          setTimeout(() => {
            setFishPosition('hero');
            setHasSwumOnce(true); // Mark that fish has completed its first swim
            localStorage.setItem('fishHasSwumOnce', 'true'); // Persist to localStorage
            trackFishAnimation('complete'); // Track fish animation completion
          }, 500); // 500ms settling time
        }, 200); // 200ms pause before settling
    }
  };
      
      requestAnimationFrame(animate);
    }, 150); // Slightly longer delay for better state reset
  };

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Calculate scroll progress but stop before footer area
          const totalHeight = document.documentElement.scrollHeight;
          const viewHeight = window.innerHeight;
          const scrollY = window.scrollY;
          
          // Estimate footer height and create boundary to stop fish animation before footer
          const footerHeight = Math.min(800, viewHeight * 0.8); // Approximate footer height
          const mainContentHeight = totalHeight - footerHeight - viewHeight;
          
          // Calculate progress only for main content area (exclude footer)
          const p = mainContentHeight > 0 ? scrollY / mainContentHeight : 0;
          
          const clampedProgress = Math.max(0, Math.min(0.85, p));
          setScrollProgress(clampedProgress);
          
          // Trigger fish swim animation on first scroll if not swum yet
          if (!hasSwumOnce && scrollY > 50 && fishPosition === 'hidden') {
            handleFishSwim();
          }
          
          // Check if globe section is in view and pause other animations if needed
          const globeSection = document.querySelector('[data-globe-section]');
          if (globeSection) {
            const rect = globeSection.getBoundingClientRect();
            const isGlobeVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            // Add a class to body when globe is visible to help coordinate animations
            if (isGlobeVisible) {
              document.body.classList.add('globe-visible');
            } else {
              document.body.classList.remove('globe-visible');
            }
          }
          
          // Check if fish should pause animation in the "Language Learning, Designed for Real Life" section
          const fishStopSection = document.querySelector('[data-fish-stop-section]');
          if (fishStopSection) {
            const rect = fishStopSection.getBoundingClientRect();
            const isInStopSection = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isInStopSection) {
              setFishAnimationPaused(true);
            } else {
              setFishAnimationPaused(false);
            }
          }
          
          // Track scroll depth at key milestones
          if (clampedProgress >= 0.25 && scrollProgress < 0.25) {
            trackScrollDepth(25);
          } else if (clampedProgress >= 0.50 && scrollProgress < 0.50) {
            trackScrollDepth(50);
          } else if (clampedProgress >= 0.75 && scrollProgress < 0.75) {
            trackScrollDepth(75);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse tracking for fish following
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Check if fish should stop following cursor in the "Language Learning, Designed for Real Life" section
      const fishStopSection = document.querySelector('[data-fish-stop-section]');
      if (fishStopSection) {
        const rect = fishStopSection.getBoundingClientRect();
        const isInStopSection = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInStopSection) {
          // Disable mouse following when in the stop section
          setIsMouseFollowing(false);
          return;
        }
      }
      
      // Convert mouse position to normalized coordinates (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1; // Invert Y axis
      
      setMousePosition({ x, y });
      
      // Enable mouse following when mouse moves and fish is in hero mode
      if (fishPosition === 'hero' && !isMouseFollowing) {
        setIsMouseFollowing(true);
      }
    };

    const handleMouseLeave = () => {
      // Disable mouse following when mouse leaves window
      setIsMouseFollowing(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isMouseFollowing, fishPosition]);

  // Ensure fish starts at correct position on component mount
  useEffect(() => {
    if (hasSwumOnce) {
      // If fish has swum once before, start directly in hero position
      setFishPosition('hero');
      setFishSwimming(false);
      setSwimProgress(0);
    } else {
      // If first visit, start hidden and trigger swim on scroll
      resetFishToHidden();
    }
  }, [hasSwumOnce]);

  // Track page view on component mount
  useEffect(() => {
    trackEvent('page_view', {
      page_title: 'Tunalismus - Language Learning',
      page_location: window.location.href
    });
  }, []);



  // Easing for smoothness
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => {
    // Add small buffer to prevent micro-stutters
    const result = a + (b - a) * t;
    return Math.abs(result) < 0.001 ? 0 : result;
  };

  // Enhanced swimming path with jumping effects and more dynamic movement
  const swimKF = [
    { pos: [0, 0, -10], rot: [0, 0, 0] },                          // Start hidden
    { pos: [0, 0.5, 2.0], rot: [0, 0.2 * Math.PI, 0] },           // Appear and start swimming
    { pos: [-0.4, 0.3, 1.8], rot: [0, 0.4 * Math.PI, 0] },        // Swim left and down
    { pos: [-0.6, 0.6, 1.6], rot: [0, 0.6 * Math.PI, 0] },        // Jump up!
    { pos: [0.2, 0.8, 1.4], rot: [0, 0.8 * Math.PI, 0] },         // Swim right and up
    { pos: [0.5, 0.2, 1.2], rot: [0, 1.0 * Math.PI, 0] },         // Swim down
    { pos: [0.1, 0.7, 1.0], rot: [0, 1.2 * Math.PI, 0] },         // Jump up again!
    { pos: [-0.2, 0.3, 0.8], rot: [0, 1.4 * Math.PI, 0] },        // Swim down
    { pos: [0, -0.8, 0.6], rot: [0, 1.5 * Math.PI, 0] },          // Final hero position
  ];

  // ⬇️ Keyframes: edit these to place the whale for each phase/section
  // Fish animation stops before footer area - final position is comfortable in main content
  const KF = [
    { pos: [0.0, -0.8, 1.5], rot: [0, 0.00 * Math.PI, 0] },    // start (hero section)
    { pos: [2.0, 0.5, -1.0], rot: [0, 1.90 * Math.PI, 0] },    // move right (about section)
    { pos: [0.0, 0.3, -1.0], rot: [0, 1.00 * Math.PI, 0] },    // center (services section)
    { pos: [-1.5, 0.6, -1.0], rot: [0, 1.50 * Math.PI, 0] },   // left (testimonials)
    { pos: [0.5, -0.2, 0.8], rot: [0, 1.80 * Math.PI, 0] },    // final position (stays in main content, not footer)
  ];

  // Compute piecewise position/rotation along keyframes
  const segs = KF.length - 1;
  const scaled = scrollProgress * segs;
  const i = Math.max(0, Math.min(segs - 1, Math.floor(scaled)));
  const tLocal = easeInOut(scaled - i);
  const from = KF[i];
  const to = KF[i + 1];

  // Base position from scroll
  const basePosition = [
    lerp(from.pos[0], to.pos[0], tLocal),
    lerp(from.pos[1], to.pos[1], tLocal),
    lerp(from.pos[2], to.pos[2], tLocal),
  ];

  // Add mouse following when enabled and fish is in hero mode
  const mouseInfluence = isMouseFollowing && fishPosition === 'hero' ? 1.5 : 0; // Optimized mouse influence for smooth following
  
  const positionOverride = [
    basePosition[0] + mousePosition.x * mouseInfluence,
    basePosition[1] + mousePosition.y * mouseInfluence,
    basePosition[2],
  ];
  // Base rotation from scroll
  const baseRotation = [
    lerp(from.rot[0], to.rot[0], tLocal),
    lerp(from.rot[1], to.rot[1], tLocal),
    lerp(from.rot[2], to.rot[2], tLocal),
  ];

  // Force fish to always face the direction it's moving, but prevent back profile
  let targetRotation = baseRotation;
  
  // Calculate movement direction
  const deltaX = positionOverride[0] - basePosition[0];
  const deltaY = positionOverride[1] - basePosition[1];
  
  // Always calculate the angle to face movement direction
  if (Math.abs(deltaX) > 0.001 || Math.abs(deltaY) > 0.001) {
    const angle = Math.atan2(deltaY, deltaX);
    
    // Constrain rotation to prevent showing back profile - more restrictive
    // Keep fish facing forward (0) or slightly left/right, but never backwards
    let constrainedAngle = angle;
    
    // More restrictive constraints: only allow fish to face forward or slightly left/right
    // Constrain to a smaller range: -π/4 to π/4 (about -45° to +45°) to prevent back profile
    if (constrainedAngle < -Math.PI / 4) {
      constrainedAngle = -Math.PI / 4; // Maximum left turn
    } else if (constrainedAngle > Math.PI / 4) {
      constrainedAngle = Math.PI / 4; // Maximum right turn
    }
    
    // Force immediate rotation to face the direction
    targetRotation = [
      baseRotation[0],
      constrainedAngle,
      baseRotation[2]
    ];
  } else {
    // If no movement, face right by default (positive X direction)
    targetRotation = [
      baseRotation[0],
      0, // Face right
      baseRotation[2]
    ];
  }
  
  const rotationOverride = targetRotation;

  // Swimming animation position
  const swimSegs = swimKF.length - 1;
  const swimScaled = swimProgress * swimSegs;
  const swimI = Math.max(0, Math.min(swimSegs - 1, Math.floor(swimScaled)));
  const swimTLocal = easeInOut(swimScaled - swimI);
  const swimFrom = swimKF[swimI];
  const swimTo = swimKF[swimI + 1];

  const swimPosition = [
    lerp(swimFrom.pos[0], swimTo.pos[0], swimTLocal),
    lerp(swimFrom.pos[1], swimTo.pos[1], swimTLocal),
    lerp(swimFrom.pos[2], swimTo.pos[2], swimTLocal),
  ];
  const swimRotation = [
    lerp(swimFrom.rot[0], swimTo.rot[0], swimTLocal),
    lerp(swimFrom.rot[1], swimTo.rot[1], swimTLocal),
    lerp(swimFrom.rot[2], swimTo.rot[2], swimTLocal),
  ];

  // Determine fish position and scale based on state
  const getFishConfig = () => {
    switch (fishPosition) {
      case 'hidden':
        return {
          position: [0, 0, -10], // Hidden behind camera
          rotation: [0, 0, 0],
          scale: 0.0025,
          tiltAmount: 0,
          zIndex: -1 // Hidden
        };
      case 'swimming':
        // Ultra-smooth scale transition with custom easing
        const startScale = 0.0025; // Logo scale (small)
        const endScale = 0.01;     // Hero scale (larger)
        
        // Custom scale easing - slower growth at start and end
        let scaleProgress = swimProgress;
        if (scaleProgress < 0.3) {
          scaleProgress = scaleProgress * 0.4; // Very slow start
        } else if (scaleProgress < 0.7) {
          scaleProgress = 0.12 + (scaleProgress - 0.3) * 1.2; // Normal growth
        } else {
          scaleProgress = 0.6 + (scaleProgress - 0.7) * 0.6; // Gentle finish
        }
        
        const currentScale = lerp(startScale, endScale, easeInOut(scaleProgress));
        
        return {
          position: swimPosition,
          rotation: swimRotation,
          scale: currentScale, // Ultra-smooth scale transition
          tiltAmount: lerp(0, 0.5, swimProgress * 0.8), // Gradual tilt increase
          zIndex: 20 // Always behind content during swimming
        };
      case 'settling':
        // Intermediate state for smooth transition to hero mode
        return {
          position: [0, -0.8, 1.5], // Fixed at final swimming position
          rotation: [0, 1.5 * Math.PI, 0], // Match final rotation
          scale: 0.01, // Final scale
          tiltAmount: 0.8, // Reduced tilt for settling
          zIndex: 20 // Will transition to lower z-index when moving to hero state
        };
      case 'hero':
        // Smart z-index management: fish behind interactive content, above images
        let heroZIndex;
        if (scrollProgress > 0.8) {
          heroZIndex = 5; // BEHIND all content: Footer area
        } else if (scrollProgress > 0.7) {
          heroZIndex = 5; // BEHIND all content: Community section
        } else if (scrollProgress > 0.6) {
          heroZIndex = 5; // BEHIND all content: Pricing section (cards/buttons)
        } else if (scrollProgress > 0.5) {
          heroZIndex = 5; // BEHIND all content: Pricing section (cards/buttons)
        } else if (scrollProgress > 0.4) {
          heroZIndex = 5; // BEHIND all content: FAQ section (interactive elements)
        } else if (scrollProgress > 0.3) {
          heroZIndex = 5; // BEHIND all content: Testimonials section (cards)
        } else if (scrollProgress > 0.2) {
          heroZIndex = 5; // BEHIND white background: Language Learning section
        } else {
          heroZIndex = 15; // ABOVE images, BELOW text: Hero section
        }
        
        return {
          position: positionOverride,
          rotation: rotationOverride,
          scale: 0.01,
          tiltAmount: 1.15,
          zIndex: heroZIndex // Dynamic z-index based on scroll position
        };
      default:
        return {
          position: [0, 0, -10],
          rotation: [0, 0, 0],
          scale: 0.0025,
          tiltAmount: 0,
          zIndex: -1
        };
    }
  };

  const fishConfig = getFishConfig();

  // Render test fish page if on that route
  if (currentPage === 'test-fish') {
    return <TestFishPage />;
  }

  // Render courses page if on that route
  if (currentPage === 'courses') {
    return <CoursesPage />;
  }

  // Render resource pages
  if (currentPage === 'language-learning-tips') {
    return <LanguageLearningTips />;
  }

  if (currentPage === 'grammar-guides') {
    return <GrammarGuides />;
  }

  if (currentPage === 'pronunciation-practice') {
    return <PronunciationPractice />;
  }

  if (currentPage === 'free-worksheets') {
    return <FreeWorksheets />;
  }

  if (currentPage === 'vocabulary-builders') {
    return <VocabularyBuilders />;
  }

  if (currentPage === 'learning-community') {
    return <LearningCommunity />;
  }

  if (currentPage === 'educational-resources') {
    return <EducationalResources />;
  }

  if (currentPage === 'success-stories') {
    return <SuccessStories />;
  }

  if (currentPage === 'teaching-method') {
    return <TeachingMethod />;
  }

  if (currentPage === 'about') {
    return <About />;
  }

  if (currentPage === 'contact') {
    return <Contact />;
  }

  if (currentPage === 'blog') {
    return <Blog />;
  }

  if (currentPage === 'community') {
    return <Community />;
  }

  if (currentPage === 'grammar-guides-blog') {
    return <GrammarGuidesBlog />;
  }

  if (currentPage === 'pronunciation-blog') {
    return <PronunciationBlog />;
  }

  if (currentPage === 'privacy') {
    return <PrivacyPolicy />;
  }

  if (currentPage === 'terms') {
    return <TermsOfService />;
  }

  if (currentPage === 'refund') {
    return <RefundPolicy />;
  }

  if (currentPage === 'sitemap') {
    return <Sitemap />;
  }

  return (
    <>
      {/* SEO Meta Tags and Analytics */}
      <Helmet>
        {/* Primary Meta Tags */}
        <title>Tunalismus - Learn Languages the Human Way with Sema</title>
        <meta name="title" content="Tunalismus - Learn Languages the Human Way with Sema" />
        <meta name="description" content="Transform your language learning journey with personalized coaching from Sema. Discover effective methods, join our global community, and achieve fluency through human connection." />
        <meta name="keywords" content="language learning, online tutoring, personalized coaching, language courses, fluency, Sema, Tunalismus, language community" />
        <meta name="author" content="Sema - Tunalismus" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://tunalismus.com/" />
        <meta property="og:title" content="Tunalismus - Learn Languages the Human Way with Sema" />
        <meta property="og:description" content="Transform your language learning journey with personalized coaching from Sema. Discover effective methods, join our global community, and achieve fluency through human connection." />
        <meta property="og:image" content="https://tunalismus.com/og-image.jpg" />
        <meta property="og:site_name" content="Tunalismus" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://tunalismus.com/" />
        <meta property="twitter:title" content="Tunalismus - Learn Languages the Human Way with Sema" />
        <meta property="twitter:description" content="Transform your language learning journey with personalized coaching from Sema. Discover effective methods, join our global community, and achieve fluency through human connection." />
        <meta property="twitter:image" content="https://tunalismus.com/twitter-image.jpg" />
        
        {/* Additional Meta Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#4F7CAC" />
        <meta name="msapplication-TileColor" content="#4F7CAC" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Tunalismus" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://tunalismus.com/" />
        
        {/* Favicon */}
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon.png" />
        
        {/* Google Analytics */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${import.meta.env.VITE_GA_MEASUREMENT_ID || 'GA_MEASUREMENT_ID'}`}></script>
        <script>
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${import.meta.env.VITE_GA_MEASUREMENT_ID || 'GA_MEASUREMENT_ID'}', {
              page_title: 'Tunalismus - Language Learning',
              page_location: window.location.href,
              send_page_view: true
            });
          `}
        </script>
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Tunalismus",
              "description": "Transform your language learning journey with personalized coaching from Sema. Discover effective methods, join our global community, and achieve fluency through human connection.",
              "url": "https://tunalismus.com",
              "logo": "https://tunalismus.com/logo.png",
              "founder": {
                "@type": "Person",
                "name": "Sema",
                "jobTitle": "Language Learning Coach",
                "description": "Experienced language learning coach dedicated to helping students achieve fluency through personalized methods and human connection."
              },
              "serviceType": "Language Learning Coaching",
              "areaServed": "Worldwide",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Language Learning Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Discovery Session",
                      "description": "Free initial consultation to assess your language learning goals"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Individual Coaching",
                      "description": "Personalized one-on-one language learning sessions"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Intensive Program",
                      "description": "Comprehensive language learning program for rapid progress"
                    }
                  }
                ]
              }
            }
          `}
        </script>
      </Helmet>

      <main className='relative'>
        {/* Navbar */}
        <Navbar 
          onFishSwim={handleFishSwim} 
          fishSwimming={fishSwimming} 
          hasSwumOnce={hasSwumOnce} 
          isHidden={navbarHidden}
        />
      
      {/* FISH ANIMATION CANVAS - PERFECT POSITIONING PRESERVED */}
      <div className='fixed w-full h-full pointer-events-none' style={{ zIndex: fishConfig.zIndex, position: 'fixed', top: 0, left: 0 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} shadows>
          <Environment preset="city" />
          <Dolphin
            modelPath="/stylized_fish_model.glb"
            scrollProgress={scrollProgress}
            startPosition={[0, 0, 0]}
            endPosition={[0, 0, 0]}
            startRotation={[0, 0, 0]}
            endRotation={[0, 0, 0]}
            tiltAmount={fishConfig.tiltAmount}
            scale={fishConfig.scale * 300}
            positionOverride={fishConfig.position}
            rotationOverride={fishConfig.rotation}
            onLoadProgress={() => {}}
            onLoadStatus={() => {}}
          />
          <BubbleEffect 
            fishPosition={fishConfig.position} 
            fishSwimming={fishSwimming} 
          />
        </Canvas>
      </div>



      {/* First Section */}
      <div className="w-full p-5 transition-all duration-500 ease-in-out"
        style={{
          padding: `${20 - scrollProgress * 20}px`,
        }}
      >
        <section id="home" className="relative h-[95vh] rounded-4xl bg-[var(--color-muted-green)] overflow-hidden">
          <img src="/bg.png" alt="Background" className="absolute w-full h-full object-cover rounded-4xl blur-md z-0 border-0" />
          <div className="container mx-auto px-4 md:py-16 py-12 relative z-50">
            <div className="max-w-6xl mx-auto">
              <h1 className="text-2xl sm:text-3xl md:text-[4rem] lg:text-[5rem] font-bold text-center mb-8 md:mb-12 text-[var(--color-warm-gray)] uppercase leading-tight">
              <TextAnimate by="word" animation="slideUp" startOnView={true}  delay={0.6} duration={0.9}>
                  Personalized Language Learning for You
              </TextAnimate>
            </h1>
              
              <div className="mb-12 md:mb-16">
                <div className="text-base sm:text-lg md:text-xl lg:text-2xl text-center text-[var(--color-warm-gray)] mb-8 md:mb-10 leading-relaxed px-4 sm:px-6 max-w-4xl mx-auto">
                  <TextAnimate animation="blurIn" by="line" startOnView={true}  delay={0.8} duration={0.9}>
                    Hi there! I'm Sema, and I'm here to guide you on your language learning journey with love, patience, and caring mentorship.
                  </TextAnimate>
                </div>
              </div>
              
              <div className="text-center mb-8 md:mb-12 px-4">
                <div className="relative group">
                  {/* Advanced particle system */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                    {/* Morphing shapes */}
                    <div className="absolute -top-4 -left-4 w-6 h-6 bg-gradient-to-br from-[var(--color-dusty-rose)] to-pink-400 transform rotate-45 group-hover:animate-spin group-hover:scale-125 transition-all duration-1000 ease-out"></div>
                    <div className="absolute -top-2 -right-6 w-4 h-8 bg-gradient-to-b from-[var(--color-soft-blue)] to-cyan-400 transform rotate-12 group-hover:animate-bounce group-hover:rotate-45 transition-all duration-800 delay-100"></div>
                    <div className="absolute -bottom-4 left-1/2 w-4 h-4 bg-gradient-to-r from-[var(--color-muted-green)] to-emerald-400 rounded-full transform -translate-x-1/2 group-hover:animate-pulse group-hover:scale-150 transition-all duration-600 delay-200"></div>
                    <div className="absolute top-1/2 -right-6 w-3 h-3 bg-gradient-to-br from-yellow-400 to-orange-400 transform rotate-45 group-hover:scale-200 group-hover:rotate-180 transition-all duration-900 delay-300"></div>
                    
                    {/* Floating geometric elements */}
                    <div className="absolute -top-6 left-1/3 w-2 h-2 bg-purple-400 rounded-full group-hover:animate-ping group-hover:scale-200 transition-all duration-500 delay-400"></div>
                    <div className="absolute -bottom-6 right-1/3 w-2 h-2 bg-orange-400 rounded-full group-hover:animate-ping group-hover:scale-200 transition-all duration-500 delay-500"></div>
                    <div className="absolute top-1/4 -left-6 w-2 h-2 bg-teal-400 rounded-full group-hover:animate-ping group-hover:scale-200 transition-all duration-500 delay-600"></div>
                    <div className="absolute bottom-1/4 -right-6 w-2 h-2 bg-indigo-400 rounded-full group-hover:animate-ping group-hover:scale-200 transition-all duration-500 delay-700"></div>
                    
                    {/* Rotating rings */}
                    <div className="absolute top-1/2 left-1/2 w-8 h-8 border-2 border-[var(--color-dusty-rose)] rounded-full transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:animate-spin transition-all duration-1000 delay-200"></div>
                    <div className="absolute top-1/2 left-1/2 w-12 h-12 border border-[var(--color-soft-blue)] rounded-full transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:animate-spin group-hover:animate-reverse transition-all duration-1200 delay-400"></div>
                  </div>
                  
                  {/* Main button with advanced effects */}
                  <button 
                    onClick={() => {
                      openModal();
                      trackButtonClick('hero_cta', 'hero_section');
                    }}
                    className="relative w-full max-w-[340px] h-16 px-4 sm:px-8 bg-gradient-to-r from-[var(--color-warm-gray)] via-[var(--color-warm-gray)]/95 to-[var(--color-warm-gray)] rounded-full font-bold text-center text-[var(--color-muted-green)] flex items-center justify-center shadow-lg mx-auto group-hover:shadow-2xl group-hover:shadow-[var(--color-muted-green)]/30 transition-all duration-700 ease-out cursor-pointer overflow-hidden border-2 border-transparent group-hover:border-[var(--color-muted-green)]/20"
                  >
                    {/* Animated background patterns */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-dusty-rose)] via-[var(--color-soft-blue)] to-[var(--color-muted-green)] opacity-0 group-hover:opacity-15 transition-all duration-700 ease-out"></div>
                    
                    {/* Morphing ripple effect */}
                    <div className="absolute inset-0 bg-white/30 rounded-full scale-0 group-hover:scale-110 transition-all duration-1000 ease-out"></div>
                    
                    {/* Animated border glow */}
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--color-dusty-rose)] via-[var(--color-soft-blue)] to-[var(--color-muted-green)] opacity-0 group-hover:opacity-30 blur-sm transition-all duration-700 ease-out"></div>
                    
                    {/* Button content with enhanced animations */}
                    <div className="relative z-10 flex items-center gap-2 sm:gap-4">
                      <span className="text-sm sm:text-base lg:text-lg font-bold group-hover:scale-105 transition-transform duration-300 text-center">Let's connect through the love of language</span>
                      
                      {/* Advanced animated arrow */}
                      <div className="relative w-6 h-6 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-500 ease-out">
                        <svg className="w-6 h-6 text-[var(--color-muted-green)] group-hover:text-[var(--color-dusty-rose)] transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                    
                    {/* Enhanced click indicator */}
                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300">
                      <div className="bg-gradient-to-r from-black/90 to-gray-800/90 text-white text-sm px-4 py-2 rounded-full whitespace-nowrap shadow-lg border border-white/20 backdrop-blur-sm">
                        ✨ Click here to start your journey! ✨
                      </div>
                    </div>
                    
                    {/* Floating sparkles */}
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-2 left-1/4 text-yellow-400 opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-700 delay-100">✨</div>
                      <div className="absolute top-4 right-1/3 text-pink-400 opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-700 delay-200">💫</div>
                      <div className="absolute bottom-2 left-1/3 text-blue-400 opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-700 delay-300">⭐</div>
                      <div className="absolute bottom-4 right-1/4 text-green-400 opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-700 delay-400">🌟</div>
                    </div>
                  </button>
                  
                  {/* Advanced particle system */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-1.5 h-1.5 bg-gradient-to-r from-[var(--color-dusty-rose)] to-pink-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping group-hover:scale-150 transition-all duration-800 delay-100"></div>
                    <div className="absolute top-3 right-1/3 w-1.5 h-1.5 bg-gradient-to-r from-[var(--color-soft-blue)] to-cyan-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping group-hover:scale-150 transition-all duration-800 delay-200"></div>
                    <div className="absolute bottom-0 left-1/3 w-1.5 h-1.5 bg-gradient-to-r from-[var(--color-muted-green)] to-emerald-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping group-hover:scale-150 transition-all duration-800 delay-300"></div>
                    <div className="absolute bottom-3 right-1/4 w-1.5 h-1.5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping group-hover:scale-150 transition-all duration-800 delay-400"></div>
                  </div>
                  
                  {/* Morphing background shapes */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-all duration-1000 ease-out">
                    <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-gradient-to-br from-[var(--color-dusty-rose)]/20 to-[var(--color-soft-blue)]/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-150 group-hover:rotate-180 transition-all duration-1200 ease-out"></div>
                  </div>
                </div>
              </div>
              
                            <div className="text-center max-w-4xl mx-auto mb-12">
                <div className="bg-white/10 backdrop-blur-sm p-8 pt-6 pb-12 rounded-3xl border border-white/20">
                  <p className="text-lg md:text-xl text-[var(--color-warm-gray)] italic leading-relaxed">
                    "I believe every person has a unique story to tell, and language is the bridge that connects us all. Let me help you find your voice in a new language."
                  </p>
                </div>
              </div>
            </div>
          </div>
          

        </section>
      </div>

      {/* Second Section */}
      <section id="about" className="py-12 md:py-20 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-5 relative z-50">
          {/* Decorative elements */}
          <div className="absolute left-0 w-1/3 h-[600px] bg-[var(--color-soft-blue)] opacity-5 -z-10 rounded-full blur-3xl" />
          <div className="absolute right-0 top-1/4 w-1/4 h-[400px] bg-[var(--color-muted-green)] opacity-5 -z-10 rounded-full blur-3xl" />

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-20 items-center">
            {/* Text content with creative layout */}
            <div className="flex-1 space-y-6 md:space-y-8 relative">
              <div className="relative">
                <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-[5.5rem] font-bold text-[var(--color-muted-green)] leading-tight">
                  <span className="block mb-2">About Me</span>
                  <span className="block pl-8 text-2xl sm:text-3xl md:text-5xl lg:text-[4.5rem]">My story with you.</span>
                </h2>
                <div className="absolute left-0 top-1/2 w-16 h-1 bg-[var(--color-dusty-rose)] transform -translate-y-1/2" />
              </div>

              <div className="space-y-6 md:space-y-8 max-w-2xl">
                <div className="relative pl-4 md:pl-8 border-l-4 border-[var(--color-soft-blue)]">
                  <p className="text-lg md:text-xl lg:text-2xl italic text-zinc-700 mb-4 md:mb-6 leading-relaxed">
                    I believe language learning is about more than memorizing grammar—it's about <span className="font-semibold text-[var(--color-muted-green)]">unlocking your potential to connect with the world</span>.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="bg-white p-4 md:p-6 rounded-2xl border border-zinc-100">
                    <h3 className="text-lg md:text-xl font-bold text-[var(--color-muted-green)] mb-3">My Journey</h3>
                    <p className="text-sm md:text-base text-zinc-700">
                      From my home in Hyderabad, I've created Tunalismus with one simple belief: languages are bridges to other cultures and to parts of yourself you never knew existed.
                    </p>
                  </div>

                  <div className="bg-white p-4 md:p-6 rounded-2xl border border-zinc-100">
                    <h3 className="text-lg md:text-xl font-bold text-[var(--color-muted-green)] mb-3">How I Teach</h3>
                    <p className="text-sm md:text-base text-zinc-700">
                      I create safe spaces where you can explore languages naturally, focusing on being heard and understood rather than just speaking perfectly.
                    </p>
                  </div>
                </div>

                <div className="bg-[var(--color-warm-gray)] bg-opacity-10 p-4 md:p-6 rounded-2xl">
                  <h3 className="text-lg md:text-xl font-bold text-[var(--color-muted-green)] mb-4">My Promise to You</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
                        </svg>
                        , title: 'I Listen', text: 'Every learner\'s journey is unique, and I honor that'
                      },
                      {
                        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                        </svg>
                        , title: 'I Guide', text: 'I support you with modern teaching infused with kindness and patience'
                      },
                      {
                        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 0 1-.657.643 48.39 48.39 0 0 1-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 0 1-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 0 0-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 0 1-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 0 0 .657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 0 1-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 0 0 5.427-.63 48.05 48.05 0 0 0 .582-4.717.532.532 0 0 0-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 0 0 .658-.663 48.422 48.422 0 0 0-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 0 1-.61-.58v0Z" />
                        </svg>
                        , title: 'I Adapt', text: 'Your pace and story shape every lesson I create for you'
                      }
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3 md:gap-4">
                        <span className="text-lg md:text-xl mt-1 flex-shrink-0">{item.icon}</span>
                        <div className="text-sm md:text-base">
                          <span className="font-semibold text-[var(--color-muted-green)]">{item.title}.</span> {item.text}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Image with creative frame */}
            <div className="w-full lg:w-1/2 xl:w-[45%] relative">
              <div className="relative group">

                {/* Image with hover effect */}
                <img
                  src="/sama.png"
                  alt="Sema, your language learning guide and friend"
                  className="relative z-10 w-full h-auto rounded-2xl transform group-hover:-translate-y-2 transition-all duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-tr from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-700 rounded-3xl" />
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-6 bg-[var(--color-dusty-rose)] text-white px-6 py-3 rounded-full shadow-lg z-20">
                  <span className="font-bold">Sema, Your Guide & Friend</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Third Section */}
      <section className="min-h-screen w-full bg-[var(--color-dusty-rose)] rounded-b-full">
        <div className="container mx-auto px-4 md:pt-32 pt-20 relative">
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-[6rem] font-bold text-center text-[var(--color-muted-green)] invert mb-4 md:mb-6">
            What I Offer You
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-[2rem] text-center text-[var(--color-warm-gray)] max-w-2xl mx-auto px-4">
            Explore my range of language courses designed to connect you with cultures and people in meaningful ways.
          </p>
          <HorizontalScrollCarousel />
        </div>
      </section>

      {/* Fourth Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-white relative z-10" data-fish-stop-section>
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-5 relative z-50" style={{ transform: 'translateZ(0)' }}>
          <div className="flex flex-col space-y-12 md:space-y-16">
            <div className="flex flex-col justify-center text-center mx-auto md:max-w-7xl space-y-4 md:space-y-5">
              <span className="rounded-lg bg-[var(--color-soft-blue)]/10 px-2.5 py-1 text-xs w-max mx-auto font-semibold tracking-wide text-[var(--color-muted-green)]">
                Why Choose Me
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[6rem] font-bold text-center text-[var(--color-muted-green)] leading-tight">
                Language Learning, Designed for Real Life
              </h1>
              <p className="text-gray-700 max-w-3xl mx-auto text-base md:text-lg lg:text-xl px-4">
                When you learn with me, it's never just about grammar—it's about connection, confidence, and being truly understood in the world.
              </p>
            </div>
            <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4 lg:items-center">
              {/* Feature 1 */}
              <div className="order-1 grid gap-10 sm:grid-cols-2 md:order-1 md:grid-cols-1 lg:order-1">
                <div className="flex flex-col space-y-6 justify-center md:justify-start">
                  <span className="p-2 rounded-md bg-[var(--color-soft-blue)]/10 text-[var(--color-soft-blue)] flex w-max">
                    {/* Personalized icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10 3.5a4 4 0 014 4c0 2-1.5 3.5-4 3.5S6 9.5 6 7.5a4 4 0 014-4zm2 9.5a8 8 0 01-8 0C4 15 10 15 12 13z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <h1 className="flex text-lg font-semibold capitalize text-gray-900">
                    Personalized Learning Experience
                  </h1>
                  <p className="text-sm font-light text-gray-700">
                    I adapt every lesson to your goals, pace, and story. You're not just a student—you're the center of our learning experience together.
                  </p>
                </div>
                <div className="flex flex-col space-y-6 justify-center md:justify-start">
                  <span className="p-2 rounded-md bg-[var(--color-muted-green)]/10 text-[var(--color-muted-green)] flex w-max">
                    {/* Community icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10 2a4 4 0 011 7.87V12a2 2 0 103.165 1.575A2.5 2.5 0 0010 14a2.5 2.5 0 00-4.165-2.425A2 2 0 109 12V9.87A4 4 0 0110 2z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <h1 className="flex text-lg font-semibold capitalize text-gray-900">
                    Welcoming Community
                  </h1>
                  <p className="text-sm font-light text-gray-700">
                    Learn with support and encouragement for every step. I've created a safe space where every learner feels valued and heard.
                  </p>
                </div>
              </div>
              {/* Center visual / 3D Globe */}
              <div className="flex items-center justify-center order-3 md:col-span-2 lg:order-2 lg:row-span-2 lg:h-full" data-globe-section>
                <div className="flex-1 relative bg-gradient-to-tr from-[var(--color-soft-blue)]/30 to-[var(--color-muted-green)]/50 py-8 rounded-lg aspect-[4/3] overflow-hidden">
                  <div className="w-full h-full relative globe-container">
                    <div className="absolute inset-0 bg-transparent">
                      <Globe3D modelPath="/earth/scene.gltf" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Feature 2 */}
              <div className="order-1 grid gap-10 sm:grid-cols-2 md:order-2 md:grid-cols-1 lg:order-3">
                <div className="flex flex-col space-y-6 justify-center md:justify-start">
                  <span className="p-2 rounded-md bg-[var(--color-dusty-rose)]/10 text-[var(--color-dusty-rose)] flex w-max">
                    {/* Real world icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path d="M2 10a8 8 0 1116 0A8 8 0 012 10zm8 6a6 6 0 100-12 6 6 0 000 12zm0-2a4 4 0 110-8 4 4 0 010 8z" />
                    </svg>
                  </span>
                  <h1 className="flex text-lg font-semibold capitalize text-gray-900">
                    Real-World Focus
                  </h1>
                  <p className="text-sm font-light text-gray-700">
                    I'll help you practice with conversations and scenarios you'll actually face in life, travel, and work—so you feel ready for the real world.
                  </p>
                </div>
                <div className="flex flex-col space-y-6 justify-center md:justify-start">
                  <span className="p-2 rounded-md bg-[var(--color-warm-gray)]/50 text-gray-700 flex w-max">
                    {/* Expertise icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3 8a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <h1 className="flex text-lg font-semibold capitalize text-gray-900">
                    Experience Across Cultures
                  </h1>
                  <p className="text-sm font-light text-gray-700">
                    Learn from someone who's taught and lived in multilingual environments around the world—I bring that rich experience to every lesson.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fifth Section */}
      <div className="relative z-10">
        <TeachingPhilosophySection />
      </div>

      {/* Sixth Section  */}
      <div className="relative z-10">
        <FAQ />
      </div>

      {/* Seventh Section  */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-5 relative z-50 backdrop-blur-3xl">
          <div className="w-full relative py-6 md:py-8 lg:py-10 px-4 sm:px-6 md:px-8 rounded-2xl bg-gradient-to-tr from-[var(--color-warm-gray)] to-[var(--color-soft-blue)]/20">
            {/* Top-right abstract accents */}
            <div className="absolute right-0 top-0 h-full w-full flex justify-end pointer-events-none">
              <div className="w-28 h-28 overflow-hidden flex rounded-xl relative blur-2xl">
                <span className="absolute w-16 h-16 -top-1 -right-1 bg-[var(--color-soft-blue)] rounded-md rotate-45" />
                <span className="absolute w-16 h-16 -bottom-1 -right-1 bg-[var(--color-muted-green)] rounded-md rotate-45" />
                <span className="absolute w-16 h-16 -bottom-1 -left-1 bg-[var(--color-dusty-rose)] rounded-md rotate-45" />
              </div>
            </div>
            {/* Bottom-left abstract accents */}
            <div className="absolute left-0 bottom-0 h-full w-full flex items-end pointer-events-none">
              <div className="w-28 h-28 overflow-hidden flex rounded-xl relative blur-2xl">
                <span className="absolute w-16 h-16 -top-1 -right-1 bg-[var(--color-soft-blue)] rounded-md rotate-45" />
                <span className="absolute w-16 h-16 -bottom-1 -right-1 bg-[var(--color-muted-green)] rounded-md rotate-45" />
                <span className="absolute w-16 h-16 -bottom-1 -left-1 bg-[var(--color-dusty-rose)] rounded-md rotate-45" />
              </div>
            </div>
            <div className="mx-auto text-center max-w-xl md:max-w-2xl relative space-y-6 md:space-y-8">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-lavender)] uppercase leading-tight">
                Ready to Start Your Language Journey with Me?
              </h1>
              <p className="text-gray-700 text-sm sm:text-base md:text-lg px-2">
                Book a free intro session with me or dive right in—discover language learning that's modern, kind, and made specifically for you.
              </p>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-[var(--color-dusty-rose)]/20">
                <p className="text-sm text-gray-600 mb-4">
                  💝 <strong>My Promise:</strong> I'll be with you every step of the way, celebrating your progress and supporting you through challenges.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row justify-center items-center flex-wrap mx-auto gap-3 sm:gap-4">
                <button 
                  onClick={openModal}
                  className="w-full sm:w-auto flex items-center justify-center h-12 px-4 sm:px-6 rounded-full bg-[var(--color-dusty-rose)] text-white border border-[var(--color-dusty-rose)] hover:bg-[var(--color-dusty-rose)]/90 transition-colors text-sm sm:text-base"
                >
                  Let's Start Together
                </button>
                <a href="#" className="w-full sm:w-auto flex items-center justify-center h-12 px-4 sm:px-6 rounded-full bg-[var(--color-muted-green)] text-[var(--color-warm-gray)] border border-[var(--color-muted-green)]/5 invert hover:bg-[var(--color-muted-green)]/90 transition-colors text-sm sm:text-base">
                  Learn More About Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eighth Section - Blog/Articles Preview */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--color-warm-gray)] to-white relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block bg-[var(--color-soft-blue)]/10 text-[var(--color-muted-green)] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Learning Resources
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--color-muted-green)] mb-4">
              Language Learning Tips & Guides
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
              Discover proven strategies, cultural insights, and practical tips to accelerate your language learning journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "5 Daily Habits That Will Transform Your Language Skills",
                excerpt: "Simple yet powerful daily routines that native speakers use to maintain fluency and continue growing their vocabulary.",
                category: "Learning Tips",
                readTime: "7 min read",
                image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop"
              },
              {
                title: "Cultural Context: Why Grammar Rules Aren't Everything",
                excerpt: "Understanding the cultural nuances behind language use and how context shapes meaning in real conversations.",
                category: "Cultural Insights",
                readTime: "5 min read",
                image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=250&fit=crop"
              },
              {
                title: "From Beginner to Conversational in 90 Days",
                excerpt: "A structured approach to reaching conversational level quickly while building solid foundations for long-term success.",
                category: "Study Plans",
                readTime: "10 min read",
                image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop"
              }
            ].map((article, index) => (
              <article key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <div className="relative overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[var(--color-dusty-rose)] text-white px-3 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl text-[var(--color-muted-green)] mb-3 group-hover:text-[var(--color-dusty-rose)] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{article.readTime}</span>
                    <div className="flex items-center text-[var(--color-dusty-rose)] font-medium text-sm">
                      Read more
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="/blog" className="inline-flex items-center px-8 py-4 bg-[var(--color-muted-green)] text-white rounded-full font-semibold hover:bg-[var(--color-muted-green)]/90 transition-colors duration-300">
              View All Articles
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Ninth Section - Course Pricing */}
      <section className="py-16 md:py-24 bg-[var(--color-muted-green)] text-white relative overflow-hidden z-10">
        <div className="absolute inset-0 opacity-10 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-soft-blue)] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[var(--color-dusty-rose)] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block bg-white/10 text-[var(--color-dusty-rose)] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Book Your Consultation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Start Your Language Journey
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-base md:text-lg">
              Let's discuss your language learning goals and create a personalized plan that works for you.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Individual Consultation",
                icon: "👤",
                description: "Perfect for personal language learning goals",
                features: [
                  "Personalized learning assessment",
                  "Custom study plan creation",
                  "Goal setting & timeline",
                  "Learning style evaluation",
                  "Cultural context discussion",
                  "Flexible scheduling options"
                ],
                cta: "Book Individual Consultation",
                popular: false,
                bgColor: "bg-white/5",
                formType: "individual",
                calUrl: "https://cal.com/tunalismus/personal-consultation"
              },
              {
                name: "Corporate Consultation",
                icon: "🏢",
                description: "Language training solutions for your organization",
                features: [
                  "Team needs assessment",
                  "Custom training programs",
                  "Corporate culture integration",
                  "Progress tracking systems",
                  "Flexible delivery options",
                  "ROI-focused approach"
                ],
                cta: "Book Corporate Consultation",
                popular: true,
                bgColor: "bg-[var(--color-dusty-rose)]",
                formType: "corporate",
                calUrl: "https://cal.com/tunalismus/corporate-consultation"
              },
              {
                name: "Education Institute Consultation",
                icon: "🎓",
                description: "Language programs for schools and institutions",
                features: [
                  "Curriculum development",
                  "Teacher training programs",
                  "Student assessment tools",
                  "Cultural exchange programs",
                  "Technology integration",
                  "Academic partnership opportunities"
                ],
                cta: "Book Institutional Consultation",
                popular: false,
                bgColor: "bg-white/5",
                formType: "school",
                calUrl: "https://cal.com/tunalismus/institutional-consultation"
              }
            ].map((plan, index) => (
              <div key={index} className={`relative rounded-2xl p-8 ${plan.bgColor} ${plan.popular ? 'ring-2 ring-[var(--color-dusty-rose)] scale-105' : ''} transition-all duration-300 hover:scale-105`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[var(--color-dusty-rose)] text-white px-4 py-2 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className="text-4xl mb-4">{plan.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-300 text-sm">{plan.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <svg className="w-5 h-5 text-[var(--color-dusty-rose)] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button 
                  onClick={() => {
                    // Track the booking event
                    trackEvent('consultation_booking', {
                      consultation_type: plan.formType,
                      section: 'pricing_section'
                    });
                    
                    // Redirect to specific Cal.com consultation
                    window.open(plan.calUrl, '_blank');
                  }}
                  className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-white text-[var(--color-muted-green)] hover:bg-gray-100' 
                      : 'bg-[var(--color-dusty-rose)] text-white hover:bg-[var(--color-dusty-rose)]/90'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 pt-8 border-t border-white/10">
            <p className="text-gray-300 text-sm">
              💝 All consultations are personalized to your specific needs and goals. 
              <br className="hidden sm:block" />
              <strong>Custom pricing</strong> based on your requirements and learning objectives.
            </p>
          </div>
        </div>
      </section>

      {/* Tenth Section - Newsletter & Community */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[var(--color-soft-blue)] to-[var(--color-dusty-rose)] relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-black/20 z-0"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Join Our Global Learning Community
            </h2>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Get weekly language learning tips, cultural insights, and exclusive resources delivered to your inbox. 
              Plus, connect with fellow language learners from around the world.
            </p>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold mb-2">{activeLearners.toLocaleString()}+</div>
                  <div className="text-white/80 text-sm">Active Learners</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">{languagesTaught}+</div>
                  <div className="text-white/80 text-sm">Languages Taught</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">{successRate}%</div>
                  <div className="text-white/80 text-sm">Success Rate</div>
                </div>
              </div>
            </div>
            
            <form className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-6">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-full text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/30 w-full sm:w-auto"
              />
              <button 
                type="submit"
                className="px-8 py-4 bg-white text-[var(--color-muted-green)] rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap"
              >
                Join Community
              </button>
            </form>
            
            <p className="text-white/70 text-sm">
              🎁 <strong>Welcome bonus:</strong> Get our "30-Day Language Challenge" guide when you join!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={closeModal} />

      {/* Trainer Modal */}
      <TrainerModal isOpen={isTrainerModalOpen} onClose={closeTrainerModal} />

      {/* Footer */}
      <Footer onOpenTrainerModal={openTrainerModal} />


    </main>
    </>
  );
}
