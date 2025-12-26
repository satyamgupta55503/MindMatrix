// src/components/ChatBot/ChatIcon.tsx
'use client';
// import React from "react";

export default function ChatIcon({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      title="Open Chatbot"
      className="p-3 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-amber-500 shadow-xl hover:scale-105 transition-transform"
      aria-label="Open Chatbot"
    >
      {/* chatbot / bot head svg */}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
        <path d="M21 15a2 2 0 0 1-2 2H9l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"></path>
        <path d="M8 10h.01M16 10h.01"></path>
      </svg>
    </button>
  );
}
