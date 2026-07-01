import React from "react";

export default function QuickReplies({ onSelect }) {
  const suggestions = [
    "How long does shipping take?",
    "Can I get a refund?",
    "Track my package",
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((text, idx) => (
        <button
          type="button"
          key={idx}
          onClick={() => onSelect(text)}
          className="text-xs rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
        >
          {text}
        </button>
      ))}
    </div>
  );
}
