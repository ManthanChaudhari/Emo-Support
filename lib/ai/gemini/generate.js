import { ai } from "./client";

/**
 * Sends a fully-built prompt to Gemini and returns the raw text output.
 * @param {string} prompt - The assembled prompt text.
 * @returns {Promise<string>} Generated text response.
 */
export async function generateTextResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    if (!response || !response.text) {
      throw new Error("Received empty response from Gemini.");
    }

    return response.text;
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to generate response from Gemini service.");
  }
}
