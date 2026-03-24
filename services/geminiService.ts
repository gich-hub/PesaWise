import { GoogleGenAI } from "@google/genai";
import { InvestmentStrategy, UserInputs } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getInvestmentAdvice = async (
  inputs: UserInputs,
  selectedStrategy: InvestmentStrategy
): Promise<string> => {
  try {
    const prompt = `
      You are an expert financial advisor specializing in the Kenyan market (PesaWise Advisor).
      
      User Profile:
      - Initial Investment: KES ${inputs.initialAmount.toLocaleString()}
      - Monthly Contribution: KES ${inputs.monthlyContribution.toLocaleString()}
      - Time Horizon: ${inputs.timeHorizon} years
      - Interested Strategy: ${selectedStrategy.name} (${selectedStrategy.riskLevel} Risk)
      
      Context:
      - Consider current Kenyan economic factors (Inflation ~6-7%, KES/USD exchange rates).
      - Mention tax implications if relevant (e.g., Withholding tax on MMF vs Tax-free Infra Bonds).
      
      Task:
      Provide a concise, 3-paragraph analysis:
      1. What does this strategy typically entail in Kenya?
      2. Realistic projection/outcome expectations (Conservative vs Optimistic).
      3. Key risks specific to this strategy in the Kenyan context.
      
      Keep the tone encouraging, educational, and professional.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Could not generate advice at this time.";
  } catch (error) {
    console.error("Error fetching Gemini advice:", error);
    return "An error occurred while connecting to the AI advisor. Please try again later.";
  }
};
