import React, { useState } from "react";
import { Product, CartItem } from "../types";
import { X, Trash2, Heart, ShoppingBag, Gift, ArrowRight, Check, ShieldCheck, Mail, MapPin } from "lucide-react";

interface CartWishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tab: "cart" | "wishlist";
  setDrawerTab: (tab: "cart" | "wishlist") => void;
  cart: CartItem[];
  wishlist: Product[];
  onUpdateCartQty: (productId: string, quantity: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onRemoveFromWishlist: (productId: string) => void;
  onMoveToCartFromWishlist: (product: Product) => void;
  onClearCart: () => void;
}

export default function CartWishlistDrawer({
  isOpen,
  onClose,
  tab,
  setDrawerTab,
  cart,
  wishlist,
  onUpdateCartQty,
  onRemoveFromCart,
  onRemoveFromWishlist,
  onMoveToCartFromWishlist,
  onClearCart,
}: CartWishlistDrawerProps) {
  const [giftWrap, setGiftWrap] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<"review" | "shipping" | "success">("review");
  
  // Checkout Shipping Form State
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  if (!isOpen) return null;

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const giftWrapCost = giftWrap ? 5 : 0;
  const shippingThreshold = 100;
  const isFreeShipping = subtotal >= shippingThreshold;
  const shippingCost = subtotal > 0 && !isFreeShipping ? 8.9 : 0;
  const finalTotal = subtotal + giftWrapCost + shippingCost;
  
  const missingForFreeShipping = shippingThreshold - subtotal;

  const handleStartCheckout = () => {
    setCheckoutStep("shipping");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !address.trim() || !email.trim()) {
      alert("Veuillez remplir les informations obligatoires s'il vous plaît.");
      return;
    }
    // Generate lovely mock order details
    const orderNum = `JB-2026-${Math.floor(Math.random() * 900000) + 100000}`;
    setOrderNumber(orderNum);
    setCheckoutStep("success");
  };

  const handleReset = () => {
    onClearCart();
    setCheckoutStep("review");
    setGiftWrap(false);
    setFullName("");
    setAddress("");
    setCity("");
    setZipCode("");
    setEmail("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      {/* Background click listener */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Slide-out Panel */}
      <div className="relative w-full max-w-md h-full bg-[#fff8f5] shadow-2xl flex flex-col z-10 animate-slide-left text-[#1e1b18]">
        
        {/* Panel Header */}
        <div className="p-6 border-b border-[#f4d2d2]/40 flex justify-between items-center bg-white/60">
          <div className="flex gap-4">
            <button
              onClick={() => { setDrawerTab("cart"); setCheckoutStep("review"); }}
              className={`font-serif text-lg font-bold pb-1 transition-all flex items-center gap-1.5 ${
                tab === "cart" ? "text-[#725858] border-b-2 border-[#725858]" : "text-[#817474]"
              }`}
            >
              <ShoppingBag className="w-4 h-4" /> Sac ({cart.length})
            </button>
            <button
              onClick={() => { setDrawerTab("wishlist"); setCheckoutStep("review"); }}
              className={`font-serif text-lg font-bold pb-1 transition-all flex items-center gap-1.5 ${
                tab === "wishlist" ? "text-[#725858] border-b-2 border-[#725858]" : "text-[#817474]"
              }`}
            >
              <Heart className="w-4 h-4" /> Envies ({wishlist.length})
            </button>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-black/5 rounded-full text-[#4f4444] hover:text-[#ba1a1a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Panel content based on step and tab */}
        {checkoutStep === "success" ? (
          /* Order success animation panel */
          <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-[#fed65b]/20 text-[#735c00] rounded-full flex items-center justify-center mb-6 animate-bounce">
              <Check className="w-9 h-9 font-bold" />
            </div>
            
            <span className="text-[10px] tracking-[0.3em] font-bold text-[#735c00] uppercase block mb-1">Félicitations</span>
            <h3 className="font-serif text-2.5xl text-[#725858] font-bold mb-4">Commande Confirmée !</h3>
            <div className="w-12 h-0.5 bg-[#725858] mb-6"></div>
            
            <p className="font-sans text-xs text-[#4f4444] leading-relaxed mb-6">
              Merci pour votre confiance, <strong>{fullName}</strong>. Votre écrin s'apprête à être emballé à la cire et expédié depuis notre atelier parisien.
            </p>

            <div className="bg-white border border-[#fddada] rounded-2xl p-4 w-full text-xs font-sans text-left space-y-2 mb-8">
              <div className="flex justify-between border-b pb-2">
                <span className="text-[#817474]">Commande :</span>
                <span className="font-mono font-bold text-[#725858]">{orderNumber}</span>
              </div>
              <div>
                <span className="text-[#817474] block">Adresse de livraison :</span>
                <span className="font-semibold text-[#1e1b18]">{address}, {zipCode} {city}</span>
              </div>
              <div className="pt-2 border-t flex justify-between">
                <span className="text-[#817474]">Montant Facturé :</span>
                <span className="font-bold text-[#735c00]">{finalTotal.toFixed(2)} €</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-[#725858] hover:bg-[#584141] text-white font-sans font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full transition-all"
            >
              Continuer mes découvertes
            </button>
          </div>
        ) : checkoutStep === "shipping" ? (
          /* Shipping delivery form */
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between">
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <h4 className="font-serif text-xl font-bold text-[#725858] mb-4">Informations de livraison</h4>
              
              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider text-[#817474] font-semibold mb-1 block">Nom Complet *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex: Marie Laurent"
                  className="w-full text-xs md:text-sm p-2.5 rounded border border-[#f4d2d2] outline-none focus:border-[#725858] bg-white text-[#1e1b18] font-sans"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider text-[#817474] font-semibold mb-1 block">Adresse Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ex: marie@email.com"
                  className="w-full text-xs md:text-sm p-2.5 rounded border border-[#f4d2d2] outline-none focus:border-[#725858] bg-white text-[#1e1b18] font-sans"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-sans tracking-wider text-[#817474] font-semibold mb-1 block">Adresse postale *</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Ex: 24 Rue de la Paix"
                  className="w-full text-xs md:text-sm p-2.5 rounded border border-[#f4d2d2] outline-none focus:border-[#725858] bg-white text-[#1e1b18] font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider text-[#817474] font-semibold mb-1 block">Code Postal *</label>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Ex: 75002"
                    className="w-full text-xs md:text-sm p-2.5 rounded border border-[#f4d2d2] outline-none focus:border-[#725858] bg-white text-[#1e1b18] font-sans"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-sans tracking-wider text-[#817474] font-semibold mb-1 block">Ville *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ex: Paris"
                    className="w-full text-xs md:text-sm p-2.5 rounded border border-[#f4d2d2] outline-none focus:border-[#725858] bg-white text-[#1e1b18] font-sans"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#f4d2d2]/40 bg-zinc-50 p-4 rounded-xl text-[11px] text-[#4f4444] space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>Sous-total :</span>
                  <span>{subtotal.toFixed(2)} €</span>
                </div>
                {giftWrap && (
                  <div className="flex justify-between">
                    <span>Emballage précuix :</span>
                    <span>+ 5.00 €</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Frais de port :</span>
                  <span>{isFreeShipping ? "Gratuit" : `${shippingCost.toFixed(2)} €`}</span>
                </div>
                <div className="flex justify-between font-bold text-[#735c00] text-xs pt-1.5 border-t">
                  <span>Total final :</span>
                  <span>{finalTotal.toFixed(2)} €</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep("review")}
                  className="flex-1 border border-[#817474] hover:bg-black/5 text-xs font-semibold py-3 rounded-full text-[#4f4444]"
                >
                  Retour au sac
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#725858] hover:bg-[#584141] text-white text-xs font-semibold py-3 rounded-full uppercase tracking-wider"
                >
                  Confirmer (Paypal / CB)
                </button>
              </div>
            </form>
          </div>
        ) : tab === "cart" ? (
          /* Shopping Bag reviews */
          <div className="flex-1 flex flex-col justify-between overflow-hidden">
            {/* Cart products list */}
            {cart.length === 0 ? (
              <div className="flex-1 overflow-y-auto p-10 flex flex-col items-center justify-center text-center">
                <ShoppingBag className="w-12 h-12 text-[#817474] opacity-50 mb-4" />
                <p className="font-sans text-sm text-[#4f4444]">Votre sac précieux est vide pour l'instant.</p>
                <button
                  onClick={onClose}
                  className="mt-4 text-xs font-sans font-bold text-[#725858] tracking-widest uppercase hover:underline"
                >
                  Visiter la collection
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Outlining shipping goal progress */}
                <div className="bg-[#fbf2ed] border border-[#ffd2d2]/40 p-3.5 rounded-xl text-xs font-sans">
                  {isFreeShipping ? (
                    <p className="text-[#735c00] font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Vous bénéficiez de la livraison standard gratuite ! 🕊️
                    </p>
                  ) : (
                    <p className="text-[#817474]">
                      Ajoutez encore <strong className="text-[#725858]">{missingForFreeShipping.toFixed(2)} €</strong> pour bénéficier de la <strong>livraison offerte</strong>.
                    </p>
                  )}
                  {/* Progress bar visual */}
                  <div className="w-full bg-zinc-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div
                      className="bg-[#735c00] h-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Items loop */}
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-4 border-b border-[#f4d2d2]/25 pb-4 items-start"
                    >
                      <img
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-xl object-cover bg-[#e9e1dc]/20 shrink-0"
                        src={item.product.image}
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="font-serif font-bold text-sm text-[#725858] line-clamp-1">
                          {item.product.name}
                        </h5>
                        <p className="font-sans text-xs text-[#735c00] font-semibold mt-0.5">
                          {item.product.price} €
                        </p>

                        {/* ENGRAVING CUSTOMIZED SPECIFICATION LABEL */}
                        {item.engraving && (
                          <span className="inline-block mt-1 text-[10px] bg-[#ffe088]/40 text-[#735c00] px-2 py-0.5 rounded font-sans font-semibold">
                            Gravure d'art : <span className="font-editorial normal-case">{item.engraving}</span>
                          </span>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          {/* Qty controller */}
                          <div className="flex items-center border border-[#f4d2d2] rounded-full overflow-hidden bg-white text-xs scale-90 -ml-2">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateCartQty(item.product.id, item.quantity - 1);
                                } else {
                                  onRemoveFromCart(item.product.id);
                                }
                              }}
                              className="px-2 py-1 hover:bg-[#fbf2ed]"
                            >
                              -
                            </button>
                            <span className="px-2 font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateCartQty(item.product.id, item.quantity + 1)}
                              className="px-2 py-1 hover:bg-[#fbf2ed]"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => onRemoveFromCart(item.product.id)}
                            className="text-[#817474] hover:text-[#ba1a1a] p-1 rounded-full hover:bg-black/5"
                            title="Supprimer un article"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* Cart Footer Calculations and button */}
            {cart.length > 0 && (
              <div className="p-6 bg-white border-t border-[#f4d2d2]/40 space-y-4 shadow-[0_-5px_15px_rgba(74,63,63,0.03)] pb-safe">
                
                {/* Gift Wrap option box with ribbon visualization */}
                <div 
                  onClick={() => setGiftWrap(!giftWrap)}
                  className={`border rounded-2xl p-4 cursor-pointer transition-all flex items-start gap-3 ${
                    giftWrap 
                      ? "border-[#fed65b] bg-[#fed65b]/5 shadow-xs" 
                      : "border-[#f4d2d2]/40 bg-zinc-50/50 hover:bg-[#fbf2ed]/40"
                  }`}
                >
                  <div className={`p-2 rounded-full ${giftWrap ? "bg-[#ffe088] text-[#735c00]" : "bg-zinc-200 text-[#817474]"}`}>
                    <Gift className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-left text-xs">
                    <div className="flex justify-between items-center font-bold text-[#725858]">
                      <span>Écrin cadeau & cire précieuse (+5,00 €)</span>
                      {giftWrap && <Check className="w-4 h-4 text-[#735c00]" />}
                    </div>
                    <p className="text-[#817474] font-sans text-[11px] mt-0.5">Votre bijou est disposé dans une boîte d'art scellée à la cire dorée avec carte personnalisée.</p>

                    {/* Dynamic golden loop ribbon animation representation */}
                    {giftWrap && (
                      <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#fed65b] to-transparent mt-3 rounded animate-pulse" />
                    )}
                  </div>
                </div>

                {/* Subtotals outline */}
                <div className="space-y-1.5 font-sans text-xs border-b pb-3">
                  <div className="flex justify-between text-[#4f4444]">
                    <span>Sous-total articles :</span>
                    <span>{subtotal.toFixed(2)} €</span>
                  </div>
                  {giftWrap && (
                    <div className="flex justify-between text-[#4f4444]">
                      <span>Emballage d'art Jolly :</span>
                      <span>5.00 €</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#4f4444]">
                    <span>Frais de port :</span>
                    <span>{isFreeShipping ? "Gratuit" : `${shippingCost.toFixed(2)} €`}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center font-serif font-bold text-[#1e1b18] text-base md:text-lg">
                  <span>Montant Total :</span>
                  <span className="text-[#735c00]">{finalTotal.toFixed(2)} €</span>
                </div>

                <button
                  onClick={handleStartCheckout}
                  className="w-full bg-[#725858] hover:bg-[#584141] text-white font-sans font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-md"
                >
                  Finaliser ma Commande <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Wishlist Tab Reviews */
          <div className="flex-1 overflow-y-auto p-6">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <Heart className="w-12 h-12 text-[#817474] opacity-50 mb-4" />
                <p className="font-sans text-sm text-[#4f4444]">Votre galerie d'envies secrettes est vide.</p>
                <button
                  onClick={onClose}
                  className="mt-4 text-xs font-sans font-bold text-[#725858] tracking-widest uppercase hover:underline"
                >
                  Ajouter des coups de cœur
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <span className="font-sans text-[10px] tracking-widest uppercase text-[#817474] font-bold block mb-4">Vos pièces favorites :</span>
                {wishlist.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex gap-4 border-b border-[#f4d2d2]/25 pb-4 items-center"
                  >
                    <img
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover bg-[#e9e1dc]/20 shrink-0"
                      src={prod.image}
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-serif font-bold text-sm text-[#725858] line-clamp-1">{prod.name}</h5>
                      <span className="font-sans text-xs text-[#735c00] font-semibold">{prod.price} €</span>
                    </div>

                    <div className="flex gap-2 shrink-0">
                      <button
                        onClick={() => onMoveToCartFromWishlist(prod)}
                        className="bg-[#725858] hover:bg-[#584141] text-white p-2 rounded-full"
                        title="Transférer au panier"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onRemoveFromWishlist(prod.id)}
                        className="text-[#817474] hover:text-[#ba1a1a] p-2 rounded-full border border-[#f4d2d2] hover:bg-black/5"
                        title="Retirer des envies"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
