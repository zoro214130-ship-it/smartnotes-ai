
import { GoogleGenAI, Type } from "@google/genai";
import type { OrganizedNoteData } from '../types';
import { Priority } from '../types';

export const organizeNoteContent = async (content: string): Promise<OrganizedNoteData> => {
    // FIX: Removed API key check to align with guidelines, directly using environment variable.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze the following note content and provide a structured organization for it. Extract key information and create actionable items. Ensure the output is a valid JSON object matching the provided schema.

            ---
            NOTE CONTENT:
            ${content}
            ---
            `,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING, description: 'A concise, relevant title for the note, under 10 words.' },
                        summary: { type: Type.STRING, description: 'A brief, one-sentence summary of the note.' },
                        tags: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: 'A list of 3-5 relevant keywords or tags in lowercase.'
                        },
                        project: { type: Type.STRING, description: 'The single most relevant project this note belongs to. If none, suggest one or use "General".' },
                        priority: {
                            type: Type.STRING,
                            enum: [Priority.Low, Priority.Medium, Priority.High],
                            description: `The priority of the note. Must be one of: "Low", "Medium", or "High".`
                        },
                        tasks: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    text: { type: Type.STRING }
                                },
                                required: ['text'],
                            },
                            description: 'A list of actionable tasks or to-do items extracted from the note.'
                        }
                    },
                    required: ['title', 'summary', 'tags', 'project', 'priority', 'tasks'],
                },
            },
        });

        const jsonStr = response.text.trim();
        const parsedData = JSON.parse(jsonStr);
        
        // Validate priority
        if (!Object.values(Priority).includes(parsedData.priority)) {
            parsedData.priority = Priority.Medium; // Default if invalid
        }
        
        return parsedData as OrganizedNoteData;

    } catch (error) {
        console.error("Error organizing note with Gemini API:", error);
        // FIX: Updated error message to be more generic and not mention API keys.
        throw new Error("Failed to process note with AI. Please try again later.");
    }
};
