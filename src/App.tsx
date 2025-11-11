import React, { lazy, Suspense } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageLoader } from './components/LoadingSpinner';

// Lazy load components for better performance
const Hero = lazy(() => import('./components/Hero').then(m => ({ default: m.Hero })));
const OriginStory = lazy(() => import('./components/OriginStory').then(m => ({ default: m.OriginStory })));
const CareerTimeline = lazy(() => import('./components/CareerTimeline').then(m => ({ default: m.CareerTimeline })));
const CurrentWork = lazy(() => import('./components/CurrentWork').then(m => ({ default: m.CurrentWork })));
const GitSecure = lazy(() => import('./components/GitSecure').then(m => ({ default: m.GitSecure })));
const ArticlesSection = lazy(() => import('./components/ArticlesSection').then(m => ({ default: m.ArticlesSection })));
const OpenSource = lazy(() => import('./components/OpenSource').then(m => ({ default: m.OpenSource })));
const Philosophy = lazy(() => import('./components/Philosophy').then(m => ({ default: m.Philosophy })));
const SpeakingCommunity = lazy(() => import('./components/SpeakingCommunity').then(m => ({ default: m.SpeakingCommunity })));
const Contact = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));

// Premium Enhancement Components
const CustomCursor = lazy(() => import('./components/CustomCursor').then(m => ({ default: m.CustomCursor })));
const ThemeSwitcher = lazy(() => import('./components/ThemeSwitcher').then(m => ({ default: m.ThemeSwitcher })));
const FloatingCTA = lazy(() => import('./components/FloatingCTA').then(m => ({ default: m.FloatingCTA })));
const LoadingScreen = lazy(() => import('./components/LoadingScreen').then(m => ({ default: m.LoadingScreen })));
const SocialProof = lazy(() => import('./components/SocialProof').then(m => ({ default: m.SocialProof })));
const BentoProjects = lazy(() => import('./components/BentoProjects').then(m => ({ default: m.BentoProjects })));
const EasterEggs = lazy(() => import('./components/EasterEggs').then(m => ({ default: m.EasterEggs })));
const LiveMetrics = lazy(() => import('./components/LiveMetrics').then(m => ({ default: m.LiveMetrics })));
const SmoothScroll = lazy(() => import('./components/SmoothScroll').then(m => ({ default: m.SmoothScroll })));
const ScrollProgress = lazy(() => import('./components/ScrollProgress').then(m => ({ default: m.ScrollProgress })));
const MicroInteractions = lazy(() => import('./components/MicroInteractions').then(m => ({ default: m.MicroInteractions })));
const NavigationDots = lazy(() => import('./components/NavigationDots').then(m => ({ default: m.NavigationDots })));
const MobileNav = lazy(() => import('./components/MobileNav').then(m => ({ default: m.MobileNav })));
const TouchGestures = lazy(() => import('./components/TouchGestures').then(m => ({ default: m.TouchGestures })));
const KeyboardShortcuts = lazy(() => import('./components/KeyboardShortcuts').then(m => ({ default: m.KeyboardShortcuts })));

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
          {/* Loading Experience */}
          <LoadingScreen />
          
          {/* Scroll Progress Bar */}
          <ScrollProgress />
          
          {/* Custom Cursor (Desktop only) */}
          <CustomCursor />
          
          {/* Navigation Dots (Desktop) */}
          <NavigationDots />
          
          {/* Mobile Navigation */}
          <MobileNav />
          
          {/* Touch Gestures (Mobile) */}
          <TouchGestures />
          
          {/* Theme Switcher */}
          <ThemeSwitcher />
          
          {/* Floating CTA */}
          <FloatingCTA />
          
          {/* Keyboard Shortcuts */}
          <KeyboardShortcuts />
          
          {/* Easter Eggs */}
          <EasterEggs />
          
          {/* Smooth Scroll Handler */}
          <SmoothScroll />
          
          {/* Micro Interactions */}
          <MicroInteractions />
          
          {/* Main Content with IDs for navigation */}
          <div id="hero">
            <Hero />
          </div>
          
          <div id="origin">
            <OriginStory />
          </div>
          
          <div id="career">
            <CareerTimeline />
          </div>
          
          {/* Live Metrics Dashboard */}
          <LiveMetrics />
          
          <div id="work">
            <CurrentWork />
            <GitSecure />
          </div>
          
          {/* Bento Grid Projects */}
          <BentoProjects />
          
          <div id="articles">
            <ArticlesSection />
          </div>
          
          <OpenSource />
          <Philosophy />
          
          {/* Social Proof Section */}
          <SocialProof />
          
          <SpeakingCommunity />
          
          <div id="contact">
            <Contact />
          </div>
        </div>
      </Suspense>
    </ErrorBoundary>
  );
}
