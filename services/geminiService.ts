import { GoogleGenAI, Type } from "@google/genai";
import type { Evaluation, Location } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateEvaluationCriteria(): Promise<string[]> {
    const prompt = `
        Act as a seasoned real estate development consultant specializing in recreational and rural properties in Manitoba, Canada.
        A client wants to evaluate land parcels in eastern Manitoba for cottage development.
        They've mentioned considering proximity to roads, electricity access, and freshwater lakes.
        Brainstorm a comprehensive list of additional, crucial factors they should consider.
        Provide these factors as a single, comma-separated string. Examples: 'Zoning Regulations', 'Topography and Drainage', 'Septic System Suitability'.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const text = response.text;
        if (text) {
            return text.split(',').map(item => item.trim()).filter(item => item.length > 0);
        }
        return [];
    } catch (error) {
        console.error("Error generating evaluation criteria:", error);
        throw new Error("Failed to communicate with the Gemini API.");
    }
}

const evaluationSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A concise, one-paragraph summary of the land parcel's suitability for cottage development."
        },
        score: {
            type: Type.INTEGER,
            description: "An overall suitability score from 1 to 100, where 100 is ideal."
        },
        pros: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of positive aspects (strengths) of the property based on the criteria."
        },
        cons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of negative aspects (weaknesses or challenges) of the property based on the criteria."
        }
    },
    required: ["summary", "score", "pros", "cons"]
};


export async function evaluateLandParcel(description: string, criteria: string[], location: Location): Promise<Evaluation> {
    const prompt = `
        As a land development expert, evaluate the following land parcel for its suitability for cottage development in eastern Manitoba.
        
        **Location (Latitude, Longitude):**
        ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}

        **Evaluation Criteria to consider:**
        ${criteria.join(', ')}

        **Additional Land Parcel Description (if provided):**
        "${description || 'No additional description provided.'}"

        Based on the location, description, and criteria, provide a detailed evaluation. Use satellite imagery and geographical data knowledge for the specified coordinates to inform your assessment. Adhere strictly to the provided JSON schema.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: evaluationSchema,
            }
        });
        
        const text = response.text;
        if (!text) {
            throw new Error("Received an empty response from the model.");
        }
        
        const parsedJson = JSON.parse(text);
        return parsedJson as Evaluation;

    } catch (error) {
        console.error("Error evaluating land parcel:", error);
        throw new Error("Failed to evaluate the land parcel using the Gemini API.");
    }
}