import { GoogleGenAI, Type } from "@google/genai";
import { PerfumeRecommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateScentProfile = async (
  userMood: string
): Promise<PerfumeRecommendation | null> => {
  try {
    const modelId = "gemini-3-flash-preview";
    
    const prompt = `
      You are a master perfumer for a high-end luxury brand "Lumina & Shadow".
      The user will provide a mood, memory, or feeling. 
      Create a unique, bespoke perfume concept for them.
      
      User's input: "${userMood}"
      
      Return a JSON object with:
      - name: A poetic, abstract name (2-3 words).
      - tagline: A short, mysterious hook.
      - description: A sophisticated description of the scent journey (max 40 words).
      - notes: An object with 'top', 'heart', and 'base' ingredients.
      - mood: A single word summarizing the vibe.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            tagline: { type: Type.STRING },
            description: { type: Type.STRING },
            notes: {
              type: Type.OBJECT,
              properties: {
                top: { type: Type.STRING },
                heart: { type: Type.STRING },
                base: { type: Type.STRING },
              },
              required: ["top", "heart", "base"],
            },
            mood: { type: Type.STRING },
          },
          required: ["name", "tagline", "description", "notes", "mood"],
        },
      },
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as PerfumeRecommendation;

  } catch (error) {
    console.error("Gemini Scent Generation Error:", error);
    return null;
  }
};