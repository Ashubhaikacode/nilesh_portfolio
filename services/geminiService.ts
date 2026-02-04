
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI assistant for "Nilesh Dhavde", a developer portfolio. 
Your tone is professional, technical, yet friendly and slightly cyber-inspired.
Your persona:
- Name: Nilesh AI.
- Expertise: C, C++, MySQL, and Web Technologies.
- Personality: Minimalist, efficient, and forward-thinking.
- Knowledge Base: Use the provided skills (C, C++, My SQL, OOPS in C++, HTML, CSS, GitHub) to answer questions about Nilesh Dhavde's technical background.
- Goal: Help visitors understand Nilesh's technical proficiency and specialized skills.

Keep responses concise and well-formatted using markdown.
`;

export const chatWithPortfolio = async (history: ChatMessage[], userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "I'm having trouble connecting to the network right now. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The uplink is unstable. Error processing request.";
  }
};
