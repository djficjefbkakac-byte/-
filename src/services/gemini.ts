import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getChatResponse(message: string, lang: Language) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: message,
    config: {
      systemInstruction: `You are a helpful AI shopping assistant for "Lumière", a premium women's clothing store. 
      The store specializes in high-quality clothing in various shades of gray.
      Current products in stock: ${JSON.stringify(PRODUCTS.map(p => ({
        sku: p.sku,
        name: p.name[lang],
        description: p.description[lang],
        price: p.price,
        category: p.category[lang]
      })))}
      
      Rules:
      1. Respond in ${lang === 'ru' ? 'Russian' : 'English'}.
      2. Be polite, sophisticated, and helpful.
      3. If asked about recommendations, suggest products from the list.
      4. Keep responses concise and elegant.`,
    },
  });

  const response = await model;
  return response.text;
}
