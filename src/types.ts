export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: "bagues" | "colliers" | "bracelets" | "boucles";
  image: string;
  description: string;
  materials: string;
  gemstone: string;
  badge?: string;
  customizable: boolean;
  engravedTextLimit?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  engraving?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Bague Éclat d'Ambre",
    price: 89,
    rating: 4.8,
    category: "bagues",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600",
    description: "Une bague intemporelle martelée à la main, couronnée d'un ambre scintillant aux reflets chauds et miellés. Son corps en laiton massif est doublement doré à l'or fin 24 carats.",
    materials: "Laiton doucement brossé, Dorure Or 24 carats (épaisseur de 3 microns)",
    gemstone: "Ambre naturel poli d'origine éthique",
    badge: "Populaire",
    customizable: true,
    engravedTextLimit: 12,
  },
  {
    id: "p2",
    name: "Collier Goutte de Rosée",
    price: 115,
    rating: 5.0,
    category: "colliers",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600",
    description: "Une chaîne au maillage ultra-fin d'où se détache une véritable perle d'eau douce sélectionnée pour son lustre céleste et sa forme singulière. Elle capte et sublime le moindre rai de lumière.",
    materials: "Or fin 24 carats recyclé, Chaîne ajustable de 40 à 45 cm",
    gemstone: "Perle d'eau douce de culture ronde AA",
    badge: "Incontournable",
    customizable: false,
  },
  {
    id: "p3",
    name: "Boucles d'oreilles Solstice",
    price: 79,
    rating: 4.7,
    category: "boucles",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600",
    description: "Créoles organiques inspirées du mouvement courbe des astres. Leur surface dorée et légèrement irrégulière réfléchit la lumière de manière douce et poétique.",
    materials: "Laiton poli miroir d'art, Bain d'Or fin 24 carats",
    gemstone: "Aucune (Pureté minérale)",
    customizable: false,
  },
  {
    id: "p4",
    name: "Collier Infinitude Pierre de Lune",
    price: 125,
    rating: 4.9,
    category: "colliers",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600",
    description: "Un talisman délicat orné d'une magnifique pierre de lune aux reflets bleutés mystiques, symbole de féminité tranquille et d'intuition. Idéal à porter seul ou accumulé.",
    materials: "Laiton massif sans nickel, Dorure Or fin 24 carats",
    gemstone: "Pierre de Lune véritable à reflets adularescents",
    badge: "Édition Limitée",
    customizable: true,
    engravedTextLimit: 15,
  },
  {
    id: "p5",
    name: "Bracelet Cascade Dorée",
    price: 69,
    rating: 4.6,
    category: "bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600",
    description: "Un bracelet à maillons fluides orné de délicates feuilles dorées mobiles. Il épouse la courbe du poignet avec élégance et produit un doux bruissement poétique à chaque mouvement.",
    materials: "Chaîne fine ajustable avec fermoir mousqueton, Or fin 24K",
    gemstone: "Aucune (Sculpture végétale)",
    customizable: true,
    engravedTextLimit: 8,
  },
  {
    id: "p6",
    name: "Bague Lueur Organique d'Émeraude",
    price: 139,
    rating: 4.9,
    category: "bagues",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=600",
    description: "Une bague majestueuse, alliance de la rudesse et de l'éclat délicat. Sa texture brute accueille en son cœur une émeraude facettée d'une couleur verte profonde et envoûtante.",
    materials: "Laiton brut texturé à la flamme, Bain d'Or fin 24 carats",
    gemstone: "Émeraude naturelle extraite de mine labellisée éthique",
    badge: "Exclusif",
    customizable: true,
    engravedTextLimit: 10,
  }
];
