import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import StoryView from "./components/StoryView";
import CatalogView from "./components/CatalogView";
import AiAdvisorView from "./components/AiAdvisorView";
import CartWishlistDrawer from "./components/CartWishlistDrawer";
import Footer from "./components/Footer";
import { Product, CartItem, PRODUCTS } from "./types";
import { Sparkles, ShoppingBag, Heart, Search, BookOpen, Check } from "lucide-react";

export default function App() {
  const [currentTab, setTab] = useState<"story" | "shop" | "advisor">("story");
  
  // Persistent shopping states using client-side localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("jolly_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem("jolly_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<"cart" | "wishlist">("cart");
  const [searchTerm, setSearchTerm] = useState("");
  const [initialProductQuery, setInitialProductQuery] = useState("");

  // Notification Toast states
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem("jolly_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("jolly_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Scroll to top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentTab]);

  const triggerToast = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  const handleAddToCart = (product: Product, quantity: number, engraving?: string) => {
    setCart((prev) => {
      // Check if product is already in cart with EXACT same engraving configuration
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.engraving === engraving
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, engraving }];
      }
    });

    triggerToast(`✨ ${quantity}x "${product.name}" ajouté avec délicatesse à votre sac !`);
  };

  const handleAddToWishlist = (product: Product) => {
    setWishlist((prev) => {
      const isAlready = prev.some((p) => p.id === product.id);
      if (isAlready) {
        // Remove from wishlist
        triggerToast(`🤍 "${product.name}" retiré de vos coups de cœur.`);
        return prev.filter((p) => p.id !== product.id);
      } else {
        // Add to wishlist
        triggerToast(`❤️ "${product.name}" ajouté à votre galerie d'envies.`);
        return [...prev, product];
      }
    });
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleMoveToCartFromWishlist = (product: Product) => {
    // Add 1 unit to cart
    handleAddToCart(product, 1);
    // Remove from wishlist
    handleRemoveFromWishlist(product.id);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Open custom stylist drawer with product name
  const handleOpenStylistWithProduct = (productName: string) => {
    setInitialProductQuery(productName);
    setTab("advisor");
  };

  const toggleCartDrawer = () => {
    setDrawerTab("cart");
    setDrawerOpen(!drawerOpen);
  };

  const toggleWishlistDrawer = () => {
    setDrawerTab("wishlist");
    setDrawerOpen(!drawerOpen);
  };

  const handleSearchShortcut = () => {
    setTab("shop");
    // Gently scroll to filters container
    const element = document.getElementById("catalog-section");
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistIds = wishlist.map((p) => p.id);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#fff8f5] select-text">
      
      {/* Visual Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setTab={setTab}
        cartCount={cartTotalCount}
        wishlistCount={wishlist.length}
        toggleCart={toggleCartDrawer}
        toggleWishlist={toggleWishlistDrawer}
        onSearchClick={handleSearchShortcut}
      />

      {/* Main Views Container */}
      <main className="flex-1 pb-20 md:pb-0">
        {currentTab === "story" && (
          <StoryView onExploreCollections={() => setTab("shop")} />
        )}
        {currentTab === "shop" && (
          <CatalogView
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            wishlist={wishlistIds}
            onOpenStylistWithProduct={handleOpenStylistWithProduct}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        )}
        {currentTab === "advisor" && (
          <AiAdvisorView
            initialProductQuery={initialProductQuery}
            onClearProductQuery={() => setInitialProductQuery("")}
            onViewProductDetails={(prodName) => {
              setTab("shop");
              setSearchTerm(prodName);
              handleSearchShortcut();
            }}
          />
        )}
      </main>

      {/* Elegant Footer Sitemaps */}
      <Footer />

      {/* Slideout Side Cart / Wishlist Panel */}
      <CartWishlistDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        tab={drawerTab}
        setDrawerTab={setDrawerTab}
        cart={cart}
        wishlist={wishlist}
        onUpdateCartQty={handleUpdateCartQty}
        onRemoveFromCart={handleRemoveFromCart}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onMoveToCartFromWishlist={handleMoveToCartFromWishlist}
        onClearCart={handleClearCart}
      />

      {/* FLOATING RICH TOAST NOTIFICATIONS */}
      {showToast && (
        <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 animate-bounce">
          <div className="bg-[#1e1b18] text-white border border-[#fed65b]/40 rounded-2xl py-3 px-5 shadow-2xl flex items-center gap-2.5 max-w-sm">
            <div className="w-5 h-5 bg-[#fed65b] text-[#735c00] rounded-full flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <p className="font-sans text-xs font-semibold leading-tight pr-1 text-[#fff8f5]">
              {toastMessage}
            </p>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR BAR (Exactly as modeled in template) */}
      <nav className="fixed bottom-0 left-0 w-full z-30 md:hidden bg-[rgba(255,248,245,0.85)] backdrop-blur-lg border-t border-[#f4d2d2]/40 flex justify-around items-center h-16 pb-safe shadow-[0_-10px_30px_rgba(74,63,63,0.05)]">
        <button
          onClick={() => setTab("shop")}
          className={`flex flex-col items-center gap-0.5 justify-center flex-1 text-center py-2 ${
            currentTab === "shop" ? "text-[#725858] font-bold" : "text-[#817474]"
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] font-semibold uppercase tracking-wider font-sans">Shop</span>
        </button>
        
        <button
          onClick={() => {
            setTab("shop");
            setTimeout(() => {
              const element = document.getElementById("catalog-section");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }, 100);
          }}
          className="flex flex-col items-center gap-0.5 justify-center flex-1 text-center py-2 text-[#817474]"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-semibold uppercase tracking-wider font-sans">Recherche</span>
        </button>

        <button
          onClick={toggleWishlistDrawer}
          className="flex flex-col items-center gap-0.5 justify-center flex-1 text-center py-2 text-[#817474] relative"
        >
          <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-[#ba1a1a] text-[#ba1a1a]" : ""}`} />
          <span className="text-[10px] font-semibold uppercase tracking-wider font-sans">Envies</span>
          {wishlist.length > 0 && (
            <span className="absolute top-1 right-6 bg-[#725858] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {wishlist.length}
            </span>
          )}
        </button>

        <button
          onClick={toggleCartDrawer}
          className="flex flex-col items-center gap-0.5 justify-center flex-1 text-center py-2 text-[#817474] relative"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartTotalCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#735c00] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartTotalCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider font-sans">Panier</span>
        </button>
      </nav>

    </div>
  );
}
