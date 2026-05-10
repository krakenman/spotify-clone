
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateAIPlylist = async (mood: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Suggest a curated music playlist for the following mood or scenario: "${mood}". 
    Return a list of 8 songs including artist and title. Make them sound like real popular songs that fit the vibe.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          playlistName: { type: Type.STRING },
          description: { type: Type.STRING },
          tracks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                artist: { type: Type.STRING },
              },
              required: ["title", "artist"]
            }
          }
        },
        required: ["playlistName", "description", "tracks"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse AI response", error);
    return null;
  }
};
