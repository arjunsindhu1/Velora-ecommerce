import React, { useRef, useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, REVIEWS } from '../data/products';
import { ProductCard } from './ProductCard';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  Award,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Word-by-word letter reveal component for exquisite luxury feel
const RevealTitle: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const words = text.split(' ');
  return (
    <h1 className={`leading-[1.1] tracking-tight ${className}`}>
      {words.map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block mr-3 whitespace-nowrap overflow-hidden py-1">
          {word.split('').map((char, charIdx) => (
            <motion.span
              key={charIdx}
              className="inline-block transform-cpu"
              initial={{ y: '110%', rotate: 3 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{
                duration: 1.1,
                delay: 0.15 + (wordIdx * 0.08) + (charIdx * 0.02),
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
};

export const HomeView: React.FC = () => {
  const { navigateTo } = useApp();
  const carouselRef = useRef<HTMLDivElement>(null);
  
  // States
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  // Products filtering
  const bestSellers = PRODUCTS.filter(p => p.tags.includes('best-sellers')).slice(0, 6);
  const newArrivals = PRODUCTS.filter(p => p.tags.includes('new-arrivals')).slice(0, 4);

  // Mouse parallax motion restricted strictly to 10px limit
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const xPercent = e.clientX / window.innerWidth - 0.5;
      const yPercent = e.clientY / window.innerHeight - 0.5;
      setMousePos({
        x: xPercent * 10,
        y: yPercent * 10
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Draggable Carousel logic
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsMouseDown(true);
    if (carouselRef.current) {
      setStartX(e.pageX - carouselRef.current.offsetLeft);
      setScrollLeftState(carouselRef.current.scrollLeft);
    }
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMoveDrag = (e: React.MouseEvent) => {
    if (!isMouseDown) return;
    e.preventDefault();
    if (carouselRef.current) {
      const x = e.pageX - carouselRef.current.offsetLeft;
      const walk = (x - startX) * 1.5; // drag speed multiplier
      carouselRef.current.scrollLeft = scrollLeftState - walk;
    }
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 340; // width of a card roughly
      const currentScroll = carouselRef.current.scrollLeft;
      carouselRef.current.scrollTo({
        left: direction === 'left' ? currentScroll - scrollAmount : currentScroll + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div id="home-view" className="bg-[#F8F6F2] text-[#111111] font-sans overflow-hidden relative">

      {/* SECTION 1 – LUXURY CAMPAIGN HERO (Zara Studio & Jacquemus Split Layout) */}
      <section 
        id="hero-section"
        className="relative min-h-[90vh] lg:min-h-[95vh] w-full flex items-center pt-20 px-6 lg:px-16 pb-12 border-b border-zinc-200/50"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Left Content – Massive typography asymmetrical pairings with 10px mouse offset */}
          <motion.div 
            className="lg:col-span-6 flex flex-col items-start gap-8 select-none relative z-20"
            style={{ x: mousePos.x, y: mousePos.y }}
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B89B5E]" />
              <span className="text-[10px] font-mono tracking-[0.35em] text-[#B89B5E] font-bold uppercase">
                COUTURE ARCHETYPES &bull; AW26
              </span>
            </div>

            <div className="flex flex-col gap-1 text-left">
              <RevealTitle 
                text="A Study in Drapery."
                className="text-4xl sm:text-6xl md:text-[5.5rem] font-light text-[#111111] font-serif leading-none"
              />
              <p className="text-zinc-500 font-serif italic text-lg sm:text-2xl mt-4">
                Architecture built for the coordinates of physical drapes.
              </p>
            </div>

            <p className="text-zinc-650 font-sans text-xs sm:text-sm max-w-lg leading-relaxed font-normal tracking-wide">
              Fine tailored outlines constructed with high-density combed organic cotton loops and luxury silk wool fiber blends. Handloomed in unhurried Italian villages.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
              <button
                id="hero-shop-now"
                onClick={() => navigateTo('shop')}
                className="px-9 py-4 bg-[#111111] hover:bg-[#B89B5E] text-[#F8F6F2] hover:text-[#F8F6F2] text-[10px] font-mono font-bold tracking-[0.3em] uppercase transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">INVEST IN APPAREL</span>
                <span className="absolute inset-0 bg-[#B89B5E] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left -z-0" />
              </button>
              <button
                id="hero-explore"
                onClick={() => navigateTo('new-arrivals')}
                className="px-9 py-4 bg-transparent hover:bg-zinc-200/40 text-[#111111] border border-zinc-300 hover:border-[#B89B5E] text-[10px] font-mono tracking-[0.3em] uppercase transition-all duration-300"
              >
                EXPLORE EDITORIALS
              </button>
            </div>

            {/* Asymmetrical footer notes */}
            <div className="pt-2 border-t border-zinc-200/60 w-full flex justify-between text-[9px] font-mono text-zinc-400 tracking-wider">
              <span>DESIGNED IN EUROPE</span>
              <span>VERIFIED LUXURY IMPORT</span>
            </div>
          </motion.div>

          {/* Hero Right Content – Large Cinematic image with layered reveal zoom */}
          <div className="lg:col-span-6 relative w-full h-[55vh] lg:h-[75vh] group overflow-hidden bg-zinc-100">
            {/* Subtle mask animation reveal on load */}
            <motion.div 
              initial={{ scale: 1.12 }}
              animate={{ scale: 1.0 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full relative"
            >
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000"
                alt="Velora Editorial Campaign High-fashion"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[8s] ease-out-expo"
                referrerPolicy="no-referrer"
              />
              {/* Soft overlay gradient matching Warm Ivory theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#F8F6F2]/30 via-transparent to-transparent pointer-events-none" />
            </motion.div>
            
            {/* Elegant metadata stamp inside the photo frame */}
            <div className="absolute bottom-6 right-6 bg-[#F8F6F2] py-3.5 px-5 select-none border border-zinc-200/50 shadow-sm">
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#B89B5E] font-bold block">
                LOT No. 1290-AW
              </span>
              <span className="font-mono text-[8px] tracking-[0.15em] text-zinc-500 block uppercase">
                Giza Combed Knit Coordinate
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2 – THE STORYTELLING EDITORIAL (60% Brand Focus, High-contrast split) */}
      <section id="brand-story" className="py-24 lg:py-32 px-6 lg:px-16 max-w-7xl mx-auto border-b border-zinc-200/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <span className="text-[10px] font-mono tracking-[0.35em] text-[#B89B5E] font-bold uppercase">
              THE PHILOSOPHY
            </span>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl font-light font-serif text-[#111111] leading-relaxed italic pr-4">
              "We reject the fast acceleration of catalogs. Sourcing, weaving, and drapes represent structured shelters for the body, preserving slow precision."
            </blockquote>
            <div className="w-16 h-[1px] bg-[#B89B5E] mt-2" />
            <p className="text-zinc-650 font-sans text-xs sm:text-sm leading-relaxed max-w-sm">
              Our capsules are meticulously produced in runs of under 100 sets. Each is registered under physical digital provenance catalogs directly connected to private stylist assistances.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-6 items-end">
            <div className="col-span-7 overflow-hidden h-[450px] bg-zinc-100">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000" 
                alt="Editorial lookbook models" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[4s]" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="col-span-5 overflow-hidden h-[300px] bg-zinc-100">
              <img 
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000" 
                alt="Detail shots of organic cotton weaving" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[4s]" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3 – IMMERSIVE CAMPAIGN BLOCKS (Zara Studio / Ralph Lauren Ad Style) */}
      <section id="campaign-curation" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto border-b border-zinc-200/50">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-zinc-400 font-mono text-[9px] tracking-[0.4em] uppercase mb-2">
            CONCIERGE SELECTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#111111] tracking-tight">
            Immersion Capsules
          </h2>
          <div className="w-12 h-[1px] bg-[#B89B5E] mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* Block A - Ad Campaign Style */}
          <div 
            onClick={() => navigateTo('shop')}
            className="group cursor-pointer relative h-[620px] overflow-hidden bg-zinc-100 border border-zinc-200/50"
          >
            <div className="absolute inset-0 z-0 select-none">
              <img
                src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000"
                alt="Riviera Linen sets lookbook ad"
                className="w-full h-full object-cover group-hover:scale-102 transition-all duration-[2.5s] ease-out-expo"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#F8F6F2] via-[#F8F6F2]/30 to-transparent transition-opacity duration-500" />
            </div>
            
            <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col items-start text-left">
              <span className="text-[10px] font-mono text-[#B89B5E] uppercase tracking-[0.3em] mb-1 font-bold">THE LINEN INQUIRY</span>
              <h3 className="text-3xl font-light font-serif mb-2 text-[#111111] group-hover:text-[#B89B5E] transition-colors duration-300">Fluid Linens & Knits</h3>
              <p className="text-xs text-zinc-650 leading-relaxed max-w-md mb-6">
                Light coordinates draped with exact ease coefficients. Perfect breathable organic linen fabrics crafted for peak solstitial environments.
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-[#111111] group-hover:text-[#B89B5E] transition-colors duration-300 tracking-widest uppercase">
                <span>INDEX WARDROBE</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>
            </div>
          </div>

          {/* Block B - Ad Campaign Style */}
          <div 
            onClick={() => navigateTo('shop')}
            className="group cursor-pointer relative h-[620px] overflow-hidden bg-zinc-100 border border-zinc-200/50"
          >
            <div className="absolute inset-0 z-0 select-none">
              <img
                src="https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1000"
                alt="Avant garde streetwear coordinate model"
                className="w-full h-full object-cover group-hover:scale-102 transition-all duration-[2.5s] ease-out-expo"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#F8F6F2] via-[#F8F6F2]/30 to-transparent transition-opacity duration-500" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-8 z-10 flex flex-col items-start text-left">
              <span className="text-[10px] font-mono text-[#B89B5E] uppercase tracking-[0.3em] mb-1 font-bold">HEAVY Terry OUTLINES</span>
              <h3 className="text-3xl font-light font-serif mb-2 text-[#111111] group-hover:text-[#B89B5E] transition-colors duration-300">Structured Coordinates</h3>
              <p className="text-xs text-zinc-650 leading-relaxed max-w-md mb-6">
                Bold dropshoulders, double-rib structures, and heavy loopback frameworks made to preserve form and fit beautifully through extensive wear.
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono font-bold text-[#111111] group-hover:text-[#B89B5E] transition-colors duration-300 tracking-widest uppercase">
                <span>INDEX WARDROBE</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 4 – LUXURY EDITORIAL CAROUSEL (Absolutely NO spacer bugs, snaps naturally, drag & sweep enabled) */}
      <section id="luxury-carousel-section" className="py-24 bg-[#FCFAF7] border-y border-zinc-200/50 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          
          {/* Header row with arrows */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div className="text-left">
              <span className="text-[10px] font-mono tracking-[0.35em] text-[#B89B5E] font-bold uppercase block mb-1">
                SARTORIAL HEROICS
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#111111] tracking-tight">
                Featured Icons Spotlight
              </h2>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="hidden md:inline-block font-mono text-[9px] tracking-[0.2em] text-zinc-400">
                DRAG OR SWIPE APPAREL TO EXPLORE &bull;
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => scrollCarousel('left')}
                  className="w-10 h-10 border border-zinc-300 rounded-full flex items-center justify-center hover:bg-[#B89B5E] hover:text-[#F8F6F2] hover:border-[#B89B5E] transition-colors duration-300"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollCarousel('right')}
                  className="w-10 h-10 border border-zinc-300 rounded-full flex items-center justify-center hover:bg-[#B89B5E] hover:text-[#F8F6F2] hover:border-[#B89B5E] transition-colors duration-300"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Draggable snap-scrolling viewport: Height responds exactly to content height, no spacer gaps */}
          <div 
            ref={carouselRef}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMoveDrag}
            className={`flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none select-none cursor-grab active:cursor-grabbing`}
            style={{ scrollBehavior: isMouseDown ? 'auto' : 'smooth' }}
          >
            {bestSellers.map((prod) => (
              <div 
                key={prod.id} 
                className="w-[285px] sm:w-[325px] shrink-0 snap-center pointer-events-auto"
              >
                <ProductCard product={prod} />
              </div>
            ))}
            
            {/* Carousel Full Wardrobe CTA Slide */}
            <div 
              onClick={() => navigateTo('shop')}
              className="w-[285px] sm:w-[325px] shrink-0 snap-center bg-[#F8F6F2] border border-dashed border-[#B89B5E]/30 p-8 flex flex-col justify-center text-left gap-4"
            >
              <span className="text-[#B89B5E] font-mono text-[9px] tracking-[0.3em] font-bold">
                VELORA ARCHIVES
              </span>
              <h3 className="text-xl font-serif font-light text-[#111111] leading-snug">
                Browse the complete digital coordinate matrix.
              </h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-light">
                Discover unconstructed Italian coordinates, premium heavy loopbacks, and bespoke summer linens matching exact style drapes.
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest font-bold text-[#B89B5E] hover:text-[#111111] transition-colors mt-2">
                <span>SHOP ALL PIECES</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5 – NEW SEASON RETAIL DISPLAYS (Grid with sophisticated spacing) */}
      <section id="new-arrivals-section" className="py-24 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-14 gap-4">
          <div className="text-left">
            <span className="text-[10px] font-mono tracking-[0.35em] text-[#B89B5E] font-bold uppercase block mb-1">
              SEASONAL RELEASES
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#111111] tracking-tight">New Arrivals Coordinates</h2>
          </div>
          
          <button
            id="view-all-new"
            onClick={() => navigateTo('new-arrivals')}
            className="group flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#B89B5E] hover:text-[#111111] transition-colors"
          >
            <span>DISCOVER RETAIL INDEX</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newArrivals.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* SECTION 6 – THE VELORA CONCIERGE STANDARDS */}
      <section id="why-velora" className="py-24 bg-[#FCFAF7] border-t border-zinc-200/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center">
          <span className="text-[#B89B5E] font-mono text-[10px] tracking-[0.35em] uppercase mb-2 block font-bold">
            CONCIERGE CODES
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-[#111111] tracking-tight">The VELORA Standards</h2>
          <div className="w-12 h-[1px] bg-[#B89B5E] mx-auto mt-4 mb-16" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Bespoke Fabrics',
                desc: 'Premium 280~320 GSM Giza organic yarn structures. Thread counts optimized for perfect air circulation and long-term silhouette memory.',
                icon: <Award className="w-5.5 h-5.5 text-[#B89B5E]" />
              },
              {
                title: 'Metro Shipping',
                desc: 'Complimentary shipping across major centers. Dispatched cocooned inside our thick ivory campaign presentation boxes.',
                icon: <Truck className="w-5.5 h-5.5 text-[#B89B5E]" />
              },
              {
                title: 'Stylist Exchange',
                desc: '14-day premium exchange guarantee. Connect with our dedicated WhatsApp stylists to coordinate sizes or arrange private home returns.',
                icon: <RotateCcw className="w-5.5 h-5.5 text-[#B89B5E]" />
              },
              {
                title: 'Digital Spec Provenance',
                desc: 'Connecting you with European mills, conceptual designers, and high-fashion enthusiasts who prioritize exact textile drapes.',
                icon: <ShieldCheck className="w-5.5 h-5.5 text-[#B89B5E]" />
              }
            ].map((card, index) => (
              <motion.div 
                key={index} 
                id={`why-card-${index}`}
                className="p-8 border border-zinc-200/40 bg-[#F8F6F2] flex flex-col gap-5 text-left hover:border-[#B89B5E]/55 hover:bg-white transition-all duration-300 shadow-sm"
              >
                <div className="w-11 h-11 rounded-none bg-[#B89B5E]/5 flex items-center justify-center border border-[#B89B5E]/15">
                  {card.icon}
                </div>
                <h3 className="text-lg font-light font-serif text-[#111111]">{card.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 – CONCIERGE REVIEWS (Sleek Minimal Stars with luxury quote sliders) */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center select-none">
        <span className="text-[10px] font-mono tracking-[0.35em] text-[#B89B5E] font-bold uppercase mb-4 block">CONCIERGE DIGESTS</span>
        
        <div className="flex gap-1 justify-center mb-6">
          {[1, 2, 3, 4, 5].map(n => (
            <Star key={n} className="w-3.5 h-3.5 fill-[#B89B5E] text-[#B89B5E]" />
          ))}
        </div>

        <div className="min-h-[140px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReviewIdx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-4 max-w-2xl"
            >
              <h3 className="text-lg sm:text-2xl font-serif font-light text-[#111111] italic leading-relaxed">
                "{REVIEWS[activeReviewIdx].comment}"
              </h3>
              
              <div>
                <p className="text-xs font-mono tracking-[0.2em] text-[#B89B5E] uppercase font-bold">
                  {REVIEWS[activeReviewIdx].name}
                </p>
                <div className="text-[9px] text-zinc-400 font-mono tracking-widest mt-1 uppercase">
                  <span>COUTURE PATRON &bull; {REVIEWS[activeReviewIdx].date}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls pointers */}
        <div className="flex gap-2.5 mt-8 justify-center">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              id={`review-node-${i}`}
              onClick={() => setActiveReviewIdx(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeReviewIdx === i ? 'bg-[#B89B5E] w-5' : 'bg-zinc-300'}`}
              aria-label={`Show testimonial ${i}`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 8 – NEWSLETTER (Refined Ivory campaign signup) */}
      <section className="py-24 bg-[#FCFAF7] border-t border-zinc-200/50">
        <div className="max-w-xl mx-auto text-center flex flex-col gap-5 px-6">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#B89B5E] font-bold uppercase block">DIGEST MEMBERSHIP</span>
          
          <h2 className="text-3xl font-serif font-light text-[#111111] leading-tight">Access Curation Digests</h2>
          
          <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
            Join our private digest directory to preview solstitial capsules, capsule dossiers, craftsmanship chronicles and private WhatsApp order access.
          </p>

          {!newsletterSubscribed ? (
            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
              <input
                id="newsletter-email-input"
                type="email"
                placeholder="YOUR EMAIL DIRECTORY"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="flex-1 bg-white border border-zinc-200 text-xs font-mono tracking-widest px-5 py-4 focus:outline-none text-[#111111] placeholder-zinc-400 focus:border-[#B89B5E] px-4"
              />
              <button
                id="newsletter-submit"
                type="submit"
                className="px-8 py-4 bg-[#111111] hover:bg-[#B89B5E] text-[#F8F6F2] font-semibold text-[10px] font-mono tracking-widest uppercase transition-colors"
              >
                JOIN THE DIRECTORY
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-4 p-5 border border-dashed border-[#B89B5E] bg-[#F8F6F2] text-center text-xs font-mono tracking-wide text-[#B89B5E] font-bold"
            >
              <TrendingUp className="w-5 h-5 mx-auto text-[#B89B5E] mb-2" />
              <span>CONFIRMED. MEMBERSHIP PROVENANCE ESTABLISHED.</span>
            </motion.div>
          )}

          <p className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
            NO SPAM. ENCRYPTED PRIVACY COMPLIANT DIRECTORY.
          </p>
        </div>
      </section>

    </div>
  );
};
