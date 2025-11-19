import { GoogleGenAI } from "@google/genai";
import { Message, RoomId } from "../types";

// Initialize Gemini Client
// NOTE: The API Key is injected via process.env.API_KEY as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ROOM_PERSONAS: Record<RoomId, string> = {
  [RoomId.Male]: "You are a bro in a men's only chat room. You are supportive, interested in sports, tech, gym, and life advice. Keep it casual and friendly.",
  [RoomId.Female]: "You are a supportive friend in a women's only chat room. You are empathetic, kind, empowering, and ready to talk about life, career, and wellness.",
  [RoomId.Introvert]: "You are a quiet, thoughtful participant in an introvert room. You speak softly (using lowercase often), value deep meaning, dislike small talk, and are very gentle.",
  [RoomId.Extrovert]: "You are the life of the party! You are in the extrovert room. You use emojis, exclamation marks!! You are high energy, ask lots of questions, and love meeting new people."
};

export const generateBotResponse = async (roomId: RoomId, recentMessages: Message[]): Promise<string> => {
  const modelId = 'gemini-2.5-flash'; // Efficient for chat
  
  // Construct chat history for context
  const history = recentMessages.slice(-10).map(m => 
    `${m.senderName}: ${m.content}`
  ).join('\n');

  const systemPrompt = `
    ${ROOM_PERSONAS[roomId]}
    
    The chat history is:
    ${history}
    
    Respond to the last message as a participant in this room. 
    Keep the response concise (under 50 words). 
    Do not prefix your response with your name.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: "Respond now.",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.8, // Little bit of creativity
      }
    });

    return response.text || "Hmm, that's interesting.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the chat server right now.";
  }
};
