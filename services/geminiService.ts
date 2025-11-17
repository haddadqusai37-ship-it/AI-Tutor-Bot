
import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = 'gemini-2.5-flash';

export const getChatResponse = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  const chatHistory = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }]
  }));

  const response = await ai.models.generateContent({
    model,
    contents: [...chatHistory, { role: 'user', parts: [{ text: newMessage }] }],
  });
  
  return response.text;
};

export const simplifyConcept = async (text: string): Promise<string> => {
  const systemInstruction = "You are an expert educator. Your task is to take a complex topic and break it down into simple, easy-to-understand bullet points, analogies, and key takeaways. Avoid jargon and use clear language suitable for a high school student. Format your response using markdown.";
  
  const response = await ai.models.generateContent({
    model,
    contents: [{ role: 'user', parts: [{ text }] }],
    config: {
        systemInstruction,
    }
  });

  return response.text;
};

export const generateQuiz = async (topic: string) => {
    const response = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [{ text: `Generate a 5-question multiple-choice quiz on the topic of "${topic}". Each question should have 4 options.` }] }],
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: {
                            type: Type.STRING,
                            description: "The quiz question."
                        },
                        options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "An array of 4 possible answers."
                        },
                        correctAnswer: {
                            type: Type.STRING,
                            description: "The correct answer from the options array."
                        }
                    },
                    required: ["question", "options", "correctAnswer"]
                }
            }
        }
    });
    
    const jsonString = response.text.trim();
    try {
        const quizData = JSON.parse(jsonString);
        return quizData;
    } catch (e) {
        console.error("Failed to parse quiz JSON:", e);
        throw new Error("The AI returned an invalid quiz format. Please try again.");
    }
};
