import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowLeft, MessageCircle, HelpCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const CartView: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, navigateTo } = useApp();

  const subtotal = cart.reduce((acc, item) => {
    const finalPrice = item.product.salePrice ? item.product.salePrice : item.product.price;
    return acc + finalPrice * item.quantity;
  }, 0);

  const formatPrice = (p: number) => `₹${p.toLocaleString('en-IN')}`;

  const handleComposeWhatsAppCheckoutBag = () => {
    if (cart.length === 0) return;

    let itemsText = '';
    cart.forEach((item, idx) => {
      const finalPrice = item.product.salePrice ? item.product.salePrice : item.product.price;
      itemsText += `${idx + 1}. Product Name: ${item.product.name}\n`;
      itemsText += `   Product Code: ${item.product.code}\n`;
      itemsText += `   Selected Size: ${item.selectedSize}\n`;
      itemsText += `   Selected Color: ${item.selectedColor.name}\n`;
      itemsText += `   Quantity: ${item.quantity}\n`;
      itemsText += `   Price: ₹${(finalPrice * item.quantity).toLocaleString('en-IN')} (${item.quantity} x ₹${finalPrice.toLocaleString('en-IN')})\n\n`;
    });

    const bodyText = `Hello VELORA Team,\n\nI would like to order the following items from my Bag:\n\n${itemsText}----------------------------------------\nTotal Bag Value: ₹${subtotal.toLocaleString('en-IN')}\n----------------------------------------\n\nPlease share further details.\n\nThank You.`;
    const escapedText = encodeURIComponent(bodyText);
    window.open(`https://wa.me/918199819994?text=${escapedText}`, '_blank');
  };

  return (
    <div id="cart-view" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Editorial Title Banner */}
      <div className="pt-8 pb-12 border-b border-zinc-100 dark:border-zinc-900 mb-16">
        <span className="text-[10px] font-mono tracking-widest text-[#C9A96E] font-semibold uppercase">YOUR SELECTED COORDINATES</span>
        <h1 
          className="text-3.5xl sm:text-4.5xl md:text-5xl font-light text-zinc-950 dark:text-white mt-1.5 mb-4"
          style={{ fontFamily: 'Georgia, ui-serif, Cambria, serif' }}
        >
          Your Shopping <span className="italic font-normal text-[#C9A96E]">Bag</span>.
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm max-w-2xl leading-relaxed font-light">
          Review, customize, and finalize your active seasonal picks. Your selections are archived locally for quick access during client showcases.
        </p>
      </div>

      {cart.length > 0 ? (
        <div id="cart-content-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left partition - Cart lists */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {cart.map((item, idx) => {
              const product = item.product;
              const unitPrice = product.salePrice ? product.salePrice : product.price;
              const totalItemPrice = unitPrice * item.quantity;
              
              return (
                <div 
                  key={`${product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                  id={`cart-item-${idx}`}
                  className="flex flex-col sm:flex-row gap-6 p-6 border border-zinc-100 dark:border-zinc-900 bg-zinc-50/20 dark:bg-zinc-950/20 relative animate-fade-in"
                >
                  {/* Product thumbnail thumbnail */}
                  <div className="w-24 sm:w-28 aspect-[3/4] bg-zinc-100 dark:bg-zinc-900 shrink-0 overflow-hidden border border-zinc-200/50 dark:border-zinc-850">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Product details */}
                  <div className="flex-1 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-1">
                        <h3 className="text-sm sm:text-base font-serif text-zinc-900 dark:text-white leading-tight font-medium hover:text-[#C9A96E] transition-colors cursor-pointer" onClick={() => navigateTo('product-details', product.id)}>
                          {product.name}
                        </h3>
                        <button
                          id={`remove-item-${idx}`}
                          onClick={() => removeFromCart(product.code, item.selectedSize, item.selectedColor.hex)}
                          className="p-1 text-zinc-400 hover:text-red-500 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[10px] font-mono tracking-widest text-[#C9A96E] uppercase font-bold">{product.code}</p>

                      {/* Swatch parameters description */}
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-zinc-500">
                        <span className="font-mono flex items-center gap-1">
                          SIZE: 
                          <strong className="text-zinc-800 dark:text-zinc-200 uppercase font-bold border border-zinc-200 dark:border-zinc-800 px-1 font-mono">{item.selectedSize}</strong>
                        </span>
                        <span className="font-mono flex items-center gap-1.5">
                          COLOR: 
                          <span className="w-2.5 h-2.5 rounded-full border border-zinc-300 dark:border-zinc-700 inline-block" style={{ backgroundColor: item.selectedColor.hex }} />
                          <strong className="text-zinc-900 dark:text-zinc-200 font-bold">{item.selectedColor.name}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Quantity selectors & calculations */}
                    <div className="flex flex-wrap items-end justify-between mt-6 gap-4 border-t border-zinc-100/30 dark:border-zinc-900/10 pt-4">
                      <div className="flex items-center border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <button
                          id={`dec-cart-qty-${idx}`}
                          onClick={() => updateCartQuantity(product.code, item.selectedSize, item.selectedColor.hex, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-600 dark:text-zinc-400 font-bold"
                        >
                          -
                        </button>
                        <span className="px-3.5 text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100">{item.quantity}</span>
                        <button
                          id={`inc-cart-qty-${idx}`}
                          onClick={() => updateCartQuantity(product.code, item.selectedSize, item.selectedColor.hex, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-600 dark:text-zinc-400 font-bold"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-mono text-zinc-400 block mb-0.5">LINE TOTAL</span>
                        <span className="text-base font-semibold text-zinc-900 dark:text-zinc-150">
                          {formatPrice(totalItemPrice)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right partition - Checkout panel */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="p-8 border border-zinc-100 dark:border-zinc-900 bg-zinc-50/30 dark:bg-zinc-950 text-left">
              <h3 className="font-serif text-lg text-zinc-950 dark:text-white font-medium mb-6">Bag Invoice Summary</h3>
              
              <div className="flex flex-col gap-4 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-zinc-500">SUBTOTAL</span>
                  <span className="text-zinc-900 dark:text-white font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">TAX & CUSTOM PROTOCOL</span>
                  <span className="text-zinc-900 dark:text-white font-semibold flex items-center gap-0.5">₹0 <span className="text-[10px] text-green-500">(INCLUDED)</span></span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">EXPRESS SHIPPING INDICES</span>
                  <span className="text-[#C9A96E] font-bold">COMPLIMENTARY</span>
                </div>

                <div className="h-px bg-zinc-200 dark:bg-zinc-800 my-2" />

                <div className="flex justify-between items-baseline pt-2">
                  <span className="font-serif text-sm text-zinc-950 dark:text-white">Total Value</span>
                  <span className="text-xl font-bold text-zinc-950 dark:text-white">{formatPrice(subtotal)}</span>
                </div>
              </div>

              {/* Secure order messaging notification */}
              <div className="mt-8 p-4 border border-emerald-500/10 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 flex items-start gap-2.5 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="font-sans leading-relaxed text-[11px] font-normal">
                  VELORA bypasses generic billing databases. Clicking below organizes your selections into an invoice format and launches your local WhatsApp client securely.
                </p>
              </div>

              {/* checkout triggers */}
              <button
                id="whatsapp-checkout-btn"
                onClick={handleComposeWhatsAppCheckoutBag}
                className="mt-6 w-full py-4 bg-zinc-950 hover:bg-black dark:bg-zinc-50 dark:hover:bg-white text-white dark:text-black hover:text-[#C9A96E] dark:hover:text-[#C9A96E] text-xs font-mono font-bold tracking-widest uppercase flex items-center justify-center gap-2.5 transition-all shadow-sm active:scale-[0.99] border border-black dark:border-white"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>CHECKOUT VIA WHATSAPP</span>
              </button>

              <button
                id="cart-continue-shopping"
                onClick={() => navigateTo('shop')}
                className="mt-3 w-full py-3.5 bg-transparent border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300 hover:border-black dark:hover:border-white text-xs font-mono tracking-widest uppercase font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>CONTINUE SHOPPING</span>
              </button>
            </div>

            {/* Assistance Card */}
            <div className="p-6 border border-zinc-100 dark:border-zinc-900 flex flex-col gap-2.5 text-left text-xs bg-zinc-50/20 dark:bg-zinc-950/20">
              <span className="font-mono text-[#C9A96E] font-bold text-[10px] tracking-wider uppercase flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" />
                NEED ASSISTANCE?
              </span>
              <p className="text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                Connect directly with our Delhi concierge stylists for instant custom size adjustments or wholesale packaging options. Phone: +91 8199819994
              </p>
            </div>
          </div>

        </div>
      ) : (
        <div id="cart-empty-panel" className="text-center py-24 border border-zinc-100 dark:border-zinc-900 flex flex-col items-center justify-center gap-5 bg-zinc-50/30 dark:bg-zinc-950">
          <ShoppingBag className="w-12 h-12 text-zinc-300 dark:text-zinc-700" />
          <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-100 font-medium">Your Shopping Bag is Unoccupied</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed font-light">
            Explore our artisanal linen crops, fleece hoodies, cargo parameters, and coordinate outfits to construct your dynamic look.
          </p>
          <button
            id="empty-cart-shop"
            onClick={() => navigateTo('shop')}
            className="px-8 py-3.5 bg-zinc-950 hover:bg-black dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-black font-mono text-xs tracking-widest uppercase font-semibold transition-colors mt-2"
          >
            DISCOVER PRODUCTS
          </button>
        </div>
      )}

    </div>
  );
};
