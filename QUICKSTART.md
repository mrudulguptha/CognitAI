# Quick Start Guide 🚀

## First Time Setup

### 1. Get Your Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

### 2. Configure Backend
1. Open `server/.env` file
2. Paste your API key:
   ```
   GEMINI_API_KEY=your_actual_key_here
   ```
3. Save the file

### 3. Start the Application

**Windows PowerShell (2 terminals):**

Terminal 1 - Start Backend:
```powershell
cd server
npm start
```
Wait until you see: ✅ Server running on http://localhost:3001

Terminal 2 - Start Frontend:
```powershell
npm run dev
```

**Your app is now running at: http://localhost:3000** 🎉

## Verifying It Works

1. Open http://localhost:3000 in your browser
2. Click one of the mode buttons (ASK, STORY, or GAME)
3. Try sending a message or starting a story
4. If you see AI responses (not the "backend not running" error), it's working!

## Common Issues

**Backend won't start:**
- Make sure you added your API key to `server/.env`
- Check that port 3001 isn't already in use

**"Failed to get response" in the UI:**
- Make sure the backend terminal is still running
- Check the backend terminal for error messages
- Verify your API key is valid

**Frontend won't start:**
- Make sure you ran `npm install` in the root directory
- Try closing and reopening your terminal

## Development Workflow

Every time you want to work on the app:
1. Start backend: `cd server && npm start`
2. Start frontend: `npm run dev`
3. Open http://localhost:3000
4. Make changes and see them live!

Both servers support hot-reload, so code changes will automatically update.

## Need Help?

Check the full [README.md](./README.md) for detailed documentation.
