import { GoogleGenAI, Type, Chat } from "@google/genai";
import { FileData, MeetingAgenda } from "../types";

// Initialize Gemini Client
// We use a factory function or singleton pattern implicitly by creating it on demand or exporting an instance if env is static.
// Since we need to use process.env.API_KEY, we do it here.

const apiKey = process.env.API_KEY;

export const generateAgenda = async (file: FileData): Promise<MeetingAgenda> => {
  if (!apiKey) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are an expert meeting facilitator and project manager. 
    Your goal is to analyze the provided document and create a structured meeting agenda.
    Identify the key stakeholders mentioned or required based on context.
    Break down the meeting into logical topics with estimated durations.
    The total meeting time should be reasonable (e.g., 30-90 minutes) based on the content depth.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: file.mimeType,
            data: file.data,
          },
        },
        {
          text: "Analyze this document and generate a detailed meeting agenda including title, overview, stakeholders, and agenda items with time allocations.",
        },
      ],
    },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Proposed title for the meeting" },
          overview: { type: Type.STRING, description: "A brief summary of the meeting's purpose" },
          stakeholders: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                role: { type: Type.STRING },
              },
            },
            description: "List of participants or stakeholders involved",
          },
          agendaItems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "Unique identifier for the item" },
                topic: { type: Type.STRING, description: "Main topic header" },
                durationMinutes: { type: Type.INTEGER, description: "Estimated time in minutes" },
                description: { type: Type.STRING, description: "Brief details about what to discuss" },
                owner: { type: Type.STRING, description: "Who should lead this topic (can be 'All' or specific role)" },
              },
            },
            description: "Ordered list of agenda topics",
          },
        },
        required: ["title", "overview", "stakeholders", "agendaItems"],
      },
    },
  });

  if (!response.text) {
    throw new Error("No response generated from Gemini");
  }

  try {
    return JSON.parse(response.text) as MeetingAgenda;
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    throw new Error("Failed to parse agenda data");
  }
};

export const createChatSession = (file: FileData | null) => {
  if (!apiKey) throw new Error("API Key is missing");
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are a helpful AI assistant embedded in a meeting agenda app. 
  The user has uploaded a document which is the context for this conversation.
  Answer questions about the document, the generated agenda, or general project management queries.
  Be concise, professional, and helpful.`;

  const chat = ai.chats.create({
    model: "gemini-3-pro-preview", // Requested model for chatbot
    config: {
      systemInstruction,
    },
    history: file
      ? [
          {
            role: "user",
            parts: [
              {
                inlineData: {
                  mimeType: file.mimeType,
                  data: file.data,
                },
              },
              { text: "Here is the document context for our conversation." },
            ],
          },
          {
            role: "model",
            parts: [{ text: "I have analyzed the document. How can I help you with it?" }],
          },
        ]
      : [],
  });

  return chat;
};
