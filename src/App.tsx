import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { CartView } from './components/CartView';
import { WishlistView } from './components/WishlistView';
import { ProductDetailsView } from './components/ProductDetailsView';
import { PrivacyView, TermsView } from './components/LegalViews';
import { QuickViewModal } from './components/QuickViewModal';
import { CustomCursor } from './components/CustomCursor';
import { LuxuryLoader } from './components/LuxuryLoader';
import { ArrowUp, MessageCircle, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';

// Unified Store Shell that reads from Context
const AppStoreShell: React.FC = () => {
  const { currentPage, notification, navigateTo } = useApp();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [siteLoaded, setSiteLoaded] = useState(false);

  // Initialize Lenis Inertia Smooth Scroll
  useEffect(() => {
    if (!siteLoaded) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom Apple-like cubic feel
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [siteLoaded]);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConciergeChat = () => {
    const text = `Hello VELORA Concierge Desk,\n\nI am reviewing your premium digital wardrobe portfolio. Please connect me to a custom stylist.\n\nThank You.`;
    const escaped = encodeURIComponent(text);
    window.open(`https://wa.me/918199819994?text=${escaped}`, '_blank');
  };

  // Switch display views based on active navigation State
  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView />;
      case 'shop':
      case 'men':
      case 'women':
      case 'new-arrivals':
      case 'best-sellers':
        return <ShopView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'cart':
        return <CartView />;
      case 'wishlist':
        return <WishlistView />;
      case 'product-details':
        return <ProductDetailsView />;
      case 'privacy':
        return <PrivacyView />;
      case 'terms':
        return <TermsView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div id="app-root-shell" className="min-h-screen bg-[#F8F6F2] text-[#111111] flex flex-col transition-colors duration-300 relative select-none">
      
      {/* Dynamic luxury loading screen intro sequence */}
      <AnimatePresence>
        {!siteLoaded && (
          <LuxuryLoader onComplete={() => setSiteLoaded(true)} />
        )}
      </AnimatePresence>

      {/* Elite Cursor Spotlight for non-touch responsive systems */}
      <CustomCursor />

      {/* Premium Top Navigation header */}
      <Header />

      {/* Main View Render area with fluid page layout fade transitions */}
      <main id="view-render-window" className="grow mt-14 sm:mt-16">
        <AnimatePresence mode="wait">
          {siteLoaded && (
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderCurrentView()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Elegant footer section */}
      <Footer />

      {/* Persistent floating triggers: Back to Top and WhatsApp Concierge */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3 items-end">
        
        {/* Back To Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              id="back-to-top-btn"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleScrollToTop}
              className="p-3 bg-black dark:bg-zinc-800 text-white dark:text-zinc-200 border border-zinc-900 dark:border-zinc-700 hover:bg-[#C9A96E] dark:hover:bg-[#C9A96E] hover:text-white transition-all shadow-md active:scale-90"
              aria-label="Scroll Back To Top"
            >
              <ArrowUp className="w-4.5 h-4.5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Global Floating WhatsApp Direct Stylist Concierge */}
        <motion.button
          id="floating-concierge-chat"
          className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg flex items-center justify-center gap-2 font-mono text-[10px] tracking-widest uppercase font-bold active:scale-95 group transition-all"
          onClick={handleConciergeChat}
          style={{ cursor: 'pointer' }}
          whileHover={{ scale: 1.05 }}
        >
          <MessageCircle className="w-5 h-5 fill-current text-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap">
            STYLE CONCIERGE
          </span>
        </motion.button>

      </div>

      {/* Floating Notification Toast overlay for Cart & Wishlist confirmations */}
      <AnimatePresence>
        {notification && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="fixed bottom-6 left-6 z-50 p-4.5 bg-black/90 dark:bg-zinc-900/95 backdrop-blur-md border border-[#C9A96E] text-white flex items-center gap-3.5 shadow-xl max-w-sm"
          >
            <div className="w-7 h-7 rounded-full bg-[#C9A96E]/20 flex items-center justify-center text-[#C9A96E]">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
            </div>
            <div className="text-left flex-1">
              <span className="text-[9px] font-mono tracking-widest text-[#C9A96E] uppercase font-bold block">VELORA CONCIERGE</span>
              <p className="text-xs font-sans text-zinc-100 font-normal leading-normal">{notification}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Quick View Modal Overlay context */}
      <QuickViewModal />

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppStoreShell />
    </AppProvider>
  );
}
