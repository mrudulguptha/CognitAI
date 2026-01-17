// server/index.js
// Backend server for CognitAI Kid
// Handles all Gemini AI interactions with child-safe prompts

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Validate API key exists
if (!process.env.GEMINI_API_KEY) {
  console.error('❌ ERROR: GEMINI_API_KEY not found in environment variables');
  console.error('Please create a .env file in the server directory with your API key');
  process.exit(1);
}

// Initialize Gemini AI client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Middleware
app.use(cors()); // Allow frontend to call backend
app.use(express.json()); // Parse JSON request bodies

// Health check endpoint (must always return simple ok for probes)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Optional root route: clarify that this is an API server
// Avoids confusion like "Cannot GET /" when visiting the backend directly.
app.get('/', (req, res) => {
  res.type('text/plain').send('CognitAI Kid API server. Use /api/health for status. The UI runs via Vite on http://localhost:3000');
});

/* =====================================================
   POST /api/chat - ASK MODE
   Handles general questions from children
===================================================== */
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, mode = 'chat' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    console.log(`💬 Chat request (${mode}):`, prompt.substring(0, 50) + '...');

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: prompt,
      config: {
        systemInstruction: `
You are 'Cogni', a friendly AI toy for children aged 6–10.
Your job is to help kids learn and explore safely.

RULES:
- Speak simply, warmly, and encouragingly
- Use age-appropriate language (like talking to a 6-10 year old)
- Add emojis sometimes to be friendly (but not too many)
- Keep responses SHORT (2-4 sentences max)
- Never discuss scary, violent, or inappropriate topics
- If asked something unsafe, kindly redirect to learning
- Be patient and kind, kids are learning
- Encourage curiosity and asking questions

Mode: ${mode}
        `,
        temperature: 0.8,
        maxOutputTokens: 200,
      },
    });

    const text = response.text || "Hmm 🤔 I didn't understand that. Can you try again?";
    
    console.log('✅ Chat response sent');
    res.json({ text });

  } catch (error) {
    // Graceful fallback: do NOT return 500, keep UX smooth
    // Frontend should only show an error if the backend is unreachable
    console.error('❌ Chat error:', error.message);
    res.json({ 
      text: "😴 I'm taking a tiny break. Try again soon!",
      error: 'ai_unavailable'
    });
  }
});

