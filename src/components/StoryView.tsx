import React, { useEffect, useState } from "react";
import { Sparkles, Award, Compass, CheckCircle, ArrowRight, Heart } from "lucide-react";

interface StoryViewProps {
  onExploreCollections: () => void;
}

export default function StoryView({ onExploreCollections }: StoryViewProps) {
  const [scrolled, setScrolled] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState(false);

  useEffect(() => {
    // Reveal animated sections gently
    const elements = document.querySelectorAll(".reveal-on-load");
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.remove("reveal-hidden");
        el.classList.add("reveal-visible");
      }, index * 150);
    });
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubmittedEmail(true);
      setTimeout(() => {
        setSubmittedEmail(false);
        setNewsletterEmail("");
      }, 5000);
    }
  };

  return (
    <div id="story-container" className="pt-16 pb-12">
      
      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Artisan bijoutier façonnant de l'or étincelant"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-95"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUmOaUEzM-crd87_C1EbLbWDakmq0l8gAyjRfvLqZaLGZWaYeBw-YR9Jdi9OlARCMxkDpb5hWXG5LyuYyGJt0m21mILIa-3NpXdZBs2HVzr9WG4P8t-87E_ww7KsUi1Ivyi6XFu3p01KpRBCcuG3tpGTtMd5FAkS5rpm4DsvjIR8BlWQXUFjtgXm9JXoFEcrjtOOn5DJycTBO3gAI50B4y2RTa-Im_e93eMqZnxjzH7S29dZmtOKEKc9zPHAxbFPIT_K1f8LSlvg"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fff8f5]/90 via-[#fff8f5]/60 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
          <div className="max-w-2xl reveal-on-load reveal-hidden">
            <span className="font-sans text-xs md:text-sm font-semibold text-[#735c00] tracking-[0.25em] uppercase mb-4 block">
              Depuis 2014
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-[#725858] font-bold mb-6 leading-tight">
              Notre Histoire
            </h2>
            <div className="w-16 h-[2px] bg-[#735c00] mb-6"></div>
            <p className="font-sans text-base md:text-lg text-[#4f4444] leading-relaxed max-w-xl">
              Plus que de simples parures, nos bijoux sont les gardiens de vos moments de bonheur. Découvrez comment Jolly Bijoux insuffle de la magie dans le quotidien par un artisanat d'art éthique et délicat.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onExploreCollections}
                className="bg-[#725858] hover:bg-[#584141] text-white px-8 py-3.5 rounded-full font-sans font-semibold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 flex items-center gap-2"
              >
                Visiter la Boutique <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Narrative Section */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left image column */}
          <div className="lg:col-span-5 reveal-on-load reveal-hidden">
            <div className="relative">
              <img
                alt="Outils de bijouterie fine disposés sur du lin doux avec des perles et des fils d'or"
                referrerPolicy="no-referrer"
                className="rounded-3xl shadow-xl w-full object-cover aspect-[4/5] object-center z-10 relative"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXu29YHoFf2URxAa7-XTX1xh2hA6yToHZW5dV3dizlZIUJq2z7wg-gB6uuBUb0EgVMy_pfBzDZHxQld3fpYuUn9FA5HpPi6VyIeAJAEUAW2cNrjXp2nLWseKUCHO2I2PmdgcwQ_398gFoECq6VZCLD22HzuCwgeXe-EZkvXXqUioqNB_Rkyo2XSdbUC6U_3uf9fS2VBTbapocrdtx5g5oJjKFU7iCYhWBU63nqGF6pyXtkOacvlJnaJrZufihNs_wd047Tp16uwegg"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#fddada] rounded-full -z-10 opacity-30 blur-3xl"></div>
            </div>
          </div>

          {/* Right text column */}
          <div className="lg:col-span-7 flex flex-col gap-6 reveal-on-load reveal-hidden">
            <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#725858]">
              L'écrin de notre savoir-faire
            </span>
            <h3 className="font-serif text-3xl md:text-4.5xl text-[#725858] font-bold leading-tight">
              L'Éclat d'un Instant
            </h3>
            <p className="font-sans text-base text-[#4f4444] leading-relaxed">
              L'aventure Jolly Bijoux est née d'une conviction simple : l'élégance ne devrait pas être réservée aux grandes occasions. Nous croyons que chaque café partagé, chaque rire spontané et chaque petite victoire personnelle mérite son propre éclat.
            </p>
            <p className="font-sans text-base text-[#4f4444] leading-relaxed">
              Inspirés par la lumière changeante des saisons et la force tranquille de la femme moderne, nos ateliers créent des pièces qui ne sont pas faites pour dormir dans un coffret, mais pour vivre, bouger, briller et respirer à l'unisson avec vous au fil des heures.
            </p>
            
            <div className="pt-4">
              <blockquote className="border-l-4 border-[#735c00] pl-6 italic text-[#725858] font-serif text-xl md:text-2xl leading-relaxed">
                "Un bijou Jolly, c'est un sourire que l'on porte sur soi."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Values Bento Grid */}
      <section className="py-20 bg-[#fbf2ed]">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-sans text-xs tracking-[0.25em] font-semibold uppercase text-[#735c00] mb-2 block">
              Nos Piliers Fondateurs
            </span>
            <h3 className="font-serif text-3xl md:text-5xl text-[#725858] font-bold">
              Ce qui nous anime
            </h3>
            <div className="w-20 h-1 bg-[#735c00] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Value 1 */}
            <div className="glass-card p-10 rounded-2xl shadow-[0_20px_40px_rgba(74,63,63,0.03)] border border-white/50 flex flex-col items-center text-center hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-[#f4d2d2] rounded-full flex items-center justify-center mb-6 text-[#725858]">
                <Sparkles className="w-7 h-7 text-[#725858] fill-[#fff]/40" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#725858] mb-4">Joie Quotidienne</h4>
              <p className="font-sans text-sm text-[#4f4444] leading-relaxed">
                Parce que le luxe n'est rien sans le plaisir, nous concevons des pièces légères et lumineuses qui illuminent votre teint et votre humeur jour après jour.
              </p>
            </div>

            {/* Value 2 */}
            <div className="glass-card p-10 rounded-2xl shadow-[0_20px_40px_rgba(74,63,63,0.03)] border border-white/50 flex flex-col items-center text-center hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-[#ffe088] rounded-full flex items-center justify-center mb-6 text-[#735c00]">
                <Award className="w-7 h-7 text-[#735c00]" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#725858] mb-4">Qualité Artisanale</h4>
              <p className="font-sans text-sm text-[#4f4444] leading-relaxed">
                Laiton doré à l'or fin 24 carats, perles et pierres fines sélectionnées à l'unité : nous marions l'artisanat français traditionnel et la résistance durable.
              </p>
            </div>

            {/* Value 3 */}
            <div className="glass-card p-10 rounded-2xl shadow-[0_20px_40px_rgba(74,63,63,0.03)] border border-white/50 flex flex-col items-center text-center hover:transform hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-[#dadad5] rounded-full flex items-center justify-center mb-6 text-[#5d5f5b]">
                <Compass className="w-7 h-7 text-[#5d5f5b]" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#725858] mb-4">Élégance Éthique</h4>
              <p className="font-sans text-sm text-[#4f4444] leading-relaxed">
                Nous travaillons en circuit court avec des fonderies et ateliers éthiques certifiés RJC, garantissant des conditions de travail justes et une empreinte locale maîtrisée.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 flex flex-col gap-6 reveal-on-load reveal-hidden">
            <span className="font-sans text-xs tracking-[0.25em] font-semibold text-[#735c00] uppercase">
              Chaque Geste Compte
            </span>
            <h3 className="font-serif text-3xl md:text-5xl text-[#725858] font-bold">
              De l'Esquisse à l'Écrin
            </h3>
            <p className="font-sans text-base text-[#4f4444] leading-relaxed mb-4">
              Chaque collection commence par un carnet de croquis et beaucoup d'inspiration dans notre studio parisien. Nous observons la nature, le souffle du vent sur le métal et la façon dont la lumière joue sur votre peau.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#735c00] mt-0.5 shrink-0" />
                <div>
                  <h5 className="font-sans font-semibold text-sm text-[#725858]">Dessins Originaux à Paris</h5>
                  <p className="font-sans text-xs md:text-sm text-[#4f4444]">Créés à la main à l'encre de Chine avant d'être modélisés par nos artisans d'art.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#735c00] mt-0.5 shrink-0" />
                <div>
                  <h5 className="font-sans font-semibold text-sm text-[#725858]">Sélection Rigoureuse des Perles et Pierres</h5>
                  <p className="font-sans text-xs md:text-sm text-[#4f4444]">Des gemmes d'eau douce rondes ou baroques choisies pour leur éclat nacré unique.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#735c00] mt-0.5 shrink-0" />
                <div>
                  <h5 className="font-sans font-semibold text-sm text-[#725858]">Assemblage & Polissage Miroir</h5>
                  <p className="font-sans text-xs md:text-sm text-[#4f4444]">Un fini parfait et des finitions polies miroir afin de magnifier les éclats du soleil ou de la lune.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4 reveal-on-load reveal-hidden">
            <div className="space-y-4 pt-12">
              <img
                alt="Carnet d'esquisse poétique de bijoux avec gemmes douces"
                referrerPolicy="no-referrer"
                className="rounded-2xl w-full aspect-[3/4] object-cover shadow-lg hover:scale-[1.03] transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvRozzqUnNmX952S35LZT5kwaqEq_n6nOBfN1gvQHFem2Zw5lz0sq8dd5iHFaokWdD78xL6n3MphgUlnDUx5euBsTdxo3FZIiBV6S9wCAVehAyA-wcrjQfIrj3ZEXHuz9D12ggxgxlc7x-4Y0XYII4KpPY8C8JhC7lr3nJbJtykQWyV9Vn4xbgALAaREOI96kTmOCoucKgBAA-ZB_ELVU1qzi9TxhohCKcIP9ERsTu8wJLKQK2kZggvTZXSVAlo_cr0I3-as0d2g"
              />
            </div>
            <div className="space-y-4">
              <img
                alt="Maillon doré délicat assemblé consciencieusement"
                referrerPolicy="no-referrer"
                className="rounded-2xl w-full aspect-[3/4] object-cover shadow-lg hover:scale-[1.03] transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsdlx_nrf9ETLjwhTjDnwSEZYw2pAMi6057-_OeLIEKFHM-hfPcWqYv2FRXScJh8n1PQZAG7AjP_A_1QR0ltb-Q3q0NMDqs_0DUOL7GtpikYBrgrm3AVyWvQQd-kpPrDWEMEAgH8H76ud1VgKIz2S2m8ZWL28nxKjmE5BrPxVLDGvXeKAXwu6brC8kzcYHZufBr62UV6jYbc1CrZGjODdpkyWOdowU8FwY7N3sv8NHUilTapg4rV-E6oINX4uajcv46zKwxfz-pg"
              />
            </div>
          </div>

        </div>
      </section>

      {/* CTA Find Favorite */}
      <section className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur-md p-10 md:p-16 rounded-3xl text-center shadow-xl border border-[#fed65b]/25 relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#f4d2d2] rounded-full opacity-20 blur-xl"></div>
          <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-[#ffe088] rounded-full opacity-25 blur-xl"></div>

          <span className="font-sans text-[11px] font-bold tracking-[0.25em] text-[#735c00] uppercase mb-3 block">
            Votre Prochain Trésor
          </span>
          <h3 className="font-serif text-3xl md:text-4.5xl text-[#725858] font-bold mb-4">
            Prête à trouver votre prochain coup de cœur ?
          </h3>
          <p className="font-sans text-[#4f4444] text-base md:text-lg max-w-xl mx-auto mb-10">
            Rejoignez notre communauté de femmes libres qui célèbrent leur propre lumière à fleur de peau.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <button
              onClick={onExploreCollections}
              className="bg-[#725858] hover:bg-[#584141] text-white px-10 py-4 rounded-full font-sans font-semibold text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Voir les Collections
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("newsletter-section");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-[#735c00] text-[#735c00] hover:bg-[#735c00]/5 px-10 py-4 rounded-full font-sans font-semibold text-xs tracking-wider uppercase transition-all active:scale-95"
            >
              Nous Suivre
            </button>
          </div>
        </div>
      </section>

      {/* Aesthetic Highlights Carousel Mock */}
      <section className="py-12 text-center text-[#725858] font-sans">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#735c00] font-semibold">Parlez avec notre styliste IA ou parcourez nos créations</p>
      </section>

    </div>
  );
}
