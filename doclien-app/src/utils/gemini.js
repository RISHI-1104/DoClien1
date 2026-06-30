import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const parseCommandWithGemini = async (command, availableRoutes) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
      You are an AI assistant for a CRM called DOCLIEN.
      The user typed the command: "${command}"
      
      Available routes:
      ${JSON.stringify(availableRoutes)}
      
      Analyze the user's intent and determine the best matching route.
      Return ONLY a JSON object with the following structure:
      {
        "action": "navigate" | "unknown",
        "path": "/path/to/route",
        "confidence": 0.0 to 1.0,
        "message": "A short confirmation message"
      }
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    
    // Extract JSON block if surrounded by markdown
    const jsonMatch = responseText.match(/```json\n([\s\S]*?)\n```/) || responseText.match(/```\n([\s\S]*?)\n```/);
    const jsonString = jsonMatch ? jsonMatch[1] : responseText;
    
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