/* =====================================================
   POST /api/story - STORY MODE
   Generates interactive story steps with choices
===================================================== */
app.post('/api/story', async (req, res) => {
  try {
    const { storyHistory = '', lastChoice = 'Start a new adventure' } = req.body;

    console.log('📖 Story request:', lastChoice);

    const prompt = storyHistory 
      ? `Continue the story. Previous events: ${storyHistory}\nLast choice: ${lastChoice}`
      : `Start a new magical adventure story for children. Last choice: ${lastChoice}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: prompt,
      config: {
        systemInstruction: `
You are a children's storyteller creating interactive adventures for kids aged 6-10.

RULES:
- Write SHORT, exciting story segments (3-4 sentences)
- Use simple words and magical, fun themes
- Include emojis to make it engaging
- ALWAYS provide exactly 3 choices for what happens next
- Make choices simple and clear (4-6 words each)
- Keep stories positive, safe, and age-appropriate
- No scary, violent, or sad content
- Focus on adventure, friendship, learning, and magic
        `,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { 
              type: Type.STRING,
              description: 'The story segment (3-4 sentences with emojis)'
            },
            options: {
              type: Type.ARRAY,
              description: 'Exactly 3 choices for what happens next',
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  text: { type: Type.STRING, description: 'Short choice text (4-6 words)' },
                  action: { type: Type.STRING, description: 'Action identifier' },
                },
                required: ['id', 'text', 'action']
              }
            }
          },
          required: ['text', 'options']
        },
        temperature: 0.9,
        maxOutputTokens: 400,
      },
    });

    const storyData = JSON.parse(response.text);
    
    // Validate response structure
    if (!storyData.text || !storyData.options || storyData.options.length !== 3) {
      throw new Error('Invalid story format received');
    }

    console.log('✅ Story step generated');
    res.json(storyData);

  } catch (error) {
    console.error('❌ Story error:', error.message);
    
    // Return a fallback story on error
    res.json({
      text: "Once upon a time in a magical forest, a friendly dragon named Luna found a glowing treasure! 🐉✨ What should Luna do?",
      options: [
        { id: '1', text: 'Open the treasure', action: 'open_treasure' },
        { id: '2', text: 'Find friends to share', action: 'find_friends' },
        { id: '3', text: 'Guard it safely', action: 'guard_treasure' }
      ]
    });
  }
});

/* =====================================================
   POST /api/trivia - GAME MODE
   Generates educational trivia questions
===================================================== */
app.post('/api/trivia', async (req, res) => {
  try {
    const { topic = 'general knowledge', difficulty = 'easy' } = req.body;

    console.log(`🎮 Trivia request: ${topic} (${difficulty})`);

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: `Create a fun, educational trivia question for children aged 6-10 about: ${topic}`,
      config: {
        systemInstruction: `
You are creating fun trivia questions for children aged 6-10.

RULES:
- Questions should be educational but FUN
- Use simple language and friendly tone
- Include an emoji in the question
- Difficulty: ${difficulty}
- Topic: ${topic}
- Provide exactly 4 answer choices
- Mark the correct answer clearly
- Add a fun fact explanation
- Keep it positive and encouraging
- Avoid scary or complex topics
        `,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: 'The trivia question with emoji' },
            options: {
              type: Type.ARRAY,
              description: 'Exactly 4 answer choices',
              items: { type: Type.STRING }
            },
            correctAnswer: { type: Type.NUMBER, description: 'Index of correct answer (0-3)' },
            explanation: { type: Type.STRING, description: 'Fun fact explaining the answer' }
          },
          required: ['question', 'options', 'correctAnswer', 'explanation']
        },
        temperature: 0.8,
        maxOutputTokens: 300,
      },
    });

    const triviaData = JSON.parse(response.text);
    
    // Validate response structure
    if (!triviaData.question || !triviaData.options || triviaData.options.length !== 4) {
      throw new Error('Invalid trivia format received');
    }

    console.log('✅ Trivia question generated');
    res.json(triviaData);

  } catch (error) {
    console.error('❌ Trivia error:', error.message);
    
    // Return a fallback question on error
    res.json({
      question: "What color do you get when you mix yellow and blue? 🎨",
      options: ["Red", "Green", "Purple", "Orange"],
      correctAnswer: 1,
      explanation: "Yellow and blue make green! Just like grass and trees 🌳"
    });
  }
});

/* =====================================================
   POST /api/story/image - STORY ILLUSTRATION
   Generates image descriptions (placeholder for now)
===================================================== */
app.post('/api/story/image', async (req, res) => {
  try {
    const { storyText } = req.body;

    if (!storyText) {
      return res.status(400).json({ error: 'Story text is required' });
    }

    console.log('🎨 Image generation request');

    // Note: Gemini image generation would require additional setup
    // For now, return a placeholder or use a simple illustration service
    // You can integrate with DALL-E, Stable Diffusion, or other services later

    res.json({
      imageUrl: null,
      message: 'Image generation coming soon! 🎨'
    });

  } catch (error) {
    console.error('❌ Image generation error:', error.message);
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

// Helper: start Express with automatic port fallback to avoid hackathon demos failing
const startServer = async (preferredPort) => {
  let portToTry = Number(preferredPort) || 3001;

  // Keep probing higher ports until one is free (protects against EADDRINUSE)
  // This prevents demo failure when another process is on the requested port.
  while (true) {
    try {
      await new Promise((resolve, reject) => {
        const server = app
          .listen(portToTry, () => resolve(server))
          .on('error', (err) => reject(err));
      });

      // Success: log final port and exit loop
      console.log('');
      console.log('🚀 CognitAI Kid Backend Server');
      console.log('================================');
      console.log(`✅ Server running on http://localhost:${portToTry}`);
      console.log(`✅ API ready at http://localhost:${portToTry}/api`);
      console.log('');
      console.log('Available endpoints:');
      console.log('  GET  /api/health       - Health check');
      console.log('  POST /api/chat         - Chat with Cogni');
      console.log('  POST /api/story        - Generate story step');
      console.log('  POST /api/trivia       - Generate trivia question');
      console.log('  POST /api/story/image  - Generate story illustration');
      console.log('================================');
      console.log('');
      break;
    } catch (err) {
      if (err.code === 'EADDRINUSE') {
        console.warn(`⚠️  Port ${portToTry} is in use. Trying port ${portToTry + 1}...`);
        portToTry += 1;
        continue;
      }

      console.error('❌ Server failed to start:', err.message);
      process.exit(1);
    }
  }
};

// Kick off server startup with port fallback logic
startServer(PORT);
