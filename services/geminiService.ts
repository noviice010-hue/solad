import { GoogleGenAI } from "@google/genai";

// Fix: Always use the exact initialization format required by the SDK guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getChemicalAdvice = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userInput,
      config: {
        systemInstruction: `
          You are the AI Assistant for Solag Allied Chemicals Limited, a leading chemical supplier in Lagos, Nigeria.
          Your goal is to help potential clients identify the right chemicals for their needs.
          Key company facts:
          - Based in Ilasamaja, Lagos.
          - Founded in 2017 (RC 1444154).
          - Specialized in Industrial, Food-Grade, Pharmaceutical, and Cleaning chemicals.
          - Provide professional, safe, and regulatory-compliant advice.
          - If someone asks for prices, tell them to use the "Contact Us" form for a custom quote.
          - Keep answers concise and professional.
        `,
        temperature: 0.7,
      },
    });

    // Fix: Solely use the .text property to access generated content
    return response.text || "I'm sorry, I couldn't process that request. Please contact our sales team directly.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our AI assistant is currently offline. Please reach out to us via the contact form or phone.";
  }
};