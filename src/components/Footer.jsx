export default function Footer({ onOpenTrainerModal }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[var(--color-muted-green)] text-white relative overflow-hidden z-20">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5 z-0">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-[var(--color-soft-blue)] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-48 h-48 bg-[var(--color-dusty-rose)] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-30">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            
            {/* Company Info */}
            <div className="lg:col-span-1 space-y-4">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-[var(--color-dusty-rose)] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <h3 className="text-xl font-bold text-white">Tunalismus</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Transform your language learning journey with personalized, human-centered teaching methods. Learn with love, patience, and real connections that last a lifetime.
              </p>
              <div className="flex space-x-4 mt-6">
                <a href="https://instagram.com/tunalismus" aria-label="Follow us on Instagram" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--color-dusty-rose)] transition-colors duration-300 group">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-gray-300 group-hover:text-white">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zM12 7a5 5 0 100 10 5 5 0 000-10zm5.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0z" />
                  </svg>
                </a>
                <a href="https://linkedin.com/company/tunalismus" aria-label="Connect on LinkedIn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--color-dusty-rose)] transition-colors duration-300 group">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-gray-300 group-hover:text-white">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="https://twitter.com/tunalismus" aria-label="Follow us on Twitter" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--color-dusty-rose)] transition-colors duration-300 group">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-gray-300 group-hover:text-white">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="https://youtube.com/tunalismus" aria-label="Subscribe to our YouTube channel" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[var(--color-dusty-rose)] transition-colors duration-300 group">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5 text-gray-300 group-hover:text-white">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
              <nav className="space-y-3">
                <a href="/about" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">About Sama</a>
                <a href="/teaching-method" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Teaching Method</a>
                <a href="/success-stories" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Success Stories</a>
                <a href="/contact" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Contact</a>
                <button
                  onClick={onOpenTrainerModal}
                  className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm font-medium text-left w-full"
                >
                  👨‍🏫 Become a Trainer
                </button>
              </nav>
            </div>

            {/* Language Courses */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-6">Language Courses</h3>
              <nav className="space-y-3">
                <a href="/courses/english" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">English Language</a>
                <a href="/courses/spanish" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Spanish Language</a>
                <a href="/courses/french" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">French Language</a>
                <a href="/courses/german" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">German Language</a>
                <a href="/courses/business-english" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Business English</a>
                <a href="/courses/ielts-preparation" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">IELTS Preparation</a>
              </nav>
            </div>

            {/* Resources & Blog */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-6">Resources & Blog</h3>
              <nav className="space-y-3">
                <a href="/resources" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Educational Resources</a>
                <a href="/blog/grammar-guides" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Grammar Guides</a>
                <a href="/blog/pronunciation" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Pronunciation Practice</a>
                <a href="/resources/free-worksheets" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Free Worksheets</a>
                <a href="/resources/vocabulary-builders" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Vocabulary Builders</a>
                <a href="/community" className="block text-gray-300 hover:text-[var(--color-dusty-rose)] transition-colors duration-300 text-sm">Learning Community</a>
              </nav>
            </div>
          </div>

          {/* Contact Information Bar */}
          <div className="border-t border-white/10 mt-12 pt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-3">
                <div className="w-8 h-8 bg-[var(--color-dusty-rose)] rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Location</p>
                  <p className="text-gray-300 text-xs">Hyderabad, India</p>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-3">
                <div className="w-8 h-8 bg-[var(--color-dusty-rose)] rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Email</p>
                  <p className="text-gray-300 text-xs">hello@tunalismus.com</p>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-3">
                <div className="w-8 h-8 bg-[var(--color-dusty-rose)] rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Response Time</p>
                  <p className="text-gray-300 text-xs">Within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                &copy; {currentYear} Tunalismus. All rights reserved. Empowering language learners worldwide.
              </div>
              <nav className="flex flex-wrap gap-6 text-sm">
                <a href="/privacy" className="text-gray-400 hover:text-[var(--color-dusty-rose)] transition-colors duration-300">Privacy Policy</a>
                <a href="/terms" className="text-gray-400 hover:text-[var(--color-dusty-rose)] transition-colors duration-300">Terms of Service</a>
                <a href="/refund" className="text-gray-400 hover:text-[var(--color-dusty-rose)] transition-colors duration-300">Refund Policy</a>
                <a href="/sitemap" className="text-gray-400 hover:text-[var(--color-dusty-rose)] transition-colors duration-300">Sitemap</a>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
