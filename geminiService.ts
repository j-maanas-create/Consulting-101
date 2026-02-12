
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ProblemAssessment } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

interface AnalyzableFile {
  data: string; // base64
  mimeType: string;
  name: string;
}

export const analyzeProblem = async (problemDescription: string, files: AnalyzableFile[] = []): Promise<ProblemAssessment> => {
  const ai = getAI();
  
  const textPart = {
    text: `Analyze the following problem and provide a diagnostic and framework recommendations. 
    Description: ${problemDescription}
    
    Examine any attached files (images or PDFs) to extract deeper context, data, or structural information related to the problem.`
  };

  const fileParts = files.map(file => ({
    inlineData: {
      data: file.data.split(',')[1],
      mimeType: file.mimeType
    }
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [{ parts: [textPart, ...fileParts] }],
    config: {
      systemInstruction: `You are the Master Problem-Solving Architect. 
      Phase 1: Diagnostic Assessment (Domain, Scale, Constraint Type, Clarity).
      Phase 2: Recommend 2-3 frameworks (Name & Origin, Why it fits, 3-5 Actionable steps).
      Analyze both the user's text and any provided documents/images (PDFs, Diagrams, Tables). 
      If Word or Pages files were intended but converted to PDF/Text, treat them as primary evidence.
      Provide a rigorous, high-level consultant response in JSON.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          diagnostic: {
            type: Type.OBJECT,
            properties: {
              domain: { type: Type.STRING },
              scale: { type: Type.STRING },
              constraintType: { type: Type.STRING },
              clarity: { type: Type.STRING }
            },
            required: ["domain", "scale", "constraintType", "clarity"]
          },
          frameworks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                origin: { type: Type.STRING },
                whyItFits: { type: Type.STRING },
                applicationSteps: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                }
              },
              required: ["name", "origin", "whyItFits", "applicationSteps"]
            }
          }
        },
        required: ["diagnostic", "frameworks"]
      }
    },
  });

  return JSON.parse(response.text || '{}');
};

export const editImage = async (base64Image: string, prompt: string): Promise<string | null> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: 'image/png',
          },
        },
        {
          text: `Edit this image based on the following instruction: ${prompt}. Return the edited image.`,
        },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const chatWithConsultant = async (history: { role: string; text: string }[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'You are the Master Problem-Solving Architect, a world-class strategic consultant. Help the user with high-level advice, logic-based reasoning, and mental models.',
      thinkingConfig: { thinkingBudget: 4000 }
    }
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};
