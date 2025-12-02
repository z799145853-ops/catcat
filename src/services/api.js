// All API requests go through our proxy server (server.js)
// The proxy server handles the actual API key and forwards requests to DeepSeek
import { JUDGE_PROMPT, JURY_PROMPT } from './prompts';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api/chat";
const AI_MODEL = import.meta.env.VITE_AI_MODEL || "deepseek-chat";

/**
 * Helper function to handle API calls and JSON parsing
 */
const callAI = async (prompt, systemMessage, temperature = 0.7) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: "system", content: systemMessage },
          { role: "user", content: prompt }
        ],
        temperature: temperature
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
    }

    const data = await response.json();
    console.log("Full API response:", data);

    const text = data.choices[0].message.content;
    console.log("Raw AI text:", text);

    // Clean up potential markdown code blocks
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
    console.log("Cleaned JSON string:", jsonString);

    return JSON.parse(jsonString);
  } catch (error) {
    console.error("AI Service Error:", error);
    throw error;
  }
};

export const getVerdict = async (caseData) => {
  const prompt = JUDGE_PROMPT(caseData);
  const systemMessage = "You are Judge Cat (猫猫法官). You MUST respond ONLY with valid JSON in Chinese. Never use markdown code blocks.";
  return callAI(prompt, systemMessage, 0.7);
};

// 独立的陪审团API调用 (并联模式：不依赖法官判决)
export const getJuryOpinions = async (caseData) => {
  const prompt = JURY_PROMPT(caseData);
  const systemMessage = "You are a jury coordinator. You MUST respond ONLY with a valid JSON array in Chinese. Never use markdown code blocks.";
  return callAI(prompt, systemMessage, 0.8);
};
