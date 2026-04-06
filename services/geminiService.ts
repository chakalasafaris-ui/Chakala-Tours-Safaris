import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export interface ItineraryRequest {
  destination: string;
  duration: string;
  interests: string;
  budget: string;
  equipmentRental?: string[];
}

export const generateItinerary = async (request: ItineraryRequest): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment variable.";
  }

  const prompt = `
    Act as a senior tour consultant for Chakala Tours and Safaris.
    Create a brief, day-by-day outline for a custom safari itinerary based on the following user preferences:
    
    - Destination Preference: ${request.destination || 'East Africa'}
    - Duration: ${request.duration} days
    - Interests: ${request.interests}
    - Budget Level: ${request.budget}
    ${request.equipmentRental && request.equipmentRental.length > 0 ? `- Equipment Requested for Rental: ${request.equipmentRental.join(', ')}` : ''}

    The tone should be inviting, professional, and exciting. 
    Focus on specific national parks and activities relevant to East Africa (Kenya, Tanzania, Uganda, Rwanda).
    Keep it concise (under 300 words).
    Format nicely with bullet points.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });
    
    return response.text || "Sorry, I couldn't generate an itinerary at this moment. Please try again.";
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return "An error occurred while communicating with our AI assistant. Please try again later.";
  }
};

export const chatWithGemini = async (message: string, history: { role: string, parts: { text: string }[] }[] = []): Promise<string> => {
  if (!apiKey) return "API Key is missing.";

  try {
    const chat = ai.chats.create({
      model: "gemini-3.1-pro-preview",
      config: {
        systemInstruction: "You are the Chakala Tours and Safaris AI Assistant. You are an expert in East African safaris (Uganda, Kenya, Tanzania, Rwanda). You are helpful, professional, and passionate about wildlife conservation and authentic travel experiences. Answer questions about destinations, wildlife, travel requirements, and Chakala's services. If asked about current weather or news, use your search capabilities if available, or advise the user to check real-time sources.",
      },
      history: history,
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Chat error:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
};

export const generateReview = async (keywords: string): Promise<string> => {
  if (!apiKey) return "API Key is missing.";

  try {
    const prompt = `
      Act as an enthusiastic traveler who just returned from a safari with Chakala Tours and Safaris.
      Write a glowing, authentic-sounding review (about 3-4 sentences) based on these keywords/highlights: "${keywords}".
      Do not include any placeholders like [Your Name]. Just write the review text.
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Error generating review:", error);
    return "";
  }
};

export const searchGroundingQuery = async (query: string): Promise<string> => {
  if (!apiKey) return "API Key is missing.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    return response.text || "I couldn't find any information on that.";
  } catch (error) {
    console.error("Search grounding error:", error);
    return "Search grounding failed.";
  }
};
