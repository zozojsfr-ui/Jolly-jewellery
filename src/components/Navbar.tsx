import React from "react";
import { Menu, ShoppingBag, Search, Heart, Sparkles, BookOpen } from "lucide-react";

interface NavbarProps {
  currentTab: "story" | "shop" | "advisor";
  setTab: (tab: "story" | "shop" | "advisor") => void;
  cartCount: number;
  wishlistCount: number;
  toggleCart: () => void;
  toggleWishlist: () => void;
  onSearchClick: () => void;
}

export default function Navbar({
  currentTab,
  setTab,
  cartCount,
  wishlistCount,
  toggleCart,
  toggleWishlist,
  onSearchClick,
}: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[rgba(255,248,245,0.75)] backdrop-blur-xl border-b border-[#ffd2d2]/20 shadow-[0_15px_30px_rgba(74,63,63,0.04)]">
      <div className="flex justify-between items-center px-4 md:px-10 h-16 max-w-7xl mx-auto">
        
        {/* Navigation Tabs (Left / Center Left) */}
        <div className="flex items-center gap-6">
          <button 
            id="nav-menu"
            onClick={() => setTab("story")}
            className="flex items-center gap-2 hover:opacity-80 transition-all duration-200 text-[#725858] font-medium text-sm focus:outline-none"
          >
            <Menu className="w-5 h-5" />
            <span className="hidden md:inline font-sans text-xs tracking-wider uppercase">Menu</span>
          </button>
          
          <nav className="hidden lg:flex items-center gap-6 text-xs font-sans tracking-widest uppercase text-[#4f4444]">
            <button
              onClick={() => setTab("story")}
              className={`hover:text-[#725858] transition-colors py-2 ${
                currentTab === "story" ? "text-[#725858] font-semibold border-b-2 border-[#725858]" : ""
              }`}
            >
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> Notre Histoire
              </span>
            </button>
            <button
              onClick={() => setTab("shop")}
              className={`hover:text-[#725858] transition-colors py-2 ${
                currentTab === "shop" ? "text-[#725858] font-semibold border-b-2 border-[#725858]" : ""
              }`}
            >
              La Boutique
            </button>
            <button
              onClick={() => setTab("advisor")}
              className={`hover:text-[#725858] transition-colors py-2 ${
                currentTab === "advisor" ? "text-[#725858] font-semibold border-b-2 border-[#725858]" : ""
              }`}
            >
              <span className="flex items-center gap-1.5 text-[#735c00]">
                <Sparkles className="w-3.5 h-3.5 text-[#735c00] fill-[#fed65b]/50 animate-pulse" /> Styliste IA
              </span>
            </button>
          </nav>
        </div>

        {/* Brand Name (Center) */}
        <div className="absolute left-1/2 transform -translate-x-1/2 text-center pointer-events-auto">
          <button
            onClick={() => setTab("shop")}
            className="focus:outline-none group active:scale-95 transition-transform"
          >
            <h1 className="font-serif text-2xl md:text-3.5xl text-[#725858] tracking-wider leading-none font-bold">
              Jolly Bijoux
            </h1>
            <p className="text-[9px] tracking-[0.3em] text-[#735c00] uppercase font-sans mt-0.5 group-hover:tracking-[0.35em] transition-all">
              mille ans d'éclat
            </p>
          </button>
        </div>

        {/* Action icons (Right) */}
        <div className="flex items-center gap-3">
          {/* Quick Shop shortcut in mobile */}
          <button
            onClick={() => setTab("shop")}
            className={`p-2 rounded-full lg:hidden ${currentTab === "shop" ? "text-[#725858] bg-[#f4d2d2]/40" : "text-[#4f4444]"}`}
            title="Boutique"
          >
            <span className="text-xs uppercase font-semibold font-sans">Boutique</span>
          </button>

          <button
            onClick={() => {
              setTab("shop");
              onSearchClick();
            }}
            className="p-2 text-[#4f4444] hover:text-[#725858] hover:bg-[#fbd2d2]/20 rounded-full transition-all"
            title="Rechercher"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={toggleWishlist}
            className="p-2 text-[#4f4444] hover:text-[#ba1a1a] hover:bg-[#fbd2d2]/20 rounded-full transition-all relative"
            title="Favoris"
          >
            <Heart className={`w-5 h-5 ${wishlistCount > 0 ? "fill-[#ba1a1a] text-[#ba1a1a]" : ""}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#725858] text-white text-[9px] md:text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={toggleCart}
            className="p-2 text-[#4f4444] hover:text-[#735c00] hover:bg-[#fed65b]/20 rounded-full transition-all relative"
            title="Panier"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#735c00] text-white text-[9px] md:text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
