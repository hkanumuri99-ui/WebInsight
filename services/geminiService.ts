import { GoogleGenAI } from "@google/genai";
import { AnalysisResult } from '../types';

export const analyzeWebsite = async (url: string): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Analyze the website located at this URL: ${url}
    
    Use Google Search to find real-time information, reviews, and context about this website to inform your analysis.
    
    Provide a comprehensive report in MARKDOWN format. strictly follow this structure:

    # SCORE: [Provide a number between 0-100 based on overall quality]

    ## Executive Summary
    Brief overview of what the website does and its primary value proposition.

    ## Insights (Pros & Cons)
    Create a Markdown Table with these columns: | Category | Type (Pro/Con) | Insight | Impact |

    ## Competitor Comparison
    Identify 3 best-performing competitors. Create a Markdown Table with these columns: | Competitor | Strength | Weakness | Comparison to Target |

    ## UI/UX Recommendations
    Provide a list of detailed, actionable recommendations to improve the User Interface and User Experience. Focus on engagement, accessibility, and aesthetics.
    
    ## Technical & SEO Observations
    Briefly mention potential technical or SEO improvements based on general best practices for this type of site.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No analysis generated.";
    
    // Extract score if possible, simplistic parsing
    const scoreMatch = text.match(/SCORE:\s*(\d+)/i);
    const score = scoreMatch ? parseInt(scoreMatch[1], 10) : undefined;

    // Extract grounding metadata for citations
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      markdown: text,
      groundingChunks: groundingChunks,
      score,
    };
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to analyze website.");
  }
};