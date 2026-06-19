import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Heart, ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isInWishlist, showNotification } = useApp();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isWishlisted = isInWishlist(product.id);
  const color = product.colors[selectedColorIndex] || product.colors[0];
  const finalPrice = product.salePrice ? product.salePrice : product.price;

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

  const handleAddToCart = () => {
    if (!selectedSize) {
      showNotification('Please select a size coordinate first.');
      return;
    }
    addToCart(product, selectedSize, color, quantity);
    setQuickViewProduct(null);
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
    <AnimatePresence>
      <div 
        id="quickview-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-opacity duration-300 overflow-y-auto"
        onClick={() => setQuickViewProduct(null)}
      >
        <div 
          id="quickview-modal"
          className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 shadow-2xl overflow-hidden my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close trigger button */}
          <button
            id="close-quickview"
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-10 p-2 text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Gallery Partition */}
            <div className="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-100 dark:border-zinc-900">
              <div className="aspect-[3/4] w-full bg-white dark:bg-zinc-800 overflow-hidden relative border border-zinc-200/50 dark:border-zinc-700/50">
                <img
                  src={product.images[selectedImageIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Image thumb selectors */}
              {product.images.length > 1 && (
                <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1 scrollbar-thin">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      id={`thumb-image-${i}`}
                      onClick={() => setSelectedImageIndex(i)}
                      className={`w-16 aspect-[3/4] border-2 bg-white dark:bg-zinc-900 overflow-hidden shrink-0 ${selectedImageIndex === i ? 'border-[#C9A96E]' : 'border-transparent'}`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Config metadata and forms */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-mono tracking-widest text-[#C9A96E] uppercase font-semibold mb-1">{product.code}</p>
                <h2 className="text-xl md:text-2xl font-serif text-zinc-900 dark:text-white mb-2 leading-tight">{product.name}</h2>
                
                {/* Sale and regular pricing */}
                <div className="flex items-baseline gap-3 mb-4">
                  {product.salePrice ? (
                    <>
                      <span className="text-lg md:text-xl font-bold text-zinc-900 dark:text-zinc-50">{formatPrice(product.salePrice)}</span>
                      <span className="text-sm line-through text-zinc-400">{formatPrice(product.price)}</span>
                      <span className="text-xs px-2 py-0.5 bg-red-100 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-mono uppercase">SAVE {formatPrice(product.price - product.salePrice)}</span>
                    </>
                  ) : (
                    <span className="text-lg md:text-xl font-bold text-zinc-900 dark:text-zinc-50">{formatPrice(product.price)}</span>
                  )}
                </div>

                <div className="h-px bg-zinc-100 dark:bg-zinc-900 my-4" />

                <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">{product.description}</p>

                {/* Sizing layout selection */}
                <div className="mb-5">
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-[11px] font-mono tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">SELECT SIZE</span>
                    <span className="text-[10px] font-mono text-[#C9A96E] cursor-pointer hover:underline">Sizing Guide</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        id={`size-selector-${sz}`}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`px-4.5 py-2.5 font-mono text-xs border transition-all duration-300 rounded-none flex items-center gap-1.5 relative ${
                          selectedSize === sz
                            ? 'border-[#C9A96E] bg-[#C9A96E]/10 text-[#C9A96E] font-bold shadow-[0_0_10px_rgba(201,169,110,0.15)]'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-850 dark:text-zinc-300 hover:border-[#C9A96E]/50 dark:hover:border-[#C9A96E]/50 bg-transparent'
                        }`}
                      >
                        <span>{sz}</span>
                        {selectedSize === sz && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] animate-pulse" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color swatches selection */}
                <div className="mb-6">
                  <span className="text-[11px] font-mono tracking-wider text-zinc-500 dark:text-zinc-400 uppercase block mb-2.5">SELECT COLOR: <span className="text-zinc-900 dark:text-white font-medium">{color.name}</span></span>
                  <div className="flex gap-3">
                    {product.colors.map((col, idx) => (
                      <button
                        key={col.hex}
                        id={`color-selector-${idx}`}
                        type="button"
                        className={`w-6 h-6 rounded-full border relative flex items-center justify-center ${selectedColorIndex === idx ? 'ring-2 ring-offset-2 ring-[#C9A96E]' : 'border-zinc-300 dark:border-zinc-700'}`}
                        style={{ backgroundColor: col.hex }}
                        onClick={() => setSelectedColorIndex(idx)}
                        title={col.name}
                      >
                        {col.hex === '#FFFFFF' && <div className="absolute inset-0 rounded-full border border-zinc-200 pointer-events-none" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity adjuster */}
                <div className="mb-6 flex items-center gap-3">
                  <span className="text-[11px] font-mono tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">QUANTITY</span>
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-800">
                    <button id="dec-qty" type="button" className="px-3 py-1 text-sm bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 text-zinc-800 dark:text-zinc-200" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                    <span className="px-4 text-xs font-mono font-bold">{quantity}</span>
                    <button id="inc-qty" type="button" className="px-3 py-1 text-sm bg-zinc-50 dark:bg-zinc-900 hover:bg-zinc-100 text-zinc-800 dark:text-zinc-200" onClick={() => setQuantity(q => q + 1)}>+</button>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-500 font-semibold">{product.stockStatus}</span>
                </div>
              </div>

              {/* Order buttons structure */}
              <div className="flex flex-col gap-3.5 pt-4 border-t border-zinc-100 dark:bg-transparent dark:border-zinc-900">
                
                {/* Clean inline validation feedback */}
                <div className="flex flex-col gap-1 text-left mb-1">
                  {selectedSize ? (
                    <div id="modal-selected-size-display" className="text-xs font-serif italic text-[#C9A96E] flex items-center gap-1">
                      <span>Selected:</span>
                      <span className="font-sans font-bold uppercase tracking-wider text-[10px] not-italic">{getSizeName(selectedSize)}</span>
                    </div>
                  ) : (
                    <div id="modal-size-validation-warning" className="text-red-500/85 dark:text-red-400/85 text-[9px] font-mono font-bold tracking-wider animate-pulse flex items-center gap-1 bg-red-550/5 dark:bg-rose-950/20 px-2.5 py-1.5 border border-red-500/10">
                      <span className="inline-block w-1 h-1 rounded-full bg-red-550 dark:bg-red-400 animate-ping" />
                      <span>COORDINATION REQUIRED: Choose a size above</span>
                    </div>
                  )}
                </div>

                {/* Instant Order via WhatsApp integration */}
                <button
                  id="whatsapp-order-cta"
                  type="button"
                  onClick={handleWhatsAppOrder}
                  disabled={!selectedSize}
                  className={`w-full py-3.5 text-xs font-mono tracking-wider uppercase font-bold flex items-center justify-center gap-2.5 transition-all duration-300 shadow-sm ${
                    !selectedSize
                      ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 cursor-not-allowed border border-dashed border-zinc-200 dark:border-zinc-800/80'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 fill-current text-white" />
                  <span>PRE-ORDER VIA WHATSAPP (FASTEST)</span>
                </button>

                <div className="flex gap-3">
                  <button
                    id="add-to-bag-cta"
                    type="button"
                    onClick={handleAddToCart}
                    disabled={!selectedSize}
                    className={`flex-1 py-3.5 text-xs font-mono tracking-wider uppercase font-bold transition-all duration-300 ${
                      !selectedSize
                        ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 cursor-not-allowed border border-dashed border-zinc-200 dark:border-zinc-800/80'
                        : 'bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-900 dark:hover:bg-zinc-100'
                    }`}
                  >
                    ADD TO BAG
                  </button>

                  <button
                    id="wishlist-modal-toggle"
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    className="p-3.5 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:text-[#C9A96E] dark:hover:text-[#C9A96E] transition-colors"
                  >
                    <Heart className="w-5 h-5" fill={isWishlisted ? '#C9A96E' : 'none'} color={isWishlisted ? '#C9A96E' : 'currentColor'} />
                  </button>
                </div>

                {/* Quality / Service guarantee badges */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
                  <div className="flex items-center gap-1.5 justify-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">Premium Quality</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-center">
                    <Truck className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">Free Shipping</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-center">
                    <RotateCcw className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">14-Day Exchanges</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};
