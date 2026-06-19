import React from 'react';
import { useApp } from '../context/AppContext';
import { Heart, Trash2, ShoppingBag, Eye, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const WishlistView: React.FC = () => {
  const { wishlist, toggleWishlist, setQuickViewProduct, navigateTo } = useApp();

  const formatPrice = (p: number) => `₹${p.toLocaleString('en-IN')}`;

  return (
    <div id="wishlist-view" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Editorial Title Banner */}
      <div className="pt-8 pb-12 border-b border-zinc-100 dark:border-zinc-900 mb-16">
        <span className="text-[10px] font-mono tracking-widest text-[#C9A96E] font-semibold uppercase">YOUR CURATED ARCHIVE</span>
        <h1 
          className="text-3.5xl sm:text-4.5xl md:text-5xl font-light text-zinc-950 dark:text-white mt-1.5 mb-4"
          style={{ fontFamily: 'Georgia, ui-serif, Cambria, serif' }}
        >
          Curated <span className="italic font-normal text-[#C9A96E]">Wishlist</span>.
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm max-w-2xl leading-relaxed font-light">
          Your saved personal choices for future season changes inside our Delhi atelier. Review details or initiate direct pre-order triggers.
        </p>
      </div>

      {wishlist.length > 0 ? (
        <div id="wishlist-products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((prod) => {
            const currentPrice = prod.salePrice ? prod.salePrice : prod.price;
            return (
              <div 
                key={prod.id}
                id={`wish-card-${prod.id}`}
                className="group relative flex flex-col justify-between h-full bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 overflow-hidden transition-all duration-400 hover:shadow-[0_15px_30px_rgba(0,0,0,0.03)]"
              >
                {/* Image Window */}
                <div className="relative aspect-[3/4] w-full bg-zinc-50 dark:bg-zinc-900 overflow-hidden cursor-pointer" onClick={() => navigateTo('product-details', prod.id)}>
                  
                  {/* Remove Shortcut */}
                  <button
                    id={`remove-wish-${prod.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(prod);
                    }}
                    className="absolute top-3 right-3 z-10 p-2 bg-white/90 dark:bg-black/90 backdrop-blur-md rounded-full text-zinc-800 dark:text-zinc-200 hover:text-red-500 transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-[1s] group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Quick look overlays */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-505 z-10">
                    <button
                      id={`wish-quick-${prod.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickViewProduct(prod);
                      }}
                      className="w-full py-2.5 text-[10px] font-mono tracking-wider bg-white font-semibold text-zinc-950 flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      QUICK VIEW
                    </button>
                  </div>
                </div>

                {/* Meta details */}
                <div className="p-4 flex flex-col gap-1 grow">
                  <p className="text-[9px] font-mono tracking-widest text-[#C9A96E] uppercase font-bold">{prod.code}</p>
                  <h3 className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-white line-clamp-1 cursor-pointer" onClick={() => navigateTo('product-details', prod.id)}>
                    {prod.name}
                  </h3>
                  
                  <div className="flex items-baseline gap-2 mt-auto pt-2">
                    {prod.salePrice ? (
                      <>
                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{formatPrice(prod.salePrice)}</span>
                        <span className="text-xs line-through text-zinc-400">{formatPrice(prod.price)}</span>
                      </>
                    ) : (
                      <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{formatPrice(prod.price)}</span>
                    )}
                  </div>

                  <button
                    id={`wish-view-details-${prod.id}`}
                    onClick={() => navigateTo('product-details', prod.id)}
                    className="mt-3.5 w-full py-2 bg-zinc-950 hover:bg-black dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-black font-mono text-[10px] tracking-widest uppercase font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>VIEW SARTORIAL PAGE</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div id="wishlist-empty" className="text-center py-24 border border-zinc-100 dark:border-zinc-900 flex flex-col items-center justify-center gap-5 bg-zinc-50/30 dark:bg-zinc-950">
          <Heart className="w-12 h-12 text-zinc-300 dark:text-zinc-700" />
          <h3 className="font-serif text-xl text-zinc-900 dark:text-white font-medium">Your Curator Archive is Vacated</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto leading-relaxed font-light">
            Keep track of garments which mirror your lifestyle confidence. Select the heart overlay shortcut on any item inside our catalog lists.
          </p>
          <button
            id="wishlist-explore"
            onClick={() => navigateTo('shop')}
            className="px-8 py-3.5 bg-zinc-950 hover:bg-black dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-black font-mono text-xs tracking-widest uppercase font-semibold transition-colors mt-2"
          >
            DISCOVER WARDROBES
          </button>
        </div>
      )}

    </div>
  );
};
