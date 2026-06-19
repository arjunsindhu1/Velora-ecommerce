import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';
import { 
  ShoppingBag, 
  Heart, 
  Menu, 
  X, 
  Search, 
  Sun, 
  Moon, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const { 
    currentPage, 
    navigateTo, 
    cart, 
    wishlist, 
    darkMode, 
    setDarkMode,
    searchQuery,
    setSearchQuery
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Monitor viewport position to switch headers from translucent to glassmorphic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: string) => {
    navigateTo(page as any);
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Shop', page: 'shop' },
    { label: 'Men', page: 'men' },
    { label: 'Women', page: 'women' },
    { label: 'New Arrivals', page: 'new-arrivals' },
    { label: 'Best Sellers', page: 'best-sellers' },
    { label: 'About Us', page: 'about' },
    { label: 'Contact Us', page: 'contact' }
  ];

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[#B89B5E]/30 z-50">
        <div 
          className="h-full bg-[#B89B5E] transition-all duration-150"
          style={{
            width: `${typeof window !== 'undefined' ? (window.scrollY / ((document.documentElement.scrollHeight || 1) - (window.innerHeight || 1))) * 100 : 0}%`
          }}
        />
      </div>

      <header 
        id="main-header"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 border-b ${
          scrolled 
            ? 'bg-[#F8F6F2]/90 backdrop-blur-md py-3.5 border-[#B89B5E]/15 shadow-sm' 
            : 'bg-transparent py-5 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <a href="#home" onClick={() => navigateTo('home')} className="outline-none">
            <Logo />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-700">
            {navLinks.map((link) => (
              <a
                key={link.page}
                id={`nav-${link.page}`}
                href={`#${link.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(link.page as any);
                }}
                className={`transition-colors duration-350 hover:text-[#B89B5E] relative py-1 ${
                  currentPage === link.page 
                    ? 'text-black font-bold' 
                    : ''
                }`}
              >
                {link.label}
                {currentPage === link.page && (
                  <motion.div 
                    layoutId="activeUnderline" 
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B89B5E]"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* System Access Indicators (Bag, Wishlist, Themes, Search, Mobile drawer trigger) */}
          <div className="flex items-center gap-3.5 lg:gap-5">
            
            {/* Search Icon Trigger Toggle */}
            <button
              id="search-toggle-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-zinc-700 hover:text-[#B89B5E] transition-colors"
              aria-label="Toggle Search bar"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist Icon with badges */}
            <button
              id="wishlist-nav-link"
              onClick={() => navigateTo('wishlist')}
              className="p-2 text-zinc-700 hover:text-[#B89B5E] transition-colors relative"
              aria-label="Wishlist items"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#B89B5E] text-white text-[8px] font-mono font-bold flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Icon with badges count */}
            <button
              id="cart-nav-link"
              onClick={() => navigateTo('cart')}
              className="p-2 text-zinc-700 hover:text-[#B89B5E] transition-colors relative"
              aria-label="Your shopping bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCartItems > 0 && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-[#B89B5E] text-white text-[8px] font-mono font-bold flex items-center justify-center rounded-full border border-zinc-100">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Mobile Nav Toggle */}
            <button
              id="drawer-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-800 hover:text-black transition-colors"
              aria-label="Toggle Side Drawer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>

        {/* Floating Expandable Search bar slider */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-full bg-[#F8F6F2] border-b border-zinc-200/60 shadow-md overflow-hidden"
            >
              <div className="max-w-3xl mx-auto px-6 py-4 flex gap-3 items-center">
                <Search className="w-4 h-4 text-zinc-400 shrink-0" />
                <input
                  id="navbar-search-input"
                  type="text"
                  placeholder="What luxury apparel coordinates are you searching for today?"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (currentPage !== 'shop') {
                      navigateTo('shop');
                    }
                  }}
                  className="w-full bg-transparent border-none py-1 text-sm font-sans focus:outline-none focus:ring-0 text-zinc-900 placeholder-zinc-400"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs font-mono text-zinc-400 hover:text-zinc-900"
                  >
                    CLEAR
                  </button>
                )}
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-xs font-mono tracking-wider font-semibold border-l border-zinc-200 pl-3 text-zinc-500 hover:text-black"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Slide Navigation and Layout Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Left Drawer panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[290px] bg-[#F8F6F2] border-r border-[#B89B5E]/20 z-40 p-6 lg:hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-zinc-200/60">
                  <Logo />
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-full hover:bg-zinc-200/50 transition-colors"
                  >
                    <X className="w-4 h-4 text-zinc-500" />
                  </button>
                </div>

                {/* Main page tags links */}
                <div className="mt-8 flex flex-col gap-5 font-mono text-xs uppercase tracking-widest">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.page}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <a
                        href={`#${link.page}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.page);
                        }}
                        className={`flex items-center justify-between py-1 transition-colors ${
                          currentPage === link.page 
                            ? 'text-[#B89B5E] font-bold' 
                            : 'text-zinc-800'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </motion.div>
                  ))}
                </div>

                {/* Additional custom links requested */}
                <div className="h-px bg-zinc-200/60 my-6" />

                <div className="flex flex-col gap-3 font-mono text-[11px] tracking-wider text-zinc-500">
                  <a href="#wishlist" onClick={() => handleNavClick('wishlist')} className="hover:text-black">MY WISHLIST</a>
                  <a href="#cart" onClick={() => handleNavClick('cart')} className="hover:text-black">SHOPPING BAG</a>
                  <a href="#privacy" onClick={() => handleNavClick('privacy')} className="hover:text-black">PRIVACY ACCORDS</a>
                  <a href="#terms" onClick={() => handleNavClick('terms')} className="hover:text-black">TERMS & COVENANTS</a>
                </div>
              </div>

              {/* Mobile Drawer Bottom signature metadata */}
              <div className="pt-6 border-t border-zinc-200/60 flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-[#B89B5E] font-medium text-[10px] font-mono tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>WEAR CONFIDENCE.</span>
                </div>
                <p className="text-[10px] font-mono text-zinc-400">© 2026 VELORA Inc.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
