import React, { useState } from "react";
import { Product, PRODUCTS } from "../types";
import { Heart, Search, Eye, Sparkles, SlidersHorizontal, Check, ArrowRight, MessageSquare, Star, X, Sparkle, Tag } from "lucide-react";

interface CatalogViewProps {
  onAddToCart: (product: Product, quantity: number, engraving?: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: string[];
  onOpenStylistWithProduct: (productName: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function CatalogView({
  onAddToCart,
  onAddToWishlist,
  wishlist,
  onOpenStylistWithProduct,
  searchTerm,
  setSearchTerm,
}: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");
  
  // Modal state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [engravingText, setEngravingText] = useState<string>("");
  const [engravingSuccess, setEngravingSuccess] = useState<boolean>(false);

  // Filter products based on category, search title & details
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.materials.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.gemstone.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0; // default order
  });

  const categories = [
    { id: "all", label: "Tout Voir" },
    { id: "bagues", label: "Bagues" },
    { id: "colliers", label: "Colliers" },
    { id: "bracelets", label: "Bracelets" },
    { id: "boucles", label: "Boucles d'oreilles" },
  ];

  const triggerOpenDetails = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setEngravingText("");
    setEngravingSuccess(false);
  };

  const handleCloseDetails = () => {
    setSelectedProduct(null);
  };

  const handleApplyEngraving = () => {
    if (engravingText.trim()) {
      setEngravingSuccess(true);
      setTimeout(() => setEngravingSuccess(false), 3000);
    }
  };

  const isProductInWishlist = (productId: string) => wishlist.includes(productId);

