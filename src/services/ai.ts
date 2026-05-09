import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export const generateRestaurantInsights = async (context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an elite AI Restaurant Architect. Based on this data context: ${context}, generate 3 highly strategic, predictive insights for the restaurant manager. 
      Focus on revenue optimization, waste reduction, and trend prediction.
      Return the response in a JSON format following this schema:
      {
        "insights": [
          {
            "id": "string",
            "type": "prediction | optimization | alert | trend",
            "title": "string",
            "description": "string",
            "impact": "high | medium | low",
            "confidence": number (0-1)
          }
        ]
      }`,
      config: {
        responseMimeType: "application/json",
      }
    });

    return JSON.parse(response.text || '{"insights": []}');
  } catch (error) {
    console.error("AI Insight Error:", error);
    return { insights: [] };
  }
};

export const getMarketTrends = async (location: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze current global and local food trends in ${location}. Predict 3 specific menu items or themes that will be trending in the next 30 days. Give specific data-driven reasons.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            trends: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  item: { type: Type.STRING },
                  growth: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  action: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text || '{"trends": []}');
  } catch (error) {
    console.error("AI Trend Error:", error);
    return { trends: [] };
  }
};
