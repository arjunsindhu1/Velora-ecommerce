import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, Page, CartItem } from '../types';
import { PRODUCTS } from '../data/products';

interface AppContextType {
  currentPage: Page;
  activeProductId: string | null;
  navigateTo: (page: Page, productId?: string | null) => void;
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: { name: string; hex: string }, quantity?: number) => void;
  removeFromCart: (productCode: string, size: string, colorHex: string) => void;
  updateCartQuantity: (productCode: string, size: string, colorHex: string, quantity: number) => void;
  clearCart: () => void;
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  recentlyViewed: Product[];
  addToRecentlyViewed: (product: Product) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  priceFilter: number;
  setPriceFilter: (price: number) => void;
  categoryFilter: 'All' | 'Men' | 'Women';
  setCategoryFilter: (category: 'All' | 'Men' | 'Women') => void;
  tagFilter: 'All' | 'new-arrivals' | 'best-sellers' | 'essentials' | 'summer' | 'streetwear' | 'formal';
  setTagFilter: (tag: 'All' | 'new-arrivals' | 'best-sellers' | 'essentials' | 'summer' | 'streetwear' | 'formal') => void;
  sortOption: 'popular' | 'price-asc' | 'price-desc' | 'newest';
  setSortOption: (option: 'popular' | 'price-asc' | 'price-desc' | 'newest') => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  notification: string | null;
  showNotification: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State synced with Location Hash
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [activeProductId, setActiveProductId] = useState<string | null>(null);

  // Persistence States
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('velora_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('velora_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => {
    const saved = localStorage.getItem('velora_recent');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('velora_dark');
    return saved ? JSON.parse(saved) : false; // Default is light mode
  });

  // Floating Notification Drawer
  const [notification, setNotification] = useState<string | null>(null);

  // Layout Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [priceFilter, setPriceFilter] = useState(10000); // Default to max
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Men' | 'Women'>('All');
  const [tagFilter, setTagFilter] = useState<'All' | 'new-arrivals' | 'best-sellers' | 'essentials' | 'summer' | 'streetwear' | 'formal'>('All');
  const [sortOption, setSortOption] = useState<'popular' | 'price-asc' | 'price-desc' | 'newest'>('popular');

  // Quick View Overlay modal state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Sync state modifications dynamically with Local Storage
  useEffect(() => {
    localStorage.setItem('velora_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('velora_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('velora_recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('velora_dark', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Synchronize dynamic updates to browser window location hashes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (!hash || hash === 'home') {
        setCurrentPage('home');
        setActiveProductId(null);
      } else if (hash.startsWith('product/')) {
        const prodId = hash.split('/')[1];
        const match = PRODUCTS.find(p => p.id === prodId);
        if (match) {
          setCurrentPage('product-details');
          setActiveProductId(prodId);
        } else {
          setCurrentPage('shop');
          setActiveProductId(null);
        }
      } else {
        const pages: Page[] = [
          'shop', 'men', 'women', 'new-arrivals', 'best-sellers', 
          'about', 'contact', 'cart', 'wishlist', 'privacy', 'terms'
        ];
        if (pages.includes(hash as Page)) {
          setCurrentPage(hash as Page);
          setActiveProductId(null);
        }
      }
      // Scroll to top on navigation action matches
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Run once on load and register listeners
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page, productId: string | null = null) => {
    if (page === 'product-details' && productId) {
      window.location.hash = `product/${productId}`;
    } else {
      window.location.hash = page;
    }
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  // Cart operations
  const addToCart = (product: Product, size: string, color: { name: string; hex: string }, quantity = 1) => {
    setCart((prevCart) => {
      const index = prevCart.findIndex(
        (item) =>
          item.product.code === product.code &&
          item.selectedSize === size &&
          item.selectedColor.hex === color.hex
      );

      if (index > -1) {
        const updated = [...prevCart];
        updated[index].quantity += quantity;
        showNotification(`Updated quantity of "${product.name}" in your bag.`);
        return updated;
      } else {
        showNotification(`Successfully added "${product.name}" to your bag.`);
        return [...prevCart, { product, selectedSize: size, selectedColor: color, quantity }];
      }
    });
  };

  const removeFromCart = (productCode: string, size: string, colorHex: string) => {
    const item = cart.find(
      (c) => c.product.code === productCode && c.selectedSize === size && c.selectedColor.hex === colorHex
    );
    if (item) {
      setCart((prev) =>
        prev.filter(
          (c) =>
            !(
              c.product.code === productCode &&
              c.selectedSize === size &&
              c.selectedColor.hex === colorHex
            )
        )
      );
      showNotification(`"${item.product.name}" removed from your bag.`);
    }
  };

  const updateCartQuantity = (productCode: string, size: string, colorHex: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productCode, size, colorHex);
      return;
    }
    setCart((prev) =>
      prev.map((c) =>
        c.product.code === productCode && c.selectedSize === size && c.selectedColor.hex === colorHex
          ? { ...c, quantity }
          : c
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    const exist = wishlist.some((p) => p.id === product.id);
    if (exist) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showNotification(`"${product.name}" removed from your wishlist.`);
    } else {
      setWishlist((prev) => [...prev, product]);
      showNotification(`"${product.name}" saved to your wishlist.`);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  const addToRecentlyViewed = useCallback((product: Product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentPage,
        activeProductId,
        navigateTo,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        recentlyViewed,
        addToRecentlyViewed,
        quickViewProduct,
        setQuickViewProduct,
        searchQuery,
        setSearchQuery,
        priceFilter,
        setPriceFilter,
        categoryFilter,
        setCategoryFilter,
        tagFilter,
        setTagFilter,
        sortOption,
        setSortOption,
        darkMode,
        setDarkMode,
        notification,
        showNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used directly within an AppProvider structure');
  }
  return context;
};