  return (
    <div id="catalog-section" className="pt-24 pb-16 px-4 md:px-10 max-w-7xl mx-auto">
      
      {/* Editorial Title & Floating Vibe */}
      <div className="text-center mb-10">
        <span className="font-sans text-[11px] font-bold tracking-[0.3em] text-[#735c00] uppercase mb-2 block">
          L'Inspiration du Maître Artisan
        </span>
        <h2 className="font-serif text-3.5xl md:text-5xl text-[#725858] font-bold">
          La Boutique Curative
        </h2>
        <div className="w-12 h-0.5 bg-[#725858] mx-auto mt-4"></div>
      </div>

      {/* Controls: Search, Select Filter and Sort */}
      <div className="bg-white/50 border border-[#f4d2d2]/40 rounded-3xl p-6 mb-10 shadow-sm flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        
        {/* Search Input inline */}
        <div className="relative flex-1 max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-[#725858]">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher une gemme, un métal, un collier..."
            className="w-full pl-9 pr-4 py-2.5 rounded-full border border-[#f4d2d2] focus:outline-none focus:ring-1 focus:ring-[#725858] bg-white text-xs md:text-sm font-sans placeholder-[#817474]/70"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#817474] font-semibold hover:text-[#725858]"
            >
              Effacer
            </button>
          )}
        </div>

        {/* Sort drop down */}
        <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-[#725858]" />
          <span className="font-sans text-xs font-semibold text-[#4f4444] uppercase tracking-wider">Trier :</span>
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="text-xs bg-white border border-[#f4d2d2] rounded-full px-3 py-2 outline-none text-[#4f4444] focus:ring-1 focus:ring-[#725858] cursor-pointer"
          >
            <option value="default">Par défaut</option>
            <option value="price-asc">Prix croissants</option>
            <option value="price-desc">Prix décroissants</option>
            <option value="rating">Mieux notés</option>
          </select>
        </div>

      </div>

      {/* Categories Filter list styled as pills */}
      <div className="flex gap-2 overflow-x-auto pb-6 hide-scrollbar justify-start md:justify-center">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-6 py-2.5 rounded-full text-xs font-sans tracking-wide uppercase transition-all duration-300 whitespace-nowrap active:scale-95 ${
              selectedCategory === cat.id
                ? "bg-[#725858] text-white shadow-sm font-semibold"
                : "bg-white/60 border border-[#f4d2d2]/40 text-[#4f4444] hover:bg-[#f4d2d2]/15"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Catalog Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white/40 border border-[#fddada]/20 rounded-2xl">
          <p className="font-sans text-sm text-[#4f4444]">Aucun précieux bijou ne correspond à vos critères.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}
            className="mt-4 inline-block text-xs font-semibold text-[#725858] underline tracking-widest uppercase hover:text-[#584141]"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div id="products-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.map((product) => {
            const wishes = isProductInWishlist(product.id);
            return (
              <div
                key={product.id}
                className="group relative bg-white rounded-3xl overflow-hidden hover:transform hover:-translate-y-1 transition-all duration-300 border border-[#ffd2d2]/15 shadow-sm hover:shadow-md"
              >
                {/* Product Badge */}
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-[#f4d2d2] text-[#725959] text-[10px] font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/60">
                    {product.badge}
                  </span>
                )}

                {/* Wishlist Shortcut Icon */}
                <button
                  onClick={() => onAddToWishlist(product)}
                  className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/80 backdrop-blur-md text-[#4f4444] hover:text-[#ba1a1a] shadow-sm hover:shadow-md transition-all duration-200 active:scale-90"
                  title="Ajouter aux envies"
                >
                  <Heart className={`w-4 h-4 ${wishes ? "fill-[#ba1a1a] text-[#ba1a1a]" : ""}`} />
                </button>

                {/* Jewelry Image container */}
                <div 
                  onClick={() => triggerOpenDetails(product)}
                  className="relative aspect-square overflow-hidden bg-[#e9e1dc]/30 cursor-pointer"
                >
                  <img
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src={product.image}
                  />
                  <div className="absolute inset-0 bg-[#725858]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white/95 text-[#725858] font-semibold text-xs py-2.5 px-5 rounded-full shadow-lg flex items-center gap-1.5 tracking-wider uppercase">
                      <Eye className="w-4 h-4" /> Révéler le bijou
                    </span>
                  </div>
                </div>

                {/* Material metadata bar */}
                <div className="px-5 py-3 border-b border-[#fbf2ed] flex justify-between items-center text-[10px] uppercase font-sans tracking-widest text-[#735c00] font-semibold">
                  <span>{product.gemstone}</span>
                  {product.customizable && (
                    <span className="flex items-center gap-1 text-[#725858] bg-[#f4d2d2]/30 px-2 py-0.5 rounded">
                      <Sparkles className="w-3 h-3 text-[#725858] fill-white" /> Gravable
                    </span>
                  )}
                </div>

                {/* Text Description */}
                <div className="p-6">
                  <h4 
                    onClick={() => triggerOpenDetails(product)}
                    className="font-serif text-lg md:text-xl text-[#725858] font-bold mb-2 cursor-pointer hover:text-[#735c00] transition-colors"
                  >
                    {product.name}
                  </h4>
                  <p className="font-sans text-xs text-[#4f4444] opacity-80 leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#fbf2ed]">
                    <span className="font-sans text-base font-bold text-[#735c00]">
                      {product.price} €
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onOpenStylistWithProduct(product.name)}
                        className="p-2 border border-[#f4d2d2] hover:bg-[#725858]/5 rounded-full text-[#725858] transition-all"
                        title="Demander conseil au styliste IA pour assortir"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => triggerOpenDetails(product)}
                        className="bg-[#725858] hover:bg-[#584141] text-white text-xs font-semibold px-4 py-2 rounded-full font-sans transition-all tracking-wider uppercase"
                      >
                        Acheter
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Floating Sparkle Promo banner */}
      <div className="mt-16 bg-[#fff8f5] border border-[#fddada] rounded-3xl p-8 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Sparkle className="w-24 h-24 text-[#725858]" />
        </div>
        <div className="relative z-10">
          <span className="font-sans text-[10px] tracking-[0.3em] font-bold text-[#735c00] uppercase block mb-1">Livraison Offerte</span>
          <h4 className="font-serif text-xl md:text-2xl text-[#725858] font-bold">Un écrin cadeau poétique inclus</h4>
          <p className="font-sans text-xs text-[#4f4444] mt-1.5">Profitez d'une livraison standard gratuite dès 100€ d'achats avec notre célèbre emballage scellé d'art.</p>
        </div>
        <button
          onClick={() => setSelectedCategory("all")}
          className="bg-white hover:bg-[#f4d2d2]/15 text-[#725858] border border-[#fddada] font-sans font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-full shrink-0 transition-all shadow-xs"
        >
          Découvrir toute la collection
        </button>
      </div>

      {/* GORGEOUS PRODUCT REVEAL MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-[#4a3f3f]/40 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-[#fff8f5] rounded-3xl shadow-2xl border border-white/50 overflow-hidden text-[#1e1b18] animate-fade-in max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-4 md:p-6 border-b border-[#f4d2d2]/30 flex justify-between items-center bg-white/60">
              <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-[#735c00] uppercase flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#735c00]" /> {selectedProduct.category === "bagues" ? "Bague fine" : selectedProduct.category === "colliers" ? "Collier d'art" : selectedProduct.category === "bracelets" ? "Bracelet cascade" : "Boucles de créateur"} :: Savoir-faire Jolly
              </span>
              <button
                onClick={handleCloseDetails}
                className="p-1.5 text-[#4f4444] hover:text-[#ba1a1a] hover:bg-black/5 rounded-full transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content container Scrollable */}
            <div className="overflow-y-auto p-6 md:p-10 flex-1">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                
                {/* Visual Imagery and Engraving Live Preview Simulation block */}
                <div className="flex flex-col gap-4">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#e9e1dc]/30 shadow-md">
                    <img
                      alt={selectedProduct.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      src={selectedProduct.image}
                    />

                    {/* LIVE ENGRAVING TEXT ANIMATED LAYER */}
                    {selectedProduct.customizable && engravingText.trim() && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="relative text-center select-none pt-40 md:pt-48">
                          <p className="font-serif italic font-medium text-lg md:text-xl text-[#ffffff] bg-black/60 backdrop-blur-xs px-4 py-1.5 rounded-full select-none tracking-widest leading-none shadow-sm border border-white/20">
                            Gravure : <span className="font-editorial normal-case text-amber-200">{engravingText}</span>
                          </p>
                          <p className="text-[9px] tracking-wider text-white mt-1 uppercase font-semibold text-shadow-sm">Aperçu direct sur métal</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-[10px] text-center text-[#817474] font-sans tracking-wide italic">
                    {selectedProduct.customizable 
                      ? "✨ Entrez votre texte personnalisé ci-dessous pour le voir simuler sur votre bijou." 
                      : "📸 Photographie contractuelle de notre dernière coulée d'atelier."}
                  </p>
                </div>

                {/* Metadata & Actions Column */}
                <div className="flex flex-col gap-6 justify-between">
                  <div>
                    <h3 className="font-serif text-2.5xl md:text-3.5xl text-[#725858] font-bold leading-tight">
                      {selectedProduct.name}
                    </h3>
                    
                    <div className="flex items-center gap-4 mt-2">
                      <span className="font-sans text-xl md:text-2xl font-bold text-[#735c00]">
                        {selectedProduct.price} €
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="font-sans text-xs font-semibold text-[#4f4444]">{selectedProduct.rating}</span>
                        <span className="text-[#817474] text-xs">(Avis vérifiés)</span>
                      </div>
                    </div>

                    <div className="w-full h-px bg-[#f4d2d2]/40 my-4"></div>

                    <p className="font-sans text-sm text-[#4f4444] leading-relaxed mb-4">
                      {selectedProduct.description}
                    </p>

                    <div className="bg-[#fbf2ed] rounded-xl p-4 border border-[#ffd2d2]/25 grid grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <span className="text-[#817474] block uppercase tracking-wider text-[10px]">Matériaux :</span>
                        <span className="text-[#725858] font-semibold">{selectedProduct.materials}</span>
                      </div>
                      <div>
                        <span className="text-[#817474] block uppercase tracking-wider text-[10px]">Gemme :</span>
                        <span className="text-[#725858] font-semibold">{selectedProduct.gemstone}</span>
                      </div>
                    </div>

                    {/* CUSTOMIZABLE ENGRAVING CONTROL BLOCK */}
                    {selectedProduct.customizable && (
                      <div className="mt-6 border border-[#fed65b]/30 p-4 rounded-xl bg-[#fed65b]/5">
                        <div className="flex items-center justify-between mb-2">
                          <label className="text-xs uppercase font-sans font-bold text-[#725858] tracking-widest flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-[#735c00] fill-white" /> Atelier de Gravure Jolly
                          </label>
                          <span className="text-[10px] font-sans text-[#817474]">
                            {engravingText.length}/{selectedProduct.engravedTextLimit || 12} cars max
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            maxLength={selectedProduct.engravedTextLimit || 12}
                            value={engravingText}
                            onChange={(e) => setEngravingText(e.target.value)}
                            placeholder="Ex: Clara, M + L, 2026..."
                            className="flex-1 text-xs md:text-sm p-2 rounded border border-[#f4d2d2] outline-none focus:border-[#725858] bg-white text-[#1e1b18]"
                          />
                          <button
                            onClick={handleApplyEngraving}
                            className="bg-[#735c00] hover:bg-[#574500] text-white text-xs font-semibold px-4 py-2 rounded font-sans transition-all"
                          >
                            Valider
                          </button>
                        </div>
                        {engravingSuccess && (
                          <p className="text-[11px] text-[#735c00] mt-1.5 font-sans flex items-center gap-1 font-semibold animate-pulse">
                            <Check className="w-3.5 h-3.5" /> Personnalisation enregistrée avec succès !
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Quantity and Add controls */}
                  <div className="mt-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#4f4444]">Quantité :</span>
                      <div className="flex items-center border border-[#f4d2d2] rounded-full bg-white overflow-hidden">
                        <button
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          className="px-3 py-1.5 hover:bg-[#fbf2ed] text-xs font-bold focus:outline-none"
                        >
                          -
                        </button>
                        <span className="px-4 font-sans text-xs font-semibold">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="px-3 py-1.5 hover:bg-[#fbf2ed] text-xs font-bold focus:outline-none"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => {
                          onAddToCart(selectedProduct, quantity, engravingText);
                          handleCloseDetails();
                        }}
                        className="flex-1 bg-[#725858] hover:bg-[#584141] text-white font-sans font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                        Ajouter au Panier ({(selectedProduct.price * quantity)} €)
                      </button>
                      <button
                        onClick={() => onAddToWishlist(selectedProduct)}
                        className="p-3.5 border border-[#725858] rounded-full hover:bg-[#725858]/5 transition-all active:scale-95 flex items-center justify-center text-[#725858]"
                        title="Ajouter aux envies"
                      >
                        <Heart className={`w-5 h-5 ${isProductInWishlist(selectedProduct.id) ? "fill-[#ba1a1a] text-[#ba1a1a] border-none" : ""}`} />
                      </button>
                    </div>

                    {/* Quick Style assist shortcut button */}
                    <button
                      onClick={() => {
                        onOpenStylistWithProduct(selectedProduct.name);
                        handleCloseDetails();
                      }}
                      className="mt-4 w-full border border-dashed border-[#ffd2d2] py-2 rounded-xl text-[11px] font-sans font-semibold text-[#725858] hover:bg-[#f4d2d2]/20 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#735c00] fill-white" /> Demander des idées de tenues associées à Clara IA
                    </button>
                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
