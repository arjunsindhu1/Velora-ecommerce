import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { SlidersHorizontal } from 'lucide-react'; // Simulating minimal slider icons
import { motion, AnimatePresence } from 'motion/react';

interface ShopViewProps {
  overrideCategory?: 'All' | 'Men' | 'Women';
  overrideTag?: 'All' | 'new-arrivals' | 'best-sellers' | 'essentials' | 'summer' | 'streetwear' | 'formal';
}

export const ShopView: React.FC<ShopViewProps> = ({ overrideCategory, overrideTag }) => {
  const { 
    currentPage,
    searchQuery, 
    setSearchQuery,
    priceFilter, 
    setPriceFilter,
    categoryFilter, 
    setCategoryFilter,
    tagFilter, 
    setTagFilter,
    sortOption, 
    setSortOption
  } = useApp();

  const [expandedFilters, setExpandedFilters] = useState(false);

  // Sync category and tag filters on mounting depending on page routing
  useEffect(() => {
    if (currentPage === 'men') {
      setCategoryFilter('Men');
      setTagFilter('All');
    } else if (currentPage === 'women') {
      setCategoryFilter('Women');
      setTagFilter('All');
    } else if (currentPage === 'new-arrivals') {
      setCategoryFilter('All');
      setTagFilter('new-arrivals');
    } else if (currentPage === 'best-sellers') {
      setCategoryFilter('All');
      setTagFilter('best-sellers');
    } else if (currentPage === 'shop') {
      // Keep existing or reset if required
    }
  }, [currentPage, setCategoryFilter, setTagFilter]);

  // Clean formatted category labels
  const pageTitle = useMemo(() => {
    switch (currentPage) {
      case 'men': return "Men's Sartorial Collection";
      case 'women': return "Women's Sartorial Collection";
      case 'new-arrivals': return "New Arrivals Collection";
      case 'best-sellers': return "Best Sellers Collection";
      default: return "VELORA Wardrobe Catalog";
    }
  }, [currentPage]);

  const pageSubtitle = useMemo(() => {
    switch (currentPage) {
      case 'men': return "Structured loopbacks, tailored linen shirting, and raw denim panels styled for the modern gentleman.";
      case 'women': return "Architectural wide-set knitwear, double-knit modal drapes, and fluid satin silhouettes of refined ease.";
      case 'new-arrivals': return "The latest drops direct from our partner European boutique mills. Absolute trends, available in small quantities.";
      case 'best-sellers': return "Our most coveted, highly rated garments, back in stock for of-the-moment confidence.";
      default: return "Explore all twenty items crafted with premium GSM, organic fibers, and luxury black-and-white detailing.";
    }
  }, [currentPage]);

  // Filter Catalog Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Search Query match
      const query = searchQuery.toLowerCase();
      const matchSearch = 
        product.name.toLowerCase().includes(query) ||
        product.code.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      if (!matchSearch) return false;

      // 2. Category filter match
      const activeCat = overrideCategory || categoryFilter;
      if (activeCat !== 'All' && product.category !== activeCat) return false;

      // 3. Tag filter match
      const activeTag = overrideTag || tagFilter;
      if (activeTag !== 'All' && !product.tags.includes(activeTag as any)) return false;

      // 4. Price range match (consider sale price if active)
      const currentPrice = product.salePrice ? product.salePrice : product.price;
      if (currentPrice > priceFilter) return false;

      return true;
    }).sort((a, b) => {
      // Sorting Options Matcher
      const priceA = a.salePrice ? a.salePrice : a.price;
      const priceB = b.salePrice ? b.salePrice : b.price;

      if (sortOption === 'price-asc') return priceA - priceB;
      if (sortOption === 'price-desc') return priceB - priceA;
      if (sortOption === 'newest') return a.tags.includes('new-arrivals') ? -1 : 1;
      
      // Default: Popular tags / best-sellers weighted
      return a.tags.includes('best-sellers') ? -1 : 1;
    });
  }, [searchQuery, categoryFilter, tagFilter, priceFilter, sortOption, overrideCategory, overrideTag]);

  return (
    <div id="shop-view" className="py-24 px-6 lg:px-8 max-w-7xl mx-auto font-sans bg-white dark:bg-zinc-950 transition-colors duration-300">
      
      {/* Editorial Title Banner */}
      <div className="pt-8 pb-12 border-b border-zinc-100 dark:border-zinc-900 mb-12">
        <span className="text-[10px] font-mono tracking-widest text-[#C9A96E] font-semibold uppercase">EXQUISITE CATALOGUE</span>
        <h1 
          className="text-3xl sm:text-4.5xl md:text-5xl font-light text-zinc-950 dark:text-white mt-1.5 mb-4"
          style={{ fontFamily: 'Georgia, ui-serif, Cambria, serif' }}
        >
          {pageTitle}
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm max-w-2xl leading-relaxed font-light">
          {pageSubtitle}
        </p>
      </div>

      {/* Advanced Quick Filters Panel (Horizontal bar with Apple premium design) */}
      <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center bg-zinc-50 dark:bg-zinc-900/20 px-6 py-4.5 mb-10 border border-zinc-100 dark:border-zinc-900">
        
        {/* Toggles sidebar view expansion */}
        <button
          id="toggle-filters-panel"
          onClick={() => setExpandedFilters(!expandedFilters)}
          className="flex items-center gap-2.5 px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 text-xs font-mono font-semibold tracking-wider text-zinc-800 dark:text-zinc-200 rounded-none hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>{expandedFilters ? 'HIDE FILTERS' : 'SHOW FILTERS'}</span>
        </button>

        {/* Categories togglers inside Shop View */}
        {currentPage === 'shop' && (
          <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 rounded-none font-mono text-[10px] tracking-wide font-bold">
            {(['All', 'Men', 'Women'] as const).map((cat) => (
              <button
                key={cat}
                id={`shop-cat-${cat}`}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-1.5 ${categoryFilter === cat ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow-sm' : 'text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200'}`}
              >
                {cat.toUpperCase()}s
              </button>
            ))}
          </div>
        )}

        {/* Sorting Dropdowns and metrics indicators */}
        <div className="flex items-center gap-3.5 w-full lg:w-auto mt-2 lg:mt-0 justify-between lg:justify-end">
          <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold">
            {filteredProducts.length} PRODUCTS
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-wide text-zinc-500 font-bold uppercase hidden sm:block">SORT:</span>
            <select
              id="sort-select-dropdown"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="bg-transparent border border-zinc-200 dark:border-zinc-800 font-mono text-[10px] tracking-wider font-semibold py-2 px-3 focus:outline-none dark:text-zinc-200"
            >
              <option value="popular">MOST POPULAR</option>
              <option value="price-asc">PRICE: LOW TO HIGH</option>
              <option value="price-desc">PRICE: HIGH TO LOW</option>
              <option value="newest">NEW ARRIVALS FIRST</option>
            </select>
          </div>
        </div>

      </div>

      {/* Expanded filters drawer */}
      <AnimatePresence>
        {expandedFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border border-zinc-100 dark:border-zinc-900 p-6 bg-zinc-50 dark:bg-zinc-950 mb-10 overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Category tags selectors */}
              <div>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C9A96E] mb-3.5">FILTER BY TAG (STYLE)</h4>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'new-arrivals', 'best-sellers', 'essentials', 'summer', 'streetwear', 'formal'] as const).map((tag) => (
                    <button
                      key={tag}
                      id={`tag-filter-${tag}`}
                      onClick={() => setTagFilter(tag)}
                      className={`px-3 py-1.5 font-mono text-[9px] tracking-wider uppercase border ${tagFilter === tag ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white' : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-black dark:hover:border-zinc-200'}`}
                    >
                      {tag.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range limit selectors */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C9A96E]">MAXIMUM BUDGET</h4>
                  <span className="text-[11px] font-mono font-bold text-zinc-900 dark:text-zinc-100">₹{priceFilter.toLocaleString('en-IN')}</span>
                </div>
                <input
                  id="price-range-slider"
                  type="range"
                  min="1000"
                  max="10000"
                  step="500"
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(Number(e.target.value))}
                  className="w-full accent-black dark:accent-white h-[2px] bg-zinc-200 dark:bg-zinc-800 rounded-full appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-mono text-zinc-400 mt-2">
                  <span>₹1,000</span>
                  <span>₹5,000</span>
                  <span>₹10,000</span>
                </div>
              </div>

              {/* Active search filter details and resets */}
              <div>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#C9A96E] mb-3.5 font-bold">ACTIVE FILTER REMEDIES</h4>
                <div className="flex flex-col gap-2.5 text-xs text-zinc-500">
                  <div className="flex justify-between items-center">
                    <span>Active Tags: <strong className="text-zinc-900 dark:text-zinc-100 uppercase font-mono text-[10px]">{tagFilter}</strong></span>
                    {tagFilter !== 'All' && <button className="text-[9px] font-mono text-red-500 underline" onClick={() => setTagFilter('All')}>CLEAR</button>}
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Limit: <strong className="text-zinc-900 dark:text-zinc-100 font-mono text-[10px]">₹{priceFilter}</strong></span>
                    {priceFilter < 10000 && <button className="text-[9px] font-mono text-red-500 underline" onClick={() => setPriceFilter(10000)}>CLEAR</button>}
                  </div>
                  {searchQuery && (
                    <div className="flex justify-between items-center">
                      <span>Search: <strong className="text-zinc-900 dark:text-zinc-100 truncate max-w-[120px] font-mono text-[10px]">"{searchQuery}"</strong></span>
                      <button className="text-[9px] font-mono text-red-500 underline" onClick={() => setSearchQuery('')}>CLEAR</button>
                    </div>
                  )}
                  <button
                    id="all-filters-reset"
                    onClick={() => {
                      setTagFilter('All');
                      setPriceFilter(10000);
                      setCategoryFilter('All');
                      setSearchQuery('');
                    }}
                    className="mt-2 text-center text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 py-2 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                  >
                    RESET ALL REQUISITES
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main product catalogue matching grid layout */}
      {filteredProducts.length > 0 ? (
        <div id="shop-products-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div id="no-products-found" className="text-center py-24 border border-zinc-100 dark:border-zinc-900 flex flex-col items-center justify-center gap-4 bg-zinc-50/50 dark:bg-zinc-950">
          <p className="font-serif text-xl text-zinc-400 italic">No custom coordinates match your active criteria.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setTagFilter('All');
              setPriceFilter(10000);
              setCategoryFilter('All');
            }}
            className="px-6 py-3 bg-zinc-950 dark:bg-zinc-100 text-white dark:text-black font-mono text-xs tracking-wider uppercase font-semibold"
          >
            REFRESH CATALOG VIEW
          </button>
        </div>
      )}

    </div>
  );
};
