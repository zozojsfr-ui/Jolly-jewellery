import React, { useState } from "react";
import { ArrowRight, Mail, Compass, ShieldCheck, MapPin, Heart, Sparkles } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setEmail("");
      }, 5000);
    }
  };

  return (
    <footer id="footer-section" className="w-full pt-20 pb-12 bg-[#fbf2ed] border-t border-[#f4d2d2]/40 text-[#1e1b18]">
      
      {/* Brand values / Perks row (Top of footer) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 md:px-12 border-b border-[#f4d2d2]/25 pb-12 mb-12 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-2.5">
          <MapPin className="w-6 h-6 text-[#725858]" />
          <h5 className="font-serif font-bold text-[#725858] text-sm md:text-base">Maison Parisienne</h5>
          <p className="font-sans text-xs text-[#4f4444] opacity-80 leading-relaxed max-w-xs">Nos dessins et l'assemblage final sont réalisés à la main au cœur de Paris.</p>
        </div>
        
        <div className="flex flex-col items-center md:items-start gap-2.5">
          <Compass className="w-6 h-6 text-[#725858]" />
          <h5 className="font-serif font-bold text-[#725858] text-sm md:text-base">Savoir-Faire Garanti</h5>
          <p className="font-sans text-xs text-[#4f4444] opacity-80 leading-relaxed max-w-xs">Garantie anti-ternissement de 2 ans sur toutes nos pièces doublement dorées.</p>
        </div>

        <div className="flex flex-col items-center md:items-start gap-2.5">
          <ShieldCheck className="w-6 h-6 text-[#725858]" />
          <h5 className="font-serif font-bold text-[#725858] text-sm md:text-base">Livraison Éco-Conçue</h5>
          <p className="font-sans text-xs text-[#4f4444] opacity-80 leading-relaxed max-w-xs">Nos colis et écrins d'expédition d'art utilisent du carton recyclé et du lin naturel.</p>
        </div>
      </div>

      {/* Main Footer Sitemap Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6 md:px-12 font-sans text-xs md:text-sm">
        
        {/* Brand about column */}
        <div className="space-y-4">
          <h4 className="font-serif text-2xl text-[#725858] font-bold">Jolly Bijoux</h4>
          <p className="text-[#4f4444] leading-relaxed pr-6 text-xs md:text-sm max-w-xs">
            L'éclat quotidien pour des moments inoubliables. Maison française de haute joaillerie accessible fondée en 2014.
          </p>
          <div className="flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-[#735c00] font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#735c00] fill-white" /> Atelier Parisien • Est. 2014
          </div>
        </div>

        {/* Aide / Help Column */}
        <div className="flex flex-col gap-3">
          <h5 className="font-sans text-[11px] font-bold text-[#725858] uppercase tracking-widest mb-2">AIDE</h5>
          <a href="#footer-section" className="text-[#4f4444] hover:text-[#725858] transition-colors hover:underline">Contact client</a>
          <a href="#footer-section" className="text-[#4f4444] hover:text-[#725858] transition-colors hover:underline">Livraison & Colis précieux</a>
          <a href="#footer-section" className="text-[#4f4444] hover:text-[#725858] transition-colors hover:underline">Retours d'écrins</a>
          <a href="#footer-section" className="text-[#4f4444] hover:text-[#725858] transition-colors hover:underline">Charte de confidentialité</a>
        </div>

        {/* Newsletter subscribe column */}
        <div id="newsletter-section" className="space-y-4">
          <h5 className="font-sans text-[11px] font-bold text-[#725858] uppercase tracking-widest mb-2">NEWSLETTER</h5>
          <p className="text-[#4f4444] text-xs">Inscrivez-vous pour nos lancements exclusifs et ventes privées confidentielles.</p>
          
          <form onSubmit={handleSubscribe} className="flex border-b border-[#735c00] pb-2 pt-1 max-w-xs">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              className="bg-transparent border-none text-xs md:text-sm focus:outline-none focus:ring-0 w-full placeholder:text-[#817474]/50 text-[#1e1b18] outline-none"
            />
            <button
              type="submit"
              className="text-[#735c00] hover:scale-110 shrink-0 transition-transform cursor-pointer"
              title="S'abonner"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {success && (
            <p className="text-xs text-[#735c00] font-semibold animate-pulse">
              ✨ Bienvenue dans notre sillage ! Votre invitation exclusive vous attend dans votre boîte de réception.
            </p>
          )}
        </div>

      </div>

      {/* Under footer alignment bar */}
      <div className="mt-16 text-center text-[#4f4444] text-[10px] md:text-xs tracking-wider px-4 border-t border-[#f4d2d2]/20 pt-8 max-w-7xl mx-auto">
        © 2026 Jolly Bijoux. Crafted for daily milestones. <Heart className="w-3 h-3 text-[#ba1a1a] fill-[#ba1a1a] inline mx-1" /> Paris.
      </div>

    </footer>
  );
}
