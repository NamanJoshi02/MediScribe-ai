
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedNotes } from '../types';

const GEMINI_API_KEY = process.env.API_KEY;

if (!GEMINI_API_KEY) {
    console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY as string });

const model = 'gemini-2.5-flash';

const systemInstruction = `You are a highly efficient medical scribe. Your task is to analyze the transcript of a doctor-patient conversation and extract key information. 
You must generate a concise summary of the visit and a list of prescribed medications.
Your output must be a valid JSON object with two keys: "summary" and "prescription".
- The "summary" should be a string containing the doctor's notes, covering symptoms, diagnosis, and treatment plan.
- The "prescription" should be an array of objects. Each object must have three string keys: "medication", "dosage", and "instructions".
If no prescription is mentioned, the "prescription" array should be empty. Do not add any extra text or explanations outside of the JSON object.`;

export const generateNotesFromTranscript = async (transcript: string): Promise<GeneratedNotes> => {
    if (!GEMINI_API_KEY) {
        throw new Error("API key not configured.");
    }

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: `Here is the conversation transcript:\n\n${transcript}`,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        summary: {
                            type: Type.STRING,
                            description: "A concise summary of the doctor's notes, including symptoms, diagnosis, and treatment plan."
                        },
                        prescription: {
                            type: Type.ARRAY,
                            description: "A list of prescribed medications.",
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    medication: { type: Type.STRING, description: "Name of the medication." },
                                    dosage: { type: Type.STRING, description: "The prescribed dosage, e.g., '500mg'." },
                                    instructions: { type: Type.STRING, description: "Instructions for taking the medication, e.g., 'Twice a day with food'." }
                                },
                                required: ["medication", "dosage", "instructions"]
                            }
                        }
                    },
                    required: ["summary", "prescription"]
                },
                temperature: 0.2,
            },
        });

        const jsonString = response.text.trim();
        const parsedResult = JSON.parse(jsonString);
        
        // Basic validation
        if (typeof parsedResult.summary !== 'string' || !Array.isArray(parsedResult.prescription)) {
            throw new Error("Invalid JSON structure received from API.");
        }
        
        return parsedResult as GeneratedNotes;

    } catch (error) {
        console.error("Error generating notes from Gemini:", error);
        throw new Error("Failed to process the conversation. Please check the transcript and try again.");
    }
};
