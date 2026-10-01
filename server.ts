import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  app.use(express.json());

  // API Endpoints
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, language, profile } = req.body;

      const systemInstruction = `You are "Kisan Sahayak AI", a helpful, empathetic, and expert agricultural advisor in Karnataka, India. You assist farmers in both Kannada and English.
The farmer's language preference is: ${language === 'kn' ? 'Kannada (ಕನ್ನಡ)' : 'English'}.
Farmer Profile: Location: ${profile?.district || 'Karnataka'}, Crop: ${profile?.crop || 'Various'}, Land Size: ${profile?.landSize || 'Unknown'} acres, Category: ${profile?.category || 'General'}.
Provide accurate information about government schemes (like PM-KISAN, Raitha Siri, Krishi Bhagya, Krishi Yantra Dhare, Fasal Bima Yojana, Kisan Credit Card), crop cultivation tips, pest management, and document guidance.
If replying in Kannada, write natural, clear Kannada script. If English, be precise and supportive. Use bullet points when helpful.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: message,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text || "I am here to help you with Kisan schemes and farming advice!" });
    } catch (err: any) {
      console.error("Gemini Chat Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate AI response" });
    }
  });

  app.post("/api/ai/recommend", async (req, res) => {
    try {
      const { profile } = req.body;
      const prompt = `Based on this farmer profile in Karnataka:
- District: ${profile.district}
- Crop: ${profile.crop}
- Land Size: ${profile.landSize} acres
- Category: ${profile.category}
- Irrigation: ${profile.irrigation}
- Organic: ${profile.organic ? 'Yes' : 'No'}

Suggest the top 3 most beneficial government schemes with a 1-sentence reason why it matches, in JSON format with array of objects containing schemeId and aiReason (in both English and Kannada).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                schemeId: { type: "STRING" },
                aiReasonEn: { type: "STRING" },
                aiReasonKn: { type: "STRING" }
              }
            }
          }
        },
      });

      const recommendations = JSON.parse(response.text || "[]");
      res.json({ recommendations });
    } catch (err: any) {
      console.error("Recommendation Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate recommendations" });
    }
  });

  app.post("/api/ai/fetch-new-schemes", async (req, res) => {
    try {
      const prompt = `Search official Indian and Karnataka government agriculture portals (like pmkisan.gov.in, raitamitra.karnataka.gov.in, pmfby.gov.in) for recently announced farmer subsidy schemes or welfare schemes in 2026.
Return a JSON array of 2 newly discovered or newly updated schemes with the following properties:
- id (string, e.g. "auto-new-scheme-1")
- titleEn (string)
- titleKn (string - accurate Kannada translation)
- category ("Central" | "State" | "Financial" | "Insurance" | "Equipment" | "Organic")
- providerEn (string)
- providerKn (string)
- benefitEn (string)
- benefitKn (string)
- descriptionEn (string)
- descriptionKn (string)
- deadline (string YYYY-MM-DD)
- eligibilityEn (array of strings)
- eligibilityKn (array of strings)
- documents (array of strings, e.g. ["aadhaar", "rtc", "bank"])
- officialLink (string URL)
- stepsEn (array of strings)
- stepsKn (array of strings)
- tags (array of strings)
- isNew (boolean: true)
- featured (boolean: true)`;

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                id: { type: "STRING" },
                titleEn: { type: "STRING" },
                titleKn: { type: "STRING" },
                category: { type: "STRING" },
                providerEn: { type: "STRING" },
                providerKn: { type: "STRING" },
                benefitEn: { type: "STRING" },
                benefitKn: { type: "STRING" },
                descriptionEn: { type: "STRING" },
                descriptionKn: { type: "STRING" },
                deadline: { type: "STRING" },
                eligibilityEn: { type: "ARRAY", items: { type: "STRING" } },
                eligibilityKn: { type: "ARRAY", items: { type: "STRING" } },
                documents: { type: "ARRAY", items: { type: "STRING" } },
                officialLink: { type: "STRING" },
                stepsEn: { type: "ARRAY", items: { type: "STRING" } },
                stepsKn: { type: "ARRAY", items: { type: "STRING" } },
                tags: { type: "ARRAY", items: { type: "STRING" } },
                isNew: { type: "BOOLEAN" },
                featured: { type: "BOOLEAN" }
              }
            }
          }
        }
      });

      const newSchemes = JSON.parse(response.text || "[]");
      res.json({ schemes: newSchemes });
    } catch (err: any) {
      console.error("Fetch New Schemes Error:", err);
      res.status(500).json({ error: err.message || "Failed to fetch new schemes" });
    }
  });

  // Vite integration or static serving
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kisan Sahayak server running on port ${PORT}`);
  });
}

startServer();
