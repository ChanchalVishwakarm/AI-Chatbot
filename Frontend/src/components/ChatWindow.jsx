import React, { useState, useRef, useEffect } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import MessageBubble from "./MessageBubble";
import QuickReplies from "./QuickReplies";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

function getUserProfile() {
  const storedName =
    window.localStorage.getItem("chat_user_name") ||
    window.localStorage.getItem("user_name") ||
    "Guest";
  const storedAvatar =
    window.localStorage.getItem("chat_user_avatar") ||
    window.localStorage.getItem("user_avatar") ||
    "";
  const initials =
    storedName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "G";

  return { name: storedName, avatar: storedAvatar, initials };
}

export default function ChatWindow() {
  const [profile, setProfile] = useState({
    name: "Guest",
    avatar: "",
    initials: "G",
  });
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! Ask me anything about our shipping methods, return windows, or business terms.",
      matched: false,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setProfile(getUserProfile());
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = { sender: "user", text: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });
      const data = await res.json();

      // Artificial human-like typing delay adjustment
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: data.response,
            matched: data.matched,
            intent: data.intent,
          },
        ]);
        setIsTyping(false);
      }, 750);
    } catch (error) {
      console.error(error);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Server unreachable. Please check your backend connections.",
          matched: false,
        },
      ]);
    }
  };

  const handleFeedback = async (intent, isPositive) => {
    try {
      await fetch(`${API_BASE_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent, type: isPositive }),
      });
    } catch (err) {
      console.error("Failed to process user evaluation feedback", err);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col">
      <div className="border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 via-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Sparkles size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white">
                SmartSupport
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  Online
                </span>
              </div>
              <p className="text-sm text-slate-400">
                Fast support with a clean chat experience.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-semibold text-white shadow-md shadow-cyan-500/20">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                profile.initials
              )}
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium text-white">{profile.name}</p>
              <p className="text-xs text-slate-400">Signed in user</p>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
        <div className="flex flex-1 flex-col overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/95 shadow-2xl shadow-slate-950/30">
          <div className="border-b border-white/10 px-5 py-4 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/80">
                  Live Assistant
                </p>
                <h1 className="mt-1 text-lg font-semibold text-white sm:text-xl">
                  Ask anything, get instant answers
                </h1>
              </div>
              <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 sm:flex">
                <Bot size={14} />
                FAQ brain active
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.08),transparent_30%),linear-gradient(180deg,rgba(15,23,42,1),rgba(15,23,42,0.96))] px-3 py-4 sm:px-5">
            <div className="mx-auto flex w-full max-w-4xl flex-col">
              {messages.map((msg, index) => (
                <MessageBubble
                  key={index}
                  message={msg}
                  onFeedback={handleFeedback}
                />
              ))}
              {isTyping && (
                <div className="flex gap-3 px-2 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20">
                    <Bot size={18} />
                  </div>
                  <div className="rounded-3xl rounded-bl-md border border-white/10 bg-slate-800/90 px-4 py-3 text-sm text-slate-300 shadow-lg shadow-slate-950/20">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400"></span>
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 [animation-delay:0.15s]"></span>
                      <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 [animation-delay:0.3s]"></span>
                      <span className="ml-1 text-slate-400">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          </div>
          <div className="border-t border-white/10 bg-slate-950/80 px-3 py-3 sm:px-5">
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
              <QuickReplies onSelect={handleSendMessage} />

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(input);
                }}
                className="flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-3 py-3 shadow-lg shadow-slate-950/20"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-700 to-slate-600 text-slate-100">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Message SmartSupport..."
                  className="flex-1 bg-transparent px-1 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-105 hover:from-cyan-300 hover:to-blue-400"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
