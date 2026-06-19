import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Eye, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, setQuickViewProduct, navigateTo } = useApp();
  const [hovered, setHovered] = useState(false);
  
  // 3D Tilting and Spotlight states
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);

  const isWishlisted = isInWishlist(product.id);

  // Math formatting for prices
  const formatPrice = (p: number) => `₹${p.toLocaleString('en-IN')}`;

  // WhatsApp order text generation
  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const finalPrice = product.salePrice ? product.salePrice : product.price;
    const text = `Hello VELORA Team,\n\nI would like to order:\n\nProduct Name: ${product.name}\nProduct Code: ${product.code}\nPrice: ₹${finalPrice.toLocaleString('en-IN')}\n\nPlease share further details.\n\nThank You.`;
    const escapedText = encodeURIComponent(text);
    window.open(`https://wa.me/918199819994?text=${escapedText}`, '_blank');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    // Percentages from center (-1 to 1)
    const pctX = (x / box.width - 0.5) * 2;
    const pctY = (y / box.height - 0.5) * 2;
    
    // Tilt angle maximum controls (elegant limit of 8 degrees)
    setRotateX(-pctY * 9);
    setRotateY(pctX * 9);
    
    // Spotlight position percentage mapping
    setGlowX((x / box.width) * 100);
    setGlowY((y / box.height) * 100);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div 
      id={`product-card-${product.id}`}
      className="group relative flex flex-col justify-between h-full bg-[#FCFAF7] font-sans border border-zinc-200/50 overflow-hidden transition-all duration-500 rounded-none cursor-pointer"
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${hovered ? '-6px' : '0px'})`,
        boxShadow: hovered 
          ? '0 20px 40px rgba(184, 155, 94, 0.08), 0 1px 3px rgba(0, 0, 0, 0.01)' 
          : '0 4px 15px rgba(0, 0, 0, 0.005)',
        transition: hovered ? 'none' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => navigateTo('product-details', product.id)}
    >
      {/* Dynamic Cursor Spotlight Radial Overlay */}
      {hovered && (
        <div 
          className="absolute inset-0 pointer-events-none z-10 opacity-35 mix-blend-multiply transition-opacity duration-300"
          style={{
            background: `radial-gradient(180px circle at ${glowX}% ${glowY}%, rgba(184, 155, 94, 0.2) 0%, transparent 100%)`
          }}
        />
      )}

      {/* Product Image Window */}
      <div className="relative aspect-[3/4] w-full bg-zinc-100 overflow-hidden">
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5 pointer-events-none">
          {product.tags.includes('new-arrivals') && (
            <span className="px-2.5 py-1 text-[8px] font-mono tracking-widest bg-[#111111] text-white uppercase font-bold">
              ARRIVÉE
            </span>
          )}
          {product.tags.includes('best-sellers') && (
            <span className="px-2.5 py-1 text-[8px] font-mono tracking-widest bg-[#B89B5E] text-white uppercase font-bold">
              ICÔNE
            </span>
          )}
          {product.salePrice !== null && (
            <span className="px-2.5 py-1 text-[8px] font-mono tracking-widest bg-[#B89B5E] text-white uppercase font-bold">
              SÉLECTION
            </span>
          )}
        </div>

        {/* Wishlist Shortcut */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-3 right-3 z-30 p-2.5 bg-white/90 backdrop-blur-md rounded-full border border-zinc-200 text-zinc-800 hover:text-[#B89B5E] transition-all duration-300 transform active:scale-90"
          aria-label="Toggle Wishlist"
        >
          <Heart 
            className="w-3.5 h-3.5 transition-colors duration-300" 
            fill={isWishlisted ? '#B89B5E' : 'none'} 
            color={isWishlisted ? '#B89B5E' : 'currentColor'} 
          />
        </button>

        {/* Primary and Alternate Images for Dual Layer Apple Feel */}
        <div className="w-full h-full relative">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-[1.2s] ease-out-expo ${hovered ? 'scale-105' : 'scale-100'}`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          {product.images[1] && hovered && (
            <img
              src={product.images[1]}
              alt={`${product.name} Alternate View`}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 scale-105"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          )}
        </div>

        {/* Quick Actions Drawer on Hover (Apple SaaS style) */}
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-[0.6s] cubic-bezier(0.16, 1, 0.3, 1) z-20">
          <button
            id={`quickview-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="flex-1 py-3 text-[10px] font-mono tracking-widest bg-white text-zinc-950 font-bold flex items-center justify-center gap-1.5 transition-all duration-300 border border-white hover:bg-zinc-950 hover:text-[#B89B5E] hover:border-[#B89B5E]"
          >
            <Eye className="w-3.5 h-3.5" />
            QUICK VIEW
          </button>
        </div>
      </div>

      {/* Product metadata */}
      <div className="p-5 flex flex-col gap-1 grow bg-[#FCFAF7] select-none">
        <p className="text-[9px] font-mono tracking-widest text-[#B89B5E] font-bold uppercase">{product.code}</p>
        <h3 className="text-sm font-light tracking-tight text-zinc-900 group-hover:text-[#B89B5E] transition-colors duration-300 line-clamp-1" style={{ fontFamily: 'Georgia, serif' }}>
          {product.name}
        </h3>
        
        {/* Sizes available preview */}
        <div className="flex gap-1.5 my-1.5 flex-wrap">
          {product.sizes.map(size => (
            <span key={size} className="text-[8px] font-mono text-zinc-500 px-1 border border-zinc-200/50 font-bold">{size}</span>
          ))}
        </div>

        {/* Price Tag with dynamic highlight */}
        <div className="flex items-baseline gap-2.5 mt-auto pt-2 border-t border-zinc-200/40">
          {product.salePrice ? (
            <>
              <span className="text-sm font-semibold text-[#111111]">{formatPrice(product.salePrice)}</span>
              <span className="text-[11px] line-through text-zinc-400 font-mono">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-sm font-medium text-[#111111]">{formatPrice(product.price)}</span>
          )}
        </div>

        {/* WhatsApp Checkout Button */}
        <button
          id={`order-btn-${product.id}`}
          onClick={handleWhatsAppOrder}
          className="mt-4 w-full py-3 text-[10px] font-mono tracking-widest bg-[#111111] hover:bg-[#B89B5E] text-white hover:text-white uppercase flex items-center justify-center gap-1.5 transition-all duration-350 shadow-sm border border-transparent group-hover:border-[#B89B5E]"
        >
          <span>ORDER VIA WHATSAPP</span>
          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
