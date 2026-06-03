import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare, Compass, HelpCircle, AlertCircle, ShoppingBag, Eye, Heart } from "lucide-react";
import { Product, PRODUCTS } from "../types";

interface AiAdvisorViewProps {
  initialProductQuery: string;
  onClearProductQuery: () => void;
  onViewProductDetails: (productName: string) => void;
}

interface Message {
  role: "user" | "model";
  text: string;
  isMock?: boolean;
}

export default function AiAdvisorView({
  initialProductQuery,
  onClearProductQuery,
  onViewProductDetails,
}: AiAdvisorViewProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Bonjour ! ✨ Je suis Clara, votre conseillère et styliste personnelle de la maison Jolly Bijoux.\n\nQuelle heureuse occasion préparez-vous ? Que ce soit pour sublimer votre tenue lors d'un dîner romantique, dénicher le cadeau d'une vie, ou simplement vous faire plaisir, je suis à votre entière disposition pour vous guider dans le choix de l'or et des pierres précieuses éthiques.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Pre-curated prompts to invite the user to choose
  const suggestionPrompts = [
    { text: "Quelle parure offrir pour un anniversaire d'or ?", icon: "🎁" },
    { text: "Comment accorder la Bague Éclat d'Ambre avec une tenue ?", icon: "✨" },
    { text: "Proposez-moi un cadeau merveilleux à moins de 100€", icon: "💍" },
    { text: "Dites-m'en plus sur l'origine éthique de vos gemmes d'eau douce", icon: "🌱" },
  ];

  // If a quick styling advice prompt was triggered from a product card details page automatically index it in input
  useEffect(() => {
    if (initialProductQuery) {
      handleSendQuery(`Bonjour ! J'aimerais des conseils sur mesure pour assortir le bijou : ${initialProductQuery}`);
      onClearProductQuery();
    }
  }, [initialProductQuery]);

  useEffect(() => {
    // Scroll automatically to bottom of conversation
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendQuery = async (queryText?: string) => {
    const textToSend = queryText || inputValue;
    if (!textToSend.trim()) return;

    setInputValue("");
    const userMessage: Message = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // API request to server.ts
      const response = await fetch("/api/stylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: messages.slice(1), // omit the initial welcome greeting
          message: textToSend,
        }),
      });

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const data = await response.json();
      const modelMessage: Message = {
        role: "model",
        text: data.reply,
        isMock: data.isMock,
      };
      setMessages((prev) => [...prev, modelMessage]);

    } catch (error: any) {
      console.error("Stylist API Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Mille excuses, mon lien de cristal parisien semble perturbé pour le moment. 🕊️\n\n**Note technique :** Veuillez vérifier que votre serveur tourne bien sur le port 3000. Je reste disponible pour vous présenter ma collection !",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Render text helper to detect if model mentioned any catalogue products, and show interactive buttons for them!
  const detectProductsInRepliedText = (text: string) => {
    const mentioned: Product[] = [];
    PRODUCTS.forEach((prod) => {
      // Case-insensitive check
      if (text.toLowerCase().includes(prod.name.toLowerCase())) {
        if (!mentioned.some(p => p.id === prod.id)) {
          mentioned.push(prod);
        }
      }
    });
    return mentioned;
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-10 max-w-5xl mx-auto flex flex-col h-[calc(100vh-6rem)]">
      
      {/* Intro Header */}
      <div className="flex items-center gap-4 bg-white/70 backdrop-blur-md p-5 border border-[#ffd2d2]/40 rounded-3xl shadow-xs shrink-0 mb-4">
        <div className="w-12 h-12 bg-[#ffe088] rounded-full flex items-center justify-center text-[#735c00] shrink-0">
          <Sparkles className="w-6 h-6 text-[#735c00] fill-white" />
        </div>
        <div>
          <h3 className="font-serif text-lg md:text-xl text-[#725858] font-bold">
            Clara :: Votre Styliste Personnelle
          </h3>
          <p className="font-sans text-[10px] text-[#817474] uppercase tracking-widest font-semibold">
            Salon d'orientation précieux Jolly Bijoux • Paris
          </p>
        </div>
      </div>

      {/* Message Chat Flow Container */}
      <div className="flex-1 overflow-y-auto pr-2 mb-4 space-y-4 hide-scrollbar">
        {messages.map((msg, index) => {
          const isModel = msg.role === "model";
          const mentionedProducts = isModel ? detectProductsInRepliedText(msg.text) : [];

          return (
            <div
              key={index}
              className={`flex flex-col ${isModel ? "items-start" : "items-end"} max-w-full`}
            >
              <div
                className={`p-5 rounded-2xl text-xs md:text-sm leading-relaxed max-w-[85%] font-sans ${
                  isModel
                    ? "bg-white text-[#1e1b18] border border-[#f4d2d2]/45 rounded-tl-none shadow-xs"
                    : "bg-[#725858] text-white rounded-tr-none shadow-sm"
                }`}
              >
                {/* Format paragraphs properly manually with simple splits to preserve elegant line breaks */}
                <div className="space-y-3 whitespace-pre-line">
                  {msg.text}
                </div>

                {/* Demonstration Alert notice */}
                {isModel && msg.isMock && (
                  <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-[#735c00] flex items-start gap-2 font-sans font-medium">
                    <AlertCircle className="w-4 h-4 text-[#735c00] mt-0.5 shrink-0" />
                    <span>Mode Démonstration Actif. Configurez votre clé API Gemini pour débloquer sa véritable sagesse stylistique autonome.</span>
                  </div>
                )}
              </div>

              {/* DYNAMIC CARD EMBEDS: If assistant replies mentioning actual catalog products, render shortcut clickables! */}
              {isModel && mentionedProducts.length > 0 && (
                <div className="mt-2.5 ml-4 flex flex-wrap gap-3 max-w-[90%]">
                  {mentionedProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex items-center gap-3 bg-white border border-[#f4d2d2]/40 rounded-xl p-2.5 shadow-xs hover:shadow-sm transition-all text-xs"
                    >
                      <img
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover bg-[#e9e1dc]/20"
                        src={prod.image}
                      />
                      <div>
                        <h5 className="font-serif font-bold text-[#725858]">{prod.name}</h5>
                        <span className="font-sans text-[#735c00] font-semibold">{prod.price} €</span>
                      </div>
                      <button
                        onClick={() => onViewProductDetails(prod.name)}
                        className="bg-[#725858] hover:bg-[#584141] text-white text-[10px] font-sans font-semibold tracking-wider uppercase px-2.5 py-1.5 rounded-lg ml-2"
                      >
                        Voir
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="bg-white text-[#1e1b18] border border-[#f4d2d2]/45 rounded-2xl rounded-tl-none p-5 shadow-xs text-xs md:text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#725858] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="w-2 h-2 bg-[#725858] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="w-2 h-2 bg-[#725858] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                <span className="font-sans text-[#817474] text-xs ml-1">Clara étudie votre demande de style...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Input Shortcuts (Only visible when chat history is small/no active loading) */}
      {messages.length < 5 && !isLoading && (
        <div className="mb-4 shrink-0">
          <p className="text-[10px] uppercase font-sans tracking-widest text-[#817474] font-bold mb-2 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-[#735c00]" /> Suggestions de questions :
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestionPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendQuery(prompt.text)}
                className="text-left bg-white/70 hover:bg-[#ffe088]/10 text-[#4f4444] hover:text-[#725858] p-3 rounded-xl border border-[#f4d2d2]/40 hover:border-[#fed65b]/40 text-xs font-sans transition-all flex items-center gap-2"
              >
                <span className="text-sm shrink-0">{prompt.icon}</span>
                <span className="line-clamp-1">{prompt.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Text Form Input bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendQuery();
        }}
        className="flex gap-2.5 bg-white border border-[#f4d2d2]/40 rounded-full p-2 shadow-sm shrink-0 bg-white"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Décrivez votre tenue, votre teint, ou demandez des idées cadeaux..."
          className="flex-1 bg-transparent px-4 py-2 text-xs md:text-sm outline-none font-sans text-[#1e1b18] placeholder-[#817474]/70"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isLoading}
          className="bg-[#725858] hover:bg-[#584141] disabled:bg-[#817474]/30 text-white p-3 rounded-full transition-all focus:outline-none shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      <span className="text-center text-[10px] text-[#817474] mt-2 block font-sans">
        Conseils style poétiques assurés en direct par l'intelligence artificielle Gemini.
      </span>

    </div>
  );
}
