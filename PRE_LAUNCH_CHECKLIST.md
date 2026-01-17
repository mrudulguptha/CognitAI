# ✅ Pre-Launch Checklist

## Before You Start

### 1. Get Your Gemini API Key
- [ ] Go to https://aistudio.google.com/app/apikey
- [ ] Click "Create API Key"
- [ ] Copy the API key to clipboard

### 2. Configure Backend
- [ ] Open `server/.env` file
- [ ] Paste your API key after `GEMINI_API_KEY=`
- [ ] Save the file
- [ ] Verify the line looks like: `GEMINI_API_KEY=AIzaSy...`

### 3. Install Dependencies (Already Done!)
- [✓] Frontend dependencies installed
- [✓] Backend dependencies installed

## Launch Sequence

### Terminal 1: Start Backend

```powershell
cd server
npm start
```

**Expected Output:**
```
🚀 CognitAI Kid Backend Server
================================
✅ Server running on http://localhost:3001
✅ API ready at http://localhost:3001/api

Available endpoints:
  GET  /api/health       - Health check
  POST /api/chat         - Chat with Cogni
  POST /api/story        - Generate story step
  POST /api/trivia       - Generate trivia question
  POST /api/story/image  - Generate story illustration
================================
```

- [ ] Backend started successfully
- [ ] No errors in terminal
- [ ] Seeing "Server running on http://localhost:3001"

**If you see errors:**
- ❌ "GEMINI_API_KEY not found" → Go back to step 2 above
- ❌ "Port already in use" → Change PORT in `server/.env` to 3002

### Terminal 2: Start Frontend

```powershell
npm run dev
```

**Expected Output:**
```
  VITE v6.4.1  ready in 363 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://10.x.x.x:3000/
  ➜  press h + enter to show help
```

- [ ] Frontend started successfully
- [ ] No build errors
- [ ] Seeing "Local: http://localhost:3000/"

**If you see errors:**
- ❌ TypeScript errors → Check console output for details
- ❌ "Port already in use" → Close other Vite instances

## Verification Tests

### Test 1: Health Check
- [ ] Open http://localhost:3001/api/health in browser
- [ ] Should see: `{"status":"ok","message":"CognitAI Kid backend is running"}`

### Test 2: Frontend Loads
- [ ] Open http://localhost:3000 in browser
- [ ] Landing page appears
- [ ] See "CognitAI Kid" title
- [ ] See mode buttons (ASK, STORY, GAME)
- [ ] No console errors (check browser DevTools)

### Test 3: ASK Mode
- [ ] Click "Enter the AI World" or navigate to /play
- [ ] Click "💬 Ask & Learn" button
- [ ] Type a question like "What is the sun?"
- [ ] Click "Send"
- [ ] Wait for response (a few seconds)
- [ ] Receive a real AI response (not "backend not running" error)
- [ ] Response is appropriate for children
- [ ] Response includes emojis

**Expected:** Real answers from Gemini AI, not mock responses

### Test 4: STORY Mode
- [ ] Click "📖 Story Mode" button
- [ ] Wait for story to generate
- [ ] See a story paragraph appear
- [ ] See 3 choice buttons
- [ ] Click one of the choices
- [ ] Story continues with new paragraph
- [ ] New choices appear

**Expected:** Interactive story that changes based on choices

### Test 5: GAME Mode
- [ ] Click "🎮 Game Mode" button
- [ ] Wait for question to generate
- [ ] See a trivia question appear
- [ ] See 4 answer options
- [ ] Click an answer
- [ ] See feedback (correct/incorrect)
- [ ] See explanation
- [ ] New question loads after 2.5 seconds

**Expected:** Educational trivia with real-time feedback

## Common Issues & Solutions

### Backend Issues

**Issue:** `GEMINI_API_KEY not found`
- **Solution:** Add API key to `server/.env` file

**Issue:** `Port 3001 is already in use`
- **Solution:** 
  1. Change `PORT=3002` in `server/.env`
  2. Update frontend: Add `VITE_API_URL=http://localhost:3002/api` to root `.env.local`

**Issue:** `API error: 400` or `429` in backend logs
- **Solution:** 
  - 400: API key invalid → Check your key on AI Studio
  - 429: Rate limit → Wait a minute and try again

### Frontend Issues

**Issue:** "Failed to get response" or "Make sure backend is running"
- **Solution:** 
  1. Check backend terminal is still running
  2. Backend should show request logs when you interact
  3. Restart backend if needed

**Issue:** Old MOCK_MODE responses appearing
- **Solution:** 
  1. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
  2. Clear browser cache
  3. Check `services/geminiService.ts` doesn't import @google/genai

**Issue:** TypeScript errors about `correctAnswer` type
- **Solution:** Already fixed! Types are updated to use number index

### Browser Issues

**Issue:** CORS errors in console
- **Solution:** 
  - Make sure backend is on port 3001
  - Make sure frontend is on port 3000
  - Check CORS is enabled in `server/index.js` (it is)

**Issue:** Blank page
- **Solution:**
  1. Check browser console (F12) for errors
  2. Check both terminals for errors
  3. Try different browser

## Success Indicators

You know it's working when:

✅ Both servers running without errors
✅ Backend logs show incoming requests when you interact
✅ Frontend UI is responsive and looks good
✅ ASK mode returns unique AI responses to different questions
✅ STORY mode generates different stories each time
✅ GAME mode generates different questions
✅ No "mock" or "demo" messages appear
✅ Mascot changes emotions (happy, thinking, etc.)
✅ All modes are interactive and engaging

## Performance Expectations

**Normal Response Times:**
- Chat (ASK mode): 2-5 seconds
- Story generation: 3-7 seconds
- Trivia questions: 2-4 seconds

**If responses are slow (>10 seconds):**
- Normal for first request (model cold start)
- Check your internet connection
- Check Gemini API status page

## Ready for Demo/Judging

Before showing to others:

- [ ] Test all three modes work perfectly
- [ ] Prepare example questions/interactions
- [ ] Have terminals visible to show architecture
- [ ] Can explain the backend-frontend separation
- [ ] Can discuss child-safety features
- [ ] Can highlight the production-ready code

## Architecture Talking Points

When presenting:

✅ "Proper full-stack architecture with frontend-backend separation"
✅ "API keys secured on backend, never exposed to client"
✅ "Child-safe AI prompts enforced on backend"
✅ "RESTful API design with proper error handling"
✅ "Type-safe frontend with TypeScript"
✅ "Graceful fallbacks if backend is unreachable"
✅ "Professional code structure and documentation"

## Need Help?

**Documentation:**
- 📖 [README.md](./README.md) - Full documentation
- 🚀 [QUICKSTART.md](./QUICKSTART.md) - Setup guide
- 📝 [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md) - What was changed
- ✅ [SETUP_COMPLETE.txt](./SETUP_COMPLETE.txt) - Architecture overview

**Check Logs:**
- Backend terminal - API requests and errors
- Frontend terminal - Build errors and warnings
- Browser console (F12) - Runtime errors

**Still stuck?**
1. Restart both servers
2. Clear browser cache
3. Check API key is valid
4. Review error messages carefully

---

Good luck with your demo! 🚀✨
