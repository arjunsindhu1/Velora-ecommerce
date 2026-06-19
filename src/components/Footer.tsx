import React from 'react';
import { useApp } from '../context/AppContext';
import { Logo } from './Logo';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();

  const handleNav = (e: React.MouseEvent, page: string) => {
    e.preventDefault();
    navigateTo(page as any);
  };

  return (
    <footer 
      id="main-footer"
      className="bg-[#FCFAF7] text-zinc-650 font-sans border-t border-zinc-200/50 pt-16 pb-8 px-6 lg:px-8 mt-auto"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-200/60">
        
        {/* Brand identity column */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <Logo size="lg" />
          <p className="text-xs text-zinc-500 max-w-sm leading-relaxed tracking-wide">
            Designed for those who refuse average. We craft premium wardrobe collections which synthesize architectural shapes, organic yarns, and absolute styling confidence.
          </p>
          <div className="flex items-center gap-3 text-[#B89B5E]">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span className="text-[10px] font-mono tracking-widest font-semibold uppercase">Artisanal European Standards</span>
          </div>
          {/* Social icons */}
          <div className="flex gap-4.5 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-[#B89B5E] transition-colors" aria-label="Instagram handle">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-[#B89B5E] transition-colors" aria-label="Facebook page">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-[#B89B5E] transition-colors" aria-label="Twitter handle">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Shop category index */}
        <div className="flex flex-col gap-4">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#111111]">SHOP CATEGORIES</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
            <li>
              <a href="#men" onClick={(e) => handleNav(e, 'men')} className="hover:text-[#B89B5E] transition-colors">Men Collection</a>
            </li>
            <li>
              <a href="#women" onClick={(e) => handleNav(e, 'women')} className="hover:text-[#B89B5E] transition-colors">Women Collection</a>
            </li>
            <li>
              <a href="#new-arrivals" onClick={(e) => handleNav(e, 'new-arrivals')} className="hover:text-[#B89B5E] transition-colors">New Arrivals</a>
            </li>
            <li>
              <a href="#best-sellers" onClick={(e) => handleNav(e, 'best-sellers')} className="hover:text-[#B89B5E] transition-colors">Best Sellers</a>
            </li>
            <li>
              <a href="#shop" onClick={(e) => handleNav(e, 'shop')} className="hover:text-[#B89B5E] transition-colors">All Wardrobes</a>
            </li>
          </ul>
        </div>

        {/* Company index */}
        <div className="flex flex-col gap-4">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#111111]">COMPANY</h4>
          <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
            <li>
              <a href="#about" onClick={(e) => handleNav(e, 'about')} className="hover:text-[#B89B5E] transition-colors">About Us</a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleNav(e, 'contact')} className="hover:text-[#B89B5E] transition-colors">Contact Concierge</a>
            </li>
            <li>
              <a href="#privacy" onClick={(e) => handleNav(e, 'privacy')} className="hover:text-[#B89B5E] transition-colors">Privacy Accords</a>
            </li>
            <li>
              <a href="#terms" onClick={(e) => handleNav(e, 'terms')} className="hover:text-[#B89B5E] transition-colors">Terms & Covenants</a>
            </li>
          </ul>
        </div>

        {/* Support details */}
        <div className="flex flex-col gap-4 lg:col-span-1">
          <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#111111]">CONCIERGE DESK</h4>
          <div className="flex flex-col gap-3 text-xs text-zinc-500">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#B89B5E] shrink-0 mt-0.5" />
              <span>Sartorial House, 12 Giza Block, New Delhi, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#B89B5E] shrink-0" />
              <a href="tel:+918199819994" className="hover:text-[#B89B5E] transition-colors">+91 8199819994</a>
            </div>
            <div className="flex items-center gap-2">
               <Mail className="w-4 h-4 text-[#B89B5E] shrink-0" />
              <a href="mailto:concierge@velora.com" className="hover:text-[#B89B5E] transition-colors font-medium">concierge@velora.com</a>
            </div>
          </div>
        </div>

      </div>

      {/* Credit and legal declaration bounds */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] tracking-wider text-zinc-400">
        <p className="text-center md:text-left">
          © 2026 VELORA. All Rights Reserved.
        </p>
        <p className="text-center md:text-right">
          Premium Editorial Directives.
        </p>
      </div>
    </footer>
  );
};
