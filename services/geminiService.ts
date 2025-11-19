
import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };
};

export const editImageWithGemini = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    // Initialize the client here to prevent crashes on load
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const model = 'gemini-2.5-flash-image';
    const imagePart = fileToGenerativePart(base64Image, mimeType);
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: model,
        contents: {
            parts: [imagePart, textPart],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    // Check for parts and inlineData before accessing
    const firstPart = response.candidates?.[0]?.content?.parts?.[0];
    if (firstPart && 'inlineData' in firstPart && firstPart.inlineData) {
        const newBase64Image = firstPart.inlineData.data;
        const newMimeType = firstPart.inlineData.mimeType;
        return `data:${newMimeType};base64,${newBase64Image}`;
    } else {
        throw new Error("No image was generated. The model may have refused the request.");
    }
  } catch (error) {
    console.error("Error editing image with Gemini:", error);
    if (error instanceof Error) {
        return Promise.reject(error.message || "An unknown error occurred with the Gemini API.");
    }
    return Promise.reject("An unknown error occurred with the Gemini API.");
  }
};
