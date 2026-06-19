import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, REVIEWS } from '../data/products';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { 
  Heart, 
  ShoppingBag, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  MessageCircle, 
  ArrowRight, 
  Star,
  CheckCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailsView: React.FC = () => {
  const { 
    activeProductId, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    recentlyViewed,
    addToRecentlyViewed,
    navigateTo,
    showNotification
  } = useApp();

  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];
  }, [activeProductId]);

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'shipping' | 'sizing'>('details');
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ transform: 'scale(1)' });

  // Update indices and add to recently viewed on selection changes
  useEffect(() => {
    if (product) {
      setActiveImgIndex(0);
      setSelectedSize('');
      setSelectedColorIdx(0);
      addToRecentlyViewed(product);
    }
  }, [product.id, addToRecentlyViewed]);

  const color = product.colors[selectedColorIdx] || product.colors[0];
  const finalPrice = product.salePrice ? product.salePrice : product.price;
  const isWishlisted = isInWishlist(product.id);

  const formatPrice = (p: number) => `₹${p.toLocaleString('en-IN')}`;

  const getSizeName = (sizeCode: string) => {
    switch (sizeCode?.toUpperCase()) {
      case 'S': return 'Small';
      case 'M': return 'Medium';
      case 'L': return 'Large';
      case 'XL': return 'Extra Large';
      default: return sizeCode;
    }
  };

  // Find related products matching the same category, excluding active item
  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  }, [product]);

  // Handle magnification move events (Apple retail zoom feel)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transform: 'scale(1.8)',
      transformOrigin: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: 'scale(1)', transformOrigin: 'center' });
  };

  const handleAddBag = () => {
    if (!selectedSize) {
      showNotification('Please select a size coordinate first.');
      return;
    }
    addToCart(product, selectedSize, color);
  };

  const handleWhatsAppOrder = () => {
    if (!selectedSize) {
      showNotification('Please select a size coordinate first.');
      return;
    }
    const text = `Hello VELORA Team,\n\nI would like to order:\n\nProduct Name: ${product.name}\nProduct Code: ${product.code}\nSelected Size: ${selectedSize}\nSelected Color: ${color.name}\nPrice: ₹${finalPrice.toLocaleString('en-IN')}\n\nPlease share further details.\n\nThank You.`;
    const escapedText = encodeURIComponent(text);
    window.open(`https://wa.me/918199819994?text=${escapedText}`, '_blank');
  };

  return (
    <div id="product-detail-page" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Dynamic breadcrumb */}
      <div className="pt-6 pb-4 flex items-center gap-2 font-mono text-[10px] tracking-widest text-zinc-400 dark:text-zinc-500 font-bold uppercase mb-8 border-b border-zinc-100 dark:border-zinc-900">
        <a href="#home" onClick={() => navigateTo('home')} className="hover:text-black dark:hover:text-white transition-colors">HOME</a>
        <span>/</span>
        <a href="#shop" onClick={() => navigateTo('shop')} className="hover:text-black dark:hover:text-white transition-colors">STORE</a>
        <span>/</span>
        <a href={`#${product.category.toLowerCase()}`} onClick={() => navigateTo(product.category.toLowerCase() as any)} className="hover:text-black dark:hover:text-white transition-colors">{product.category}</a>
        <span>/</span>
        <span className="text-zinc-800 dark:text-zinc-200 truncate max-w-[120px]">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 mb-24">
        
        {/* Left column - Interactive zoom photography viewport */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div 
            id="zoom-lens-window"
            className="aspect-[3/4] w-full bg-zinc-50 dark:bg-zinc-900 overflow-hidden relative cursor-crosshair border border-zinc-100 dark:border-zinc-850"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={product.images[activeImgIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-100 ease-out"
              style={zoomStyle}
              referrerPolicy="no-referrer"
            />
            {/* Overlay hint */}
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 text-[9px] font-mono uppercase tracking-widest text-white/90 pointer-events-none select-none">
              HOVER TO MAGNIFY TEXTURE
            </div>
          </div>

          {/* Thumbnails list */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  id={`p-thumb-${index}`}
                  onClick={() => setActiveImgIndex(index)}
                  className={`w-20 aspect-[3/4] bg-zinc-150 border-2 overflow-hidden shrink-0 transition-colors ${activeImgIndex === index ? 'border-[#B89B5E]' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right column - Configurations & details controls */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left">
          
          {/* Header titles */}
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#B89B5E] font-bold uppercase block mb-1">{product.code}</span>
            <h1 
              className="text-2.5xl sm:text-3.5xl font-serif text-zinc-950 dark:text-white leading-tight font-medium mb-3"
            >
              {product.name}
            </h1>

            {/* Pricing specs */}
            <div className="flex items-baseline gap-3 mb-6">
              {product.salePrice ? (
                <>
                  <span className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">{formatPrice(product.salePrice)}</span>
                  <span className="text-sm line-through text-zinc-400">{formatPrice(product.price)}</span>
                </>
              ) : (
                <span className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">{formatPrice(product.price)}</span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-light mb-8">
              {product.description}
            </p>

            <div className="h-px bg-zinc-100 dark:bg-zinc-900 my-6" />

            {/* Sizes selector widget */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase">SELECT SPECUREMENT / SIZE</span>
                <button type="button" onClick={() => setActiveTab('sizing')} className="text-[10px] font-mono text-[#B89B5E] hover:underline font-bold">SIZE MATRIX</button>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    id={`details-sz-${sz}`}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-5 py-3 font-mono text-xs border transition-all duration-300 rounded-none flex items-center gap-2 relative ${
                      selectedSize === sz
                        ? 'border-[#B89B5E] bg-[#B89B5E]/10 text-[#B89B5E] font-bold shadow-[0_0_12px_rgba(184,155,94,0.18)]'
                        : 'border-zinc-200 dark:border-zinc-850 text-zinc-800 dark:text-zinc-300 hover:border-[#B89B5E]/50 dark:hover:border-[#B89B5E]/50 bg-transparent'
                    }`}
                  >
                    <span>{sz}</span>
                    {selectedSize === sz && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B89B5E] animate-pulse" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Color swatches selection */}
            <div className="mb-8">
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase block mb-3">SELECT COLOR: <strong className="text-zinc-850 dark:text-white">{color.name}</strong></span>
              <div className="flex gap-3">
                {product.colors.map((col, idx) => (
                  <button
                    key={col.hex}
                    id={`details-col-${idx}`}
                    className={`w-7 h-7 rounded-full border relative flex items-center justify-center transition-all duration-300 ${selectedColorIdx === idx ? 'ring-2 ring-offset-2 ring-[#B89B5E]' : 'border-zinc-300 dark:border-zinc-700'}`}
                    style={{ backgroundColor: col.hex }}
                    onClick={() => setSelectedColorIdx(idx)}
                    title={col.name}
                  >
                    {col.hex === '#FFFFFF' && <div className="absolute inset-0 rounded-full border border-zinc-200 pointer-events-none" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Order buttons panels */}
          <div className="flex flex-col gap-4 mt-4">
            
            {/* Show Selected Size description or Amber Sizing Validation Warning above CTA */}
            <div className="flex flex-col gap-1 text-left">
              {selectedSize ? (
                <div id="selected-size-display" className="text-sm font-serif italic text-[#B89B5E] flex items-center gap-1.5 py-1">
                  <span>Selected:</span>
                  <span className="font-sans font-bold uppercase tracking-wider text-xs not-italic">{getSizeName(selectedSize)}</span>
                </div>
              ) : (
                <div id="size-validation-warning" className="text-red-500/85 dark:text-red-400/85 text-[10px] font-mono font-bold tracking-wider animate-pulse flex items-center gap-1.5 bg-red-550/5 dark:bg-rose-950/20 px-3 py-2.5 border border-red-500/10 rounded-sm">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-550 dark:bg-red-400 animate-ping" />
                  <span>CRITICAL COORDINATION: Please select a size above before checkout</span>
                </div>
              )}
            </div>

            {/* CTA Buy Now via WhatsApp (FAST Checkout triggers) */}
            <button
              id="details-order-whatsapp"
              type="button"
              onClick={handleWhatsAppOrder}
              disabled={!selectedSize}
              className={`w-full py-4 text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all duration-300 shadow-sm rounded-none select-all ${
                !selectedSize
                  ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 cursor-not-allowed border border-dashed border-zinc-200 dark:border-zinc-800/80'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/10 active:scale-[0.995]'
              }`}
            >
              <MessageCircle className="w-5 h-5 fill-current text-white" />
              <span>PRE-ORDER VIA WHATSAPP NOW</span>
            </button>

            {/* Double grid choices (Add to Bag / wishlist) */}
            <div className="flex gap-3">
              <button
                id="details-add-to-bag"
                type="button"
                onClick={handleAddBag}
                disabled={!selectedSize}
                className={`flex-1 py-4 text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 rounded-none ${
                  !selectedSize
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 cursor-not-allowed border border-dashed border-zinc-200 dark:border-zinc-800/80'
                    : 'bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-900 dark:hover:bg-zinc-100 active:scale-[0.995]'
                }`}
              >
                ADD TO SHOPPING BAG
              </button>

              <button
                id="details-toggle-wishlist"
                type="button"
                onClick={() => toggleWishlist(product)}
                className="p-4 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:text-[#B89B5E] dark:hover:text-[#B89B5E] transition-all duration-300"
                aria-label="Save to Wishlist"
              >
                <Heart className="w-5 h-5" fill={isWishlisted ? '#B89B5E' : 'none'} color={isWishlisted ? '#B89B5E' : 'currentColor'} />
              </button>
            </div>

            {/* Product specifications tabs panels */}
            <div className="mt-8 border border-zinc-100 dark:border-zinc-900 p-5 bg-zinc-50/20 dark:bg-zinc-950/20">
              <div className="flex border-b border-zinc-100 dark:border-zinc-900 pb-3 font-mono text-[9px] tracking-wider font-bold text-zinc-400 gap-6">
                <button id="tab-specs" onClick={() => setActiveTab('details')} className={`pb-1 ${activeTab === 'details' ? 'text-[#B89B5E] border-b border-[#B89B5E]' : 'hover:text-zinc-800 dark:hover:text-white'}`}>SPECIFICATIONS</button>
                <button id="tab-shipping" onClick={() => setActiveTab('shipping')} className={`pb-1 ${activeTab === 'shipping' ? 'text-[#B89B5E] border-b border-[#B89B5E]' : 'hover:text-zinc-800 dark:hover:text-white'}`}>DELIVERY PROTOCOL</button>
                <button id="tab-sizing" onClick={() => setActiveTab('sizing')} className={`pb-1 ${activeTab === 'sizing' ? 'text-[#B89B5E] border-b border-[#B89B5E]' : 'hover:text-zinc-800 dark:hover:text-white'}`}>SIZING GUIDE</button>
              </div>

              <div className="pt-4 min-h-[90px]">
                {activeTab === 'details' && (
                  <ul className="flex flex-col gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <CheckCircle className="w-3.5 h-3.5 text-[#B89B5E] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'shipping' && (
                  <div className="flex flex-col gap-3.5 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                    <p>All drapes undergo comprehensive sanitization processes inside our sterile fulfillment center and ship wrapped in signature archival heavy dustboxes.</p>
                    <div className="grid grid-cols-2 gap-4 pt-1 font-mono text-[10px] text-zinc-400 font-bold uppercase">
                      <div className="flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-[#B89B5E]" />
                        <span>DISPATCH: 24 HOURS</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <RotateCcw className="w-4 h-4 text-[#B89B5E]" />
                        <span>RETURNS: 14-DAY EXCH</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sizing' && (
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                    <p className="mb-2.5">VELORA operates custom European tailored contours. Sizing metrics represent snug visual postures. Taper configurations are as follows:</p>
                    <table className="w-full font-mono text-[10px] border border-zinc-150 dark:border-zinc-850">
                      <thead>
                        <tr className="bg-zinc-100 dark:bg-zinc-900 font-bold text-zinc-800 dark:text-zinc-200">
                          <th className="p-1.5 text-left border border-zinc-200 dark:border-zinc-800">SIZE</th>
                          <th className="p-1.5 text-left border border-zinc-200 dark:border-zinc-800">CHEST (INCH)</th>
                          <th className="p-1.5 text-left border border-zinc-200 dark:border-zinc-800">WAIST (INCH)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { sz: 'S', ch: '36 - 38', wa: '30 - 32' },
                          { sz: 'M', ch: '38 - 40', wa: '32 - 34' },
                          { sz: 'L', ch: '40 - 42', wa: '34 - 36' },
                          { sz: 'XL', ch: '42 - 44', wa: '36 - 38' }
                        ].map((m) => (
                          <tr key={m.sz} className="hover:bg-zinc-50 dark:hover:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
                            <td className="p-1.5 font-bold border border-zinc-200 dark:border-zinc-800">{m.sz}</td>
                            <td className="p-1.5 border border-zinc-200 dark:border-zinc-800">{m.ch}</td>
                            <td className="p-1.5 border border-zinc-200 dark:border-zinc-800">{m.wa}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Recommended Coordinates Shelf */}
      <section className="py-12 border-t border-zinc-100 dark:border-zinc-900 mb-16">
        <h2 className="font-serif text-2xl text-zinc-950 dark:text-white text-left mb-8 flex items-center justify-between">
          <span>Complete The Look (Recommended Coordinates)</span>
          <span className="text-xs font-mono text-zinc-400 font-bold uppercase tracking-wider">{product.category} CATEGORY</span>
        </h2>
        <div id="recommended-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map(prod => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Recently Viewed Drawer shelf */}
      {recentlyViewed.length > 1 && (
        <section className="py-12 border-t border-zinc-150 dark:border-zinc-900/40">
          <h2 className="font-serif text-2xl text-zinc-950 dark:text-white text-left mb-8">Recently Browsed</h2>
          <div id="recently-viewed-grid" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {recentlyViewed.filter(r => r.id !== product.id).map(prod => (
              <div 
                key={prod.id} 
                onClick={() => navigateTo('product-details', prod.id)}
                className="group cursor-pointer text-left flex flex-col gap-1.5 border border-zinc-100 dark:border-zinc-900 p-2.5 bg-zinc-50/20 dark:bg-zinc-950/25"
              >
                <div className="w-full aspect-[3/4] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-105" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-[11px] font-medium tracking-tight truncate text-zinc-800 dark:text-zinc-200 group-hover:text-[#B89B5E]">{prod.name}</h4>
                <p className="text-[9px] font-mono font-bold text-[#B89B5E]">{formatPrice(prod.salePrice ? prod.salePrice : prod.price)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
