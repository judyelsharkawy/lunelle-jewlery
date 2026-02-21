
import { GoogleGenAI } from "@google/genai";

// Ensure process.env is handled safely for browser compatibility
const getApiKey = () => {
  try {
    return process.env.API_KEY || '';
  } catch (e) {
    return '';
  }
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

export const getJewelryTrends = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "What are the current top 5 handmade jewelry trends in Egypt and globally for 2025? Provide a very concise list.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini Search Grounding Error:", error);
    return { text: "Sustainable materials, mixed metals, and minimal layering remain key trends in 2025.", sources: [] };
  }
};
