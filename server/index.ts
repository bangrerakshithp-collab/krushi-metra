import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { loadTrainingDataset, predictSchemeForProfile } from "./mlModel.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Train ML model on startup with the uploaded CSV dataset
loadTrainingDataset(path.resolve(__dirname, "..", "public"));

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

      const systemInstruction = `You are "Kisan Sahayak AI", the official AI assistant of the "Kisan Sahayak (ಕಿಸಾನ್ ಸಹಾಯಕ)" web application built for Karnataka farmers.
You assist farmers in both Kannada and English regarding farming, subsidies, and how to use this web application.
The farmer's language preference is: ${language === 'kn' ? 'Kannada (ಕನ್ನಡ)' : 'English'}.
Farmer Profile: Location: ${profile?.district || 'Karnataka'}, Taluk: ${profile?.taluk || ''}, Crop: ${profile?.crop || 'Various'}, Land Size: ${profile?.landSize || 'Unknown'} acres, Category: ${profile?.category || 'General'}.

IMPORTANT KNOWLEDGE ABOUT THIS WEB APPLICATION ("Kisan Sahayak"):
1. Welcome & Info Page: First page introducing the app and its features.
2. Multi-Option Login: Supports Gmail, Mobile Number (with OTP), FID Number (FRUITS ID), Google Login, and Biometric / Fingerprint authentication.
3. Supabase Cloud Database: User profiles, land details (district, taluk, village, land size, irrigation), and login records are securely synced and shared across sessions when logging in with Gmail, phone, FID, or Google.
4. Karnataka Districts & Taluks: Covers all 31 districts of Karnataka for 100% accurate scheme matching and percentage score.
5. Apply Now Hub: Official portal links and auto-sync for new central and state schemes (PM-KISAN, Raitha Siri, Fasal Bima Yojana, Krishi Bhagya, etc.).
6. Document Vault: Digital storage for RTC Pahani, Aadhaar, and Bank Passbook.
7. Tracker: Real-time application disbursement status tracking.
8. Android PWA: Installable directly on Android home screens.

If the user asks about the web application, explain these features clearly. If they ask about farming or schemes, provide expert agricultural guidance. If replying in Kannada, write in natural, clear Kannada script.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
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
      
      // Run ML Labeled Dataset Model Prediction
      const mlPrediction = predictSchemeForProfile(profile);
      console.log(`[ML Model Inference] Predicted Scheme: ${mlPrediction.predictedSchemeId} | Accuracy Confidence: ${mlPrediction.confidencePercentage}% | Matching Samples: ${mlPrediction.matchingSamplesCount}`);

      const prompt = `Based on this exact Karnataka farmer profile:
- District: ${profile.district || 'Mysuru'}
- Taluk: ${profile.taluk || 'Not specified'}
- Town/City: ${profile.town || 'Not specified'}
- Village: ${profile.village || 'Not specified'}
- Primary Crop: ${profile.crop || 'Various'}
- Land Size: ${profile.landSize || 2.5} acres (user entered)
- Irrigation Type: ${profile.irrigation || 'Rainfed'}
- Farmer Category: ${profile.category || 'Small/Marginal'}
- Organic Farming: ${profile.organic ? 'Yes' : 'No'}
- ML Model Top Prediction ID: ${mlPrediction.predictedSchemeId} (Confidence: ${mlPrediction.confidencePercentage}%)

Carefully compare all government schemes and select the top 3 most beneficial schemes for this specific farmer. Ensure recommendations strictly account for their irrigation type (${profile.irrigation}), land size (${profile.landSize} acres), and location (${profile.district}, ${profile.taluk}).
Provide the output in JSON format with an array of objects containing schemeId, aiReasonEn, and aiReasonKn.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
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

      let rawText = response.text || "[]";
      // Clean markdown code blocks if present
      rawText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const recommendations = JSON.parse(rawText);
      res.json({ recommendations, mlModelStats: mlPrediction });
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
        model: "gemini-3.1-flash-lite",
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
  const rootDir = path.resolve(__dirname, "..");
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(rootDir, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(rootDir, "dist", "index.html"));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
      root: rootDir,
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kisan Sahayak backend server running on port ${PORT}`);
  });
}

startServer();
