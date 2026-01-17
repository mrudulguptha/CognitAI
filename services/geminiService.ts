// services/geminiService.ts
// Frontend service that communicates with the backend API
// NO LONGER imports @google/genai - all AI logic is on the backend

/**
 * Backend API configuration
 * In production, use environment variables for the API URL
 */
// API base URL must be provided via Vite env; no hardcoded fallback to avoid mismatches
const API_BASE_URL = import.meta.env.VITE_API_URL as string;
if (!API_BASE_URL) {
  console.error("VITE_API_URL is not set. Please define it in .env.local (e.g., http://localhost:3001/api)");
}
console.info("Cogni API base:", API_BASE_URL);

/**
 * Helper function to handle API calls with error handling
 */
async function fetchAPI<T>(endpoint: string, data: any): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API call failed (${endpoint}):`, error);
    throw error;
  }
}

/* =====================================================
   BASIC CHAT RESPONSE - ASK MODE
   Calls backend /api/chat endpoint
===================================================== */

export const getGeminiResponse = async (
  prompt: string,
  mode: string = "chat"
): Promise<string> => {
  try {
    const response = await fetchAPI<{ text: string }>("/chat", {
      prompt,
      mode,
    });

    return response.text || "Hmm 🤔 I didn't understand that. Can you try again?";
  } catch (error) {
    console.error("Chat error:", error);
    return "😴 I'm having trouble connecting. Make sure the backend server is running!";
  }
};

/* =====================================================
   STORY MODE
   Calls backend /api/story endpoint
===================================================== */

export const generateStoryStep = async (
  storyHistory?: string,
  lastChoice?: string
): Promise<{
  text: string;
  options: { id: string; text: string; action: string }[];
} | null> => {
  try {
    const response = await fetchAPI<{
      text: string;
      options: { id: string; text: string; action: string }[];
    }>("/story", {
      storyHistory: storyHistory || "",
      lastChoice: lastChoice || "Start a new adventure",
    });

    return response;
  } catch (error) {
    console.error("Story error:", error);
    // Return fallback story on error
    return {
      text: "Once upon a time, a friendly dragon named Luna found a glowing forest 🌳🐉 What should happen next?",
      options: [
        { id: "1", text: "Follow Luna", action: "follow_dragon" },
        { id: "2", text: "Explore the forest", action: "explore_forest" },
        { id: "3", text: "Go back home", action: "go_home" },
      ],
    };
  }
};

/* =====================================================
   TRIVIA / GAME MODE
   Calls backend /api/trivia endpoint
===================================================== */

export const generateTriviaQuestion = async (
  topic: string = "general knowledge",
  difficulty: string = "easy"
): Promise<{
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
} | null> => {
  try {
    const response = await fetchAPI<{
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }>("/trivia", {
      topic,
      difficulty,
    });

    return response;
  } catch (error) {
    console.error("Trivia error:", error);
    // Return fallback question on error
    return {
      question: "Which planet is called the Red Planet? 🪐",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      correctAnswer: 1,
      explanation: "Mars looks red because it has rusty dust on its surface! 🔴",
    };
  }
};

/* =====================================================
   STORY ILLUSTRATION
   Calls backend /api/story/image endpoint
===================================================== */

export const generateStoryIllustration = async (
  storyText: string
): Promise<string | null> => {
  try {
    const response = await fetchAPI<{ imageUrl: string | null }>("/story/image", {
      storyText,
    });

    return response.imageUrl;
  } catch (error) {
    console.error("Image generation error:", error);
    return null; // Images are optional, don't break the story flow
  }
};

/* =====================================================
   TEXT TO SPEECH (FUTURE FEATURE)
===================================================== */

export const generateSpeech = async (): Promise<string | null> => {
  // Future feature - would call backend TTS service
  return null;
};

/* =====================================================
   AUDIO HELPERS
===================================================== */

export const decodeBase64Audio = (base64: string): Uint8Array => {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};
