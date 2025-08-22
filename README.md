# Tunalismus - Language Learning Platform.

A modern, interactive language learning website featuring a 3D animated fish that guides visitors through the learning experience..

## Features

- 🐟 **3D Animated Fish**: Interactive fish animation with perfect positioning
- 📱 **Mobile Responsive**: Fully responsive design across all devices
- 🎯 **First-Visit Animation**: Special welcome animation for new visitors
- 📊 **Analytics Integration**: Vercel Analytics and Google Analytics
- 🔍 **SEO Optimized**: Comprehensive meta tags and structured data
- ⚡ **Performance Optimized**: Built with React + Vite for fast loading

## Tech Stack

- **Frontend**: React 18 + Vite
- **3D Graphics**: React Three Fiber + Three.js
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Analytics**: Vercel Analytics + Google Analytics
- **SEO**: React Helmet Async

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jayandra06/TUNALISMUS-PROD.git
cd tunalismus-v2
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your analytics IDs:
```env
VITE_GA_MEASUREMENT_ID=your_google_analytics_id_here
VITE_SITE_URL=https://your-domain.com
VITE_SITE_NAME=Tunalismus
```

5. Start the development server:
```bash
npm run dev
```

## Analytics Setup

### Vercel Analytics
- Automatically configured when deployed to Vercel
- No additional setup required
- Tracks page views, user interactions, and performance metrics

### Google Analytics
1. Create a Google Analytics 4 property
2. Get your Measurement ID (format: G-XXXXXXXXXX)
3. Add it to your `.env.local` file:
```env
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Custom Events Tracked
- Page views
- Button clicks
- Form submissions
- Scroll depth (25%, 50%, 75%)
- Fish animation events
- Modal interactions
- Email signups

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch
3. Analytics will be automatically configured

### Manual Deployment
1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting provider

## Fish Animation

The 3D fish animation is a key feature with the following characteristics:

- **Perfect Positioning**: `[-0.1, 1.05, 2.5]` with scale `0.0025`
- **First-Visit Only**: Swims from logo to hero position only on first visit
- **Scroll-Based Movement**: Moves based on page scroll after initial animation
- **Z-Index Management**: Appears behind content in later sections
- **Smooth Animation**: 60fps throttled animation with cubic easing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
