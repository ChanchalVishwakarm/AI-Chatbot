import React, { useState } from "react";
import { ThumbsUp, ThumbsDown, Bot, User } from "lucide-react";

export default function MessageBubble({ message, onFeedback }) {
  const isBot = message.sender === "bot";
  const [feedbackGiven, setFeedbackGiven] = useState(null);

  const handleFeedbackClick = (isPositive) => {
    if (feedbackGiven !== null) return;
    setFeedbackGiven(isPositive ? "up" : "down");
    if (onFeedback) onFeedback(message.intent, isPositive);
  };

  return (
    <div
      className={`flex w-full items-end gap-3 py-2 ${isBot ? "justify-start" : "justify-end"}`}
    >
      {isBot && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20">
          <Bot size={18} />
        </div>
      )}

      <div
        className={`max-w-[80%] rounded-3xl px-4 py-3.5 text-sm shadow-lg ${
          isBot
            ? "rounded-bl-md border border-white/10 bg-slate-800/90 text-slate-100"
            : "rounded-br-md bg-gradient-to-br from-cyan-500 to-blue-500 text-white"
        }`}
      >
        <p className="leading-relaxed whitespace-pre-line">{message.text}</p>

        {isBot && message.matched && (
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-slate-400">
            <span>Was this helpful?</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleFeedbackClick(true)}
                disabled={feedbackGiven !== null}
                className={`rounded-full p-1.5 transition hover:bg-white/10 ${feedbackGiven === "up" ? "bg-emerald-400/15 text-emerald-300" : ""}`}
              >
                <ThumbsUp size={14} />
              </button>
              <button
                onClick={() => handleFeedbackClick(false)}
                disabled={feedbackGiven !== null}
                className={`rounded-full p-1.5 transition hover:bg-white/10 ${feedbackGiven === "down" ? "bg-rose-400/15 text-rose-300" : ""}`}
              >
                <ThumbsDown size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {!isBot && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700 shadow-md shadow-slate-950/15">
          <User size={18} />
        </div>
      )}
    </div>
  );
}
