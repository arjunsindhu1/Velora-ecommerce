import React from 'react';
import { Award, Compass, HeartHandshake, Eye, Sparkles, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutView: React.FC = () => {
  return (
    <div id="about-us-view" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans bg-[#09090b] text-white transition-colors duration-300 overflow-hidden relative">
      
      {/* Decorative luxury stamps */}
      <div className="absolute right-10 top-24 pointer-events-none select-none font-mono text-[9px] tracking-widest text-[#C9A96E]/20 uppercase hidden lg:block">
        VERIFIED AUDIT REF: ALD-998
      </div>

      {/* Editorial Title Banner */}
      <div className="pt-8 pb-12 border-b border-zinc-900 mb-20 relative">
        <motion.span 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-[10px] font-mono tracking-[0.4em] text-[#C9A96E] font-bold uppercase block mb-2"
        >
          THE VELORA HERITAGE
        </motion.span>
        
        <h1 
          className="text-4xl sm:text-5.5xl md:text-6.5xl font-extralight text-white leading-none tracking-tight mt-1 mb-6 font-serif"
        >
          Architectural Garments. <br />
          <span className="italic font-normal text-[#C9A96E]">Absolute</span> Confidence.
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-zinc-450 text-xs sm:text-sm max-w-2xl leading-relaxed font-light tracking-wide"
        >
          We operate at the intersection of Swiss structural calculation, organic yarn loops, and minimal modern shapes. Every seam is calibrated, and every textile is customized to absolute post-modern purity.
        </motion.p>
      </div>

      {/* Main Narrative Sections (Split screen inspired by Celine and ALD editorial desks) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24 items-center">
        
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2.5xl sm:text-4xl font-serif text-white font-light tracking-tight"
          >
            Wear Confidence.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 1 }}
            className="text-sm text-zinc-400 leading-relaxed font-light"
          >
            Founded under a simple directive to eliminate unnecessary fashion noises, VELORA manufactures premium drapes and structures designed to encapsulate high personal authority. We refuse logo-centric fast apparel, choosing to build products characterized entirely by raw textile weight, perfect armhole taper geometries, and deep tonal rich dyes.
          </motion.p>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-sm text-zinc-400 leading-relaxed font-light"
          >
            Our creative studios coordinate directly with top-tier, certified family mills in Portugal, Italy, Sweden, and Japan. This allows us to source dense 240+ GSM Egyptian cotton, ring-spun selvedge denim layers, and double-knit modal wraps that do not loosen or warp over decades of wear.
          </motion.p>

          <motion.div 
            className="p-6 border border-[#C9A96E]/20 bg-zinc-950/60 flex flex-col gap-3 relative overflow-hidden mt-2"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#C9A96E]/5 rounded-bl-full pointer-events-none" />
            <span className="text-[10px] font-bold text-[#C9A96E] font-mono uppercase tracking-[0.2em] flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A96E]" />
              CHAMPIONED QUALITY STANDARDS
            </span>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Our garments represent the peak of slow sartorial craftsmanship, designed for individuals who command high personal standards and absolute confidence in every attire choice.
            </p>
          </motion.div>
        </div>

        {/* Hero Illustration Window (With Apple Clippath reveal effect) */}
        <div className="lg:col-span-5 h-[530px] bg-zinc-950 border border-zinc-900 overflow-hidden relative group">
          <motion.div 
            className="w-full h-full"
            initial={{ clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000"
              alt="Minimalist Luxury Fashion Showroom Editorial"
              className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[1.5s]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 text-white text-left z-10">
            <span className="text-[10px] font-mono tracking-widest text-[#C9A96E] uppercase block mb-1 font-bold">VELORA LABS</span>
            <h4 className="text-lg font-serif font-light">Sartorial studio calibration</h4>
          </div>
        </div>
      </div>

      {/* Core Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-14 border-t border-b border-zinc-900 mb-24 bg-zinc-950/20">
        {[
          {
            title: 'Sustainably Sourced',
            desc: 'Every garment is woven from 100% GOTS-certified organic cotton yarns, eco-conscious Giza composites, and planet-safe vegetation dyes.',
            icon: <Compass className="w-5.5 h-5.5 text-[#C9A96E]" />
          },
          {
            title: 'Absolute Tailoring',
            desc: 'We map garments on 3D laser armframes to isolate seamless arm gussets, pre-shrunk rib cages, and drapes that move with complete organic freedom.',
            icon: <Award className="w-5.5 h-5.5 text-[#C9A96E]" />
          },
          {
            title: 'Sartorial Alliances',
            desc: 'Operated in partnership with elite global weavers, family-owned knitting mills, and premium conceptual styling houses that prioritize raw aesthetic superiority.',
            icon: <HeartHandshake className="w-5.5 h-5.5 text-[#C9A96E]" />
          }
        ].map((pillar, idx) => (
          <motion.div 
            key={idx} 
            id={`about-pillar-${idx}`} 
            className="flex flex-col gap-4.5 p-8 bg-zinc-950/50 border border-zinc-900 rounded-none text-left"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ borderColor: '#C9A96E' }}
          >
            <div className="w-11 h-11 bg-[#C9A96E]/5 flex items-center justify-center border border-[#C9A96E]/20">
              {pillar.icon}
            </div>
            <h3 className="text-lg font-light font-serif text-white">{pillar.title}</h3>
            <p className="text-xs text-zinc-400 font-light leading-relaxed">{pillar.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Statistics board (Staggered count reveals) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center pb-8">
        {[
          { num: '10,000+', label: 'ALLIED CLIENTS' },
          { num: '20', label: 'BESPOKE CAPSULES' },
          { num: '100%', label: 'ORGANIC CERTIFIED' },
          { num: '24 Hours', label: 'CONCIERGE DISPATCH' }
        ].map((stat, idx) => (
          <motion.div 
            key={idx} 
            className="flex flex-col gap-2"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: 'spring' }}
          >
            <span className="text-3.5xl md:text-5xl font-light text-[#C9A96E] font-mono leading-none">{stat.num}</span>
            <span className="text-[9px] font-mono tracking-[0.25em] text-[#C9A96E]/55 font-bold uppercase">{stat.label}</span>
          </motion.div>
        ))}
      </div>

    </div>
  );
};
