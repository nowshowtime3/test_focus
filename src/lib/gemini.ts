import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function suggestSubtasks(taskTitle: string): Promise<string[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Break down this task into 3-5 small, actionable subtasks: "${taskTitle}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtasks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of small, actionable subtasks",
            },
          },
          required: ["subtasks"],
        },
      },
    });

    const data = JSON.parse(response.text || '{"subtasks": []}');
    return data.subtasks;
  } catch (error) {
    console.error("AI breakdown failed:", error);
    return [];
  }
}
