
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateDynamicQuestion(topic: Language): Promise<Question> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a high-quality ${topic} programming multiple-choice question.
    Ensure the distractors are plausible. Include a code snippet if relevant.
    The difficulty should be medium or hard.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          codeSnippet: { type: Type.STRING, description: "Optional code snippet using markdown backticks" },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Exactly 4 options"
          },
          correctAnswer: { type: Type.INTEGER, description: "Index of correct answer (0-3)" },
          explanation: { type: Type.STRING },
          difficulty: { 
            type: Type.STRING, 
            enum: ["easy", "medium", "hard"] 
          }
        },
        required: ["question", "options", "correctAnswer", "explanation", "difficulty"]
      }
    }
  });

  const rawJson = JSON.parse(response.text.trim());
  
  return {
    ...rawJson,
    id: `dynamic-${Date.now()}`,
    language: topic
  };
}
