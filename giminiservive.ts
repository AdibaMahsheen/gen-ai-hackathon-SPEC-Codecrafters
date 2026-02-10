
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectInputs, ConstructionPlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateConstructionPlan(inputs: ProjectInputs): Promise<ConstructionPlan> {
  const prompt = `Act as a Senior Construction Project Manager and Planning Consultant. 
  Generate a detailed, realistic construction plan and cost estimation for the following project:
  Type: ${inputs.projectType}
  Area: ${inputs.areaSize} sq ft
  Budget Target: $${inputs.budget}
  Deadline Goal: ${inputs.deadline} months
  Location: ${inputs.location}

  Analyze potential risks, break down costs into Labor, Materials, Permits, Equipment, and Contingency.
  Provide a phase-by-phase timeline (Site Prep, Foundation, Framing, Finishing, etc.).
  List key material requirements.
  Identify risks based on the budget and deadline constraints.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          estimatedTotalCost: { type: Type.NUMBER },
          efficiencyScore: { type: Type.NUMBER, description: "Score from 0-100 on how realistic the user's plan is." },
          summary: { type: Type.STRING },
          costBreakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                amount: { type: Type.NUMBER },
                percentage: { type: Type.NUMBER }
              },
              required: ["category", "amount", "percentage"]
            }
          },
          timelinePhases: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                duration: { type: Type.NUMBER },
                description: { type: Type.STRING }
              },
              required: ["name", "duration", "description"]
            }
          },
          materials: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                item: { type: Type.STRING },
                quantity: { type: Type.STRING },
                unit: { type: Type.STRING }
              },
              required: ["item", "quantity", "unit"]
            }
          },
          risks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                severity: { type: Type.STRING },
                message: { type: Type.STRING },
                mitigation: { type: Type.STRING }
              },
              required: ["type", "severity", "message", "mitigation"]
            }
          }
        },
        required: ["estimatedTotalCost", "costBreakdown", "timelinePhases", "materials", "risks", "efficiencyScore", "summary"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text) as ConstructionPlan;
}
