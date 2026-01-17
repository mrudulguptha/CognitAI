# CognitAI Kid 🤖✨

An interactive educational AI application for children aged 6-10, powered by Google's Gemini AI.

## Architecture

This is a **full-stack application** with proper separation of concerns:

- **Frontend** (React + TypeScript + Vite): UI, state management, routing
- **Backend** (Node.js + Express): AI logic, Gemini API calls, child-safe prompts

## Features

- 💬 **ASK Mode**: Kids can ask questions and chat with "Cogni" the AI mascot
- 📖 **STORY Mode**: Interactive storytelling with branching choices
- 🎮 **GAME Mode**: Educational trivia questions
- 📊 **Parent Dashboard**: Analytics on learning activities

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone and install dependencies:**

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

2. **Configure backend environment:**

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and add your Gemini API key:

```
GEMINI_API_KEY=your_api_key_here
PORT=3001
```

### Running the Application

You need to run **both** the frontend and backend servers:

**Option 1: Two separate terminals (RECOMMENDED)**

Terminal 1 - Backend:
```bash
cd server
npm start
```

Terminal 2 - Frontend:
```bash
npm run dev
```

**Option 2: Separate commands (Windows)**

```bash
# Terminal 1
npm run server

# Terminal 2 
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Project Structure

```
cognitai-kid/
├── server/                  # Backend (Node.js + Express)
│   ├── index.js            # Express server with Gemini integration
│   ├── package.json        # Backend dependencies
│   └── .env                # API keys (create from .env.example)
├── components/             # React components
│   └── Mascot.tsx         # AI mascot with emotions
├── pages/                  # Page components
│   ├── LandingPage.tsx    # Entry page
│   ├── InteractionPage.tsx # Main interactive hub
│   └── ParentDashboard.tsx # Analytics
├── services/               # Frontend API services
│   └── geminiService.ts   # Backend API calls (NO Gemini SDK)
├── App.tsx                # React Router setup
├── types.ts               # TypeScript definitions
└── package.json           # Frontend dependencies
```

## API Endpoints

The backend exposes the following REST endpoints:

- `GET /api/health` - Health check
- `POST /api/chat` - Chat with AI (ASK mode)
- `POST /api/story` - Generate story steps (STORY mode)
- `POST /api/trivia` - Generate trivia questions (GAME mode)
- `POST /api/story/image` - Generate illustrations (placeholder)

## Development Notes

### Why This Architecture?

1. **Security**: API keys stay on the backend, never exposed to the client
2. **Stability**: Avoids browser/preview compatibility issues with AI SDKs
3. **Control**: Backend can enforce child-safe prompts and content filtering
4. **Scalability**: Easy to add rate limiting, logging, and monitoring
5. **Best Practice**: Industry-standard separation of concerns

### Key Changes from Original

- ❌ Removed `@google/genai` from frontend dependencies
- ❌ Removed `MOCK_MODE` - now always calls real backend
- ✅ Added proper error handling and fallbacks
- ✅ Added backend server with Express
- ✅ All AI logic moved to backend with child-safe prompts
- ✅ Frontend now uses standard `fetch()` to call backend APIs

### Troubleshooting

**"Failed to get response" errors:**
- Make sure the backend server is running on port 3001
- Check that your `.env` file has a valid `GEMINI_API_KEY`
- Look at backend terminal for error messages

**CORS errors:**
- Backend has CORS enabled for `http://localhost:3000`
- If using a different port, update the CORS settings in `server/index.js`

**Port already in use:**
- Change the `PORT` in `server/.env` to a different number
- Update `VITE_API_URL` in frontend if needed

## Tech Stack

**Frontend:**
- React 19
- TypeScript
- Vite
- React Router
- Recharts (analytics)

**Backend:**
- Node.js
- Express
- Google GenAI SDK
- CORS
- dotenv

## Safety Features

All AI responses are filtered through child-safe system prompts that:
- Use age-appropriate language (6-10 year olds)
- Avoid scary, violent, or inappropriate content
- Keep responses short and encouraging
- Redirect unsafe questions to learning topics
- Add fun emojis to be friendly

## License

Private educational project

## Future Enhancements

- [ ] Image generation for stories (integrate DALL-E or Stable Diffusion)
- [ ] Text-to-speech for reading stories aloud
- [ ] User accounts and progress tracking
- [ ] More game modes (puzzles, math challenges)
- [ ] Multilingual support
