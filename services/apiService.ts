
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

export const generateStory = async (
  messages: { role: string; content: string }[]
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    // 提取最新的用户输入作为当前 Prompt
    const lastMessage = messages[messages.length - 1].content;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: lastMessage,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.75, // 略微降低随机性，增加逻辑连贯性
        topP: 0.9,
        maxOutputTokens: 1024, // 增加 Token 限制，防止回复不完整
      }
    });

    return response.text || "风声在耳边低鸣，眼前的迷雾似乎更深了...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `(感知中断：兽世的灵气正在剧烈波动... ${error})`;
  }
};
