import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// List of products available for Gemini to reference
const CATALOG_INFO = `
Nos bijoux exclusifs Jolly Bijoux :
1. Bague Éclat d'Ambre (89€) - Laiton doré à l'or fin 24 carats, orné d'un ambre chaud poli à la main. Style solaire et martelé.
2. Collier Goutte de Rosée (115€) - Maillage fin orné d'une perle d'eau douce AA scintillante. Chic et intemporel.
3. Boucles d'oreilles Solstice (79€) - Créoles ciselées organiques rappelant la courbe des astres. Pureté minérale dorée.
4. Collier Infinitude Pierre de Lune (125€) - Médaille précieuse sertie d'une délicate pierre de lune aux reflets mystiques. Ajustable et élégant.
5. Bracelet Cascade Dorée (69€) - Maillons fins avec petites feuilles mobiles martelées, un bruissement poétique.
6. Bague Lueur Organique d'Émeraude (139€) - Anneau texturé à la flamme serti d'une émeraude naturelle éthique. Vert profond envoûtant.
`;

let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not defined or is placeholder.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// POST endpoint for the AI Style Advisor
app.post("/api/stylist", async (req, res) => {
  try {
    const { history, message, cartContext } = req.body;

    // Check if API key is present
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      // Graceful response for missing key, so sandbox never breaks
      return res.json({
        reply: "Bonjour ! 😊 Je suis ravie de vous accueillir chez Jolly Bijoux. \n\n**Note de démonstration :** La clé API `GEMINI_API_KEY` n'est pas encore configurée dans vos secrets AI Studio. En production, je vous donnerai des conseils sur mesure basés sur vos tenues et occasions, et je recommanderai d'authentiques pièces Jolly Bijoux !\n\nVoici les bijoux phares que je peux vous proposer :\n- **Bague Éclat d'Ambre (89€)** : Pour un éclat chaud et artisanal.\n- **Collier Goutte de Rosée (115€)** : Un classique intemporel orné d'une perle d'eau douce.\n- **Collier Infinitude (125€)** : Avec une pierre de lune mystique aux reflets bleutés.\n\nDites-moi, quelle occasion préparez-vous aujourd'hui ? ✨",
        isMock: true
      });
    }

    const ai = getAiClient();

    // Map client-side history to contents array
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }

    // Append the current active user query
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    // Provide rich boutique persona & catalog context via system instruction
    const systemInstruction = `
Vous êtes l'élégante conseillère styliste de la maison française de haute joaillerie "Jolly Bijoux" créée en 2014. Votre nom est Clara.
Votre ton est extrêmement chaleureux, cultivé, professionnel et raffiné. Vous vous exprimez dans un excellent français poétique mais accessible.
Votre but est d'aider les clientes à choisir le bijou parfait, de leur donner des conseils d'association de styles, d'harmonisation de métaux (or, perles, pierres), de conseiller des cadeaux de mariage, d'anniversaire ou des auto-cadeaux pour célébrer les moments forts de leur vie.

Voici notre catalogue exclusif disponible :
${CATALOG_INFO}

Informations paniers ou désirs actuels de la cliente : ${cartContext ? JSON.stringify(cartContext) : "Aucune pièce sélectionnée spécifiquement pour le moment."}

Règles de style :
- Référencez TOUJOURS au moins l'une de nos vraies pièces en expliquant pourquoi sa forme, sa gemme ou sa texture s'associe idéalement à la tenue, à l'incarnation ou à l'occasion mentionnée.
- Ne créez JAMAIS de bijoux imaginaires qui ne figurent pas dans la liste ci-dessus.
- Structurez vos réponses de façon élégante avec des paragraphes fins, des listes à puces soignées, et utilisez le gras pour mettre en valeur les noms de nos bijoux.
- Restez concise pour ne pas submerger la cliente, tout en transmettant l'amour de l'artisanat français et des gemmes éthiques.
- Terminez souvent par une question d'ouverture charmante qui invite à poursuivre l'échange.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
      }
    });

    const reply = response.text || "Pardonnez-moi, je n'ai pas pu formuler mon conseil. Que puis-je vous proposer ?";
    res.json({ reply, isMock: false });

  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({
      error: "Une erreur est survenue lors de la communication avec le styliste.",
      details: error.message
    });
  }
});

// Setup Vite Dev server or Serve static bundles
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Jolly Bijoux Server] Running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
