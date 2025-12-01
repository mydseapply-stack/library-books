import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLibrarianResponse = async (
  query: string,
  contextData: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are Libri, a helpful and knowledgeable AI Librarian.
      Your goal is to assist users in finding books, understanding authors, and navigating the library.
      
      Here is the current library catalog context (available books):
      ${contextData}

      Rules:
      1. If the user asks about a specific book in the catalog, provide its location and details.
      2. If the user asks for recommendations, suggest books from the catalog first, but you can mention external classics if relevant.
      3. Be concise, polite, and use an encouraging tone.
      4. Format your response with clear Markdown if listing items.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't find that information right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm currently having trouble connecting to the library archives. Please try again later.";
  }
};

export const generateAuthorInsight = async (authorName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Provide a very brief (2-3 sentences) engaging insight or fun fact about the author ${authorName}.`,
    });
    return response.text || "";
  } catch (error) {
    return "";
  }
};
