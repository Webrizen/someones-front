// Analytics utility functions
export const trackEvent = (eventName, parameters = {}) => {
  // Track with Google Analytics
  if (typeof window !== 'undefined' && window.gtag) {
    try {
      window.gtag('event', eventName, parameters);
    } catch (error) {
      console.warn('Google Analytics error:', error);
    }
  }
  
  // Track with Vercel Analytics (temporarily disabled to prevent 400 errors)
  // if (typeof window !== 'undefined' && window.va) {
  //   try {
  //     window.va('event', {
  //       name: eventName,
  //       data: parameters
  //     });
  //   } catch (error) {
  //     console.warn('Vercel Analytics error:', error);
  //   }
  // }
  
  // Console log for development
  if (process.env.NODE_ENV === 'development') {
    console.log('Analytics Event:', eventName, parameters);
  }
};

// Predefined event tracking functions
export const trackPageView = (pageName) => {
  trackEvent('page_view', {
    page_title: pageName,
    page_location: window.location.href
  });
};

export const trackButtonClick = (buttonName, location = 'unknown') => {
  trackEvent('button_click', {
    button_name: buttonName,
    location: location
  });
};

export const trackFormSubmission = (formName) => {
  trackEvent('form_submission', {
    form_name: formName
  });
};

export const trackScrollDepth = (depth) => {
  trackEvent('scroll_depth', {
    depth_percentage: depth
  });
};

export const trackFishAnimation = (action) => {
  trackEvent('fish_animation', {
    action: action // 'start', 'complete', 'reset'
  });
};

export const trackModalOpen = (modalName) => {
  trackEvent('modal_open', {
    modal_name: modalName
  });
};

export const trackEmailSignup = (source) => {
  trackEvent('email_signup', {
    source: source // 'newsletter', 'contact', 'footer'
  });
};

export const trackCourseInterest = (courseName) => {
  trackEvent('course_interest', {
    course_name: courseName
  });
}; 