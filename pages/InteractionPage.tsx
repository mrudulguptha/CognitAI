import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AppMode, ChatMessage, StoryState, GameState } from "../types";
import Mascot from "../components/Mascot";
import {
  getGeminiResponse,
  generateStoryStep,
  generateTriviaQuestion,
  generateStoryIllustration,
} from "../services/geminiService";

const InteractionPage: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.ASK);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "ai",
      text: "Hi there! 👋 I'm Cogni. What would you like to do today?",
      emotion: "happy",
      timestamp: Date.now(),
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Story state
  const [story, setStory] = useState<StoryState | null>(null);
  const [storyImage, setStoryImage] = useState<string | null>(null);

  // Game state
  const [game, setGame] = useState<GameState | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, story]);

  /* ===============================
     CHAT MODE
  =============================== */

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: inputText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    const reply = await getGeminiResponse(inputText, mode);

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: "ai",
      text: reply,
      emotion: "kind",
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
  };

  /* ===============================
     STORY MODE
  =============================== */

  const startStory = async () => {
    setMode(AppMode.STORY);
    setIsLoading(true);
    setStory(null);
    setStoryImage(null);

    const firstStep = await generateStoryStep(
      "A magical forest",
      "Once upon a time"
    );

    if (firstStep) {
      setStory(firstStep);
      const img = await generateStoryIllustration(firstStep.text);
      setStoryImage(img);
    }

    setIsLoading(false);
  };

  const chooseStoryOption = async (choice: string) => {
    if (!story) return;

    setIsLoading(true);
    setStoryImage(null);

    const nextStep = await generateStoryStep(story.text, choice);

    if (nextStep) {
      setStory(nextStep);
      const img = await generateStoryIllustration(nextStep.text);
      setStoryImage(img);
    }

    setIsLoading(false);
  };

  /* ===============================
     GAME MODE
  =============================== */

  const startGame = async () => {
    setMode(AppMode.GAME);
    setIsLoading(true);

    const q = await generateTriviaQuestion();

    if (q) {
      setGame({
        ...q,
        score: 0,
        totalQuestions: 1,
      });
    }

    setIsLoading(false);
  };

  const handleGameAnswer = (answer: string, answerIndex: number) => {
    if (!game) return;

    const isCorrect = answerIndex === game.correctAnswer;
    const correctAnswerText = game.options[game.correctAnswer];

    const feedback: ChatMessage = {
      id: Date.now().toString(),
      sender: "ai",
      text: isCorrect
        ? `🌟 Correct! ${game.explanation}`
        : `🎈 Nice try! The answer was ${correctAnswerText}. ${game.explanation}`,
      emotion: isCorrect ? "excited" : "kind",
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, feedback]);

    setTimeout(async () => {
      setIsLoading(true);
      const nextQ = await generateTriviaQuestion();
      if (nextQ) {
        setGame((prev) => ({
          ...nextQ,
          score: (prev?.score || 0) + (isCorrect ? 1 : 0),
          totalQuestions: (prev?.totalQuestions || 0) + 1,
        }));
      }
      setIsLoading(false);
    }, 2500);
  };

  /* ===============================
     UI
  =============================== */

  return (
    <div className="h-screen flex bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r p-6 flex flex-col gap-6">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          🌟 CognitAI Kid
        </Link>

        <button
          onClick={() => setMode(AppMode.ASK)}
          className="p-4 rounded-xl bg-indigo-50 font-bold"
        >
          💬 Ask & Learn
        </button>

        <button
          onClick={startStory}
          className="p-4 rounded-xl bg-orange-50 font-bold"
        >
          📖 Story Mode
        </button>

        <button
          onClick={startGame}
          className="p-4 rounded-xl bg-emerald-50 font-bold"
        >
          🎮 Game Mode
        </button>

        <div className="mt-auto flex items-center gap-3 bg-indigo-50 p-4 rounded-xl">
          <Mascot size="sm" emotion={isLoading ? "thinking" : "happy"} />
          <div>
            <p className="font-bold text-indigo-700">
              Cogni is {isLoading ? "thinking..." : "ready"}
            </p>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col relative">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Chat */}
          {mode === AppMode.ASK &&
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] p-4 rounded-2xl text-lg ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white"
                      : "bg-white border"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

          {/* Story */}
          {mode === AppMode.STORY && story && (
            <div className="max-w-4xl mx-auto space-y-6">
              {storyImage && (
                <img
                  src={storyImage}
                  alt="story"
                  className="w-full h-72 object-cover rounded-3xl"
                />
              )}
              <p className="text-2xl leading-relaxed">{story.text}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {story.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => chooseStoryOption(opt.text)}
                    className="p-4 bg-orange-100 rounded-xl font-bold"
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Game */}
          {mode === AppMode.GAME && game && (
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold">{game.question}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {game.options.map((opt, index) => (
                  <button
                    key={opt}
                    onClick={() => handleGameAnswer(opt, index)}
                    className="p-4 bg-emerald-100 rounded-xl font-bold"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {isLoading && (
            <p className="text-center text-slate-400 font-bold">
              Cogni is thinking...
            </p>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input */}
        {mode === AppMode.ASK && (
          <form
            onSubmit={handleSendMessage}
            className="p-6 border-t bg-white flex gap-4"
          >
            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type something fun..."
              className="flex-1 p-4 rounded-xl border text-lg"
            />
            <button
              type="submit"
              className="px-6 py-4 bg-indigo-600 text-white rounded-xl font-bold"
            >
              Send
            </button>
          </form>
        )}
      </main>
    </div>
  );
};

export default InteractionPage;
