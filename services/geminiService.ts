import { GoogleGenAI } from "@google/genai";
import { TrendItem, ScriptData, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to parse raw text into trend objects since we can't use responseSchema with tools
const parseTrendsFromText = (text: string): TrendItem[] => {
  const trends: TrendItem[] = [];
  // We will ask the model to format with "### Trend: [Name]"
  const parts = text.split('### Trend:');
  
  parts.forEach((part, index) => {
    if (index === 0) return; // Skip intro text
    
    const lines = part.trim().split('\n');
    const title = lines[0].trim();
    
    // Simple heuristic to extract description and viral factor
    const descriptionLine = lines.find(l => l.toLowerCase().includes('description:')) || lines[1] || "";
    const viralLine = lines.find(l => l.toLowerCase().includes('viral:') || l.toLowerCase().includes('why:')) || lines[2] || "";
    
    trends.push({
      id: `trend-${index}`,
      title: title.replace(/\*\*/g, ''), // Remove markdown bold if present
      description: descriptionLine.replace(/description:/i, '').replace(/\*\*/g, '').trim(),
      viralFactor: viralLine.replace(/(viral:|why:)/i, '').replace(/\*\*/g, '').trim()
    });
  });

  return trends.slice(0, 5); // Ensure we return top 5
};

const parseScriptFromText = (text: string): ScriptData => {
  // Fallback default
  const script: ScriptData = {
    title: "Viral Reel",
    hook: "You won't believe this!",
    points: ["Point 1", "Point 2", "Point 3"],
    cta: "Follow for more!",
    caption: "#viral #trend",
    capcutKeywords: "trending",
    visualDirection: "Face camera, upbeat energy"
  };

  try {
    const lines = text.split('\n');
    const getSection = (marker: string) => {
      const index = lines.findIndex(l => l.toLowerCase().includes(marker.toLowerCase()));
      if (index === -1) return "";
      let content = "";
      for (let i = index + 1; i < lines.length; i++) {
        if (lines[i].trim().startsWith('#') || lines[i].trim().startsWith('**Section')) break;
        content += lines[i] + " ";
      }
      return content.trim().replace(/\*\*/g, '');
    };

    script.title = getSection('Title:');
    script.hook = getSection('Hook:');
    script.cta = getSection('CTA:');
    script.caption = getSection('Caption:');
    script.capcutKeywords = getSection('Template Search:');
    script.visualDirection = getSection('Visuals:');

    // Extract points
    const outlineSection = getSection('Outline:');
    if (outlineSection) {
        script.points = outlineSection.split(/\d\./).filter(p => p.trim().length > 0).map(p => p.trim());
    }

  } catch (e) {
    console.error("Parsing error", e);
  }
  return script;
};

export const fetchTrendingTopics = async (): Promise<{ trends: TrendItem[], sources: GroundingSource[] }> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Act as a social media expert. Identify the top 5 absolute hottest, specific trends, memes, or audio sounds on Instagram Reels and TikTok RIGHT NOW. 
      Focus on things like specific songs (e.g., "Six Seven"), dance challenges, or meme templates.
      
      Format your response EXACTLY like this for each trend:
      
      ### Trend: [Name of the Trend/Song]
      Description: [Short explanation of what the trend is]
      Viral: [Why it is funny or engaging]
      
      Do not add other conversational filler before the first trend.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType NOT set because we are using tools
      }
    });

    const text = response.text || "";
    const trends = parseTrendsFromText(text);

    // Extract grounding sources
    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    chunks.forEach((chunk: any) => {
      if (chunk.web?.uri && chunk.web?.title) {
        sources.push({
          title: chunk.web.title,
          uri: chunk.web.uri
        });
      }
    });

    return { trends, sources };

  } catch (error) {
    console.error("Error fetching trends:", error);
    throw error;
  }
};

export const generateReelScript = async (trend: TrendItem): Promise<ScriptData> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Create a viral Instagram Reel script for the trend: "${trend.title}".
      Target Audience: Youth and Adults.
      Tone: Humorous, witty, slightly chaotic but organized.
      
      The Output MUST be structured EXACTLY as follows with these specific headers:
      
      Title: [Catchy Title]
      Hook: [A powerful 3-second hook text/speech]
      Outline: 
      1. [Point 1]
      2. [Point 2]
      3. [Point 3]
      CTA: [A cheeky call to action to subscribe]
      Visuals: [Direction for camera angles/acting]
      Caption: [A generated caption with hashtags]
      Template Search: [Keywords to search in CapCut for this vibe]
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return parseScriptFromText(response.text || "");

  } catch (error) {
    console.error("Error generating script:", error);
    throw error;
  }
};