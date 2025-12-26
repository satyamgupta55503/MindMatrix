// src/components/ChatBot/ChatWindow.tsx
'use client';
import { useEffect, useRef, useState } from "react";
import type { ChatMsg } from "./botTypes";
// but we named them differently above: adjust import to use existing names
// We'll import the named functions that actually exist:
import { getLocalAnswer as _getLocalAnswer, getAIAnswer as _getAIAnswer } from "./utils";

export default function ChatWindow({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<ChatMsg[]>(() => [
    {
      id: crypto.randomUUID(),
      sender: "bot",
      text: "Hy I am Bot assistant — Projects, Skills, Government or Contact Ask me।",
      ts: Date.now()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const sc = useRef<HTMLDivElement | null>(null);

  // auto scroll on messages
  useEffect(() => {
    sc.current?.scrollTo({ top: sc.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // helper to safely push bot/user messages
  function push(msg: ChatMsg) {
    setMessages(prev => [...prev, msg]);
  }

  async function send() {
    const text = input.trim();
    if (!text) return;
    // add user message
    push({ id: crypto.randomUUID(), sender: "user", text, ts: Date.now() });
    setInput("");
    setLoading(true);

    // 1) Try local KB
    const local = _getLocalAnswer(text);
    let reply = local.answer; // may be "" if not found

    // 2) If local empty, try AI (only if key set in utils)
    if (!reply) {
      const ai = await _getAIAnswer(text);
      reply = (ai || "").toString();
    }

    // 3) If still empty, fallback generic message
    if (!reply) {
      reply = "I did not find the exact information on this topic here. Please ask the question in a short way.(Ex. 'projects', 'skills', 'contact').";
    }

    // ensure reply is string (never undefined)
    const safeReply = String(reply);

    // small typing delay to show animation
    await new Promise(r => setTimeout(r, 400 + Math.min(600, safeReply.length * 6)));

    push({ id: crypto.randomUUID(), sender: "bot", text: safeReply, ts: Date.now() });
    setLoading(false);
  }

  return (
    <div className="w-80 h-96 bg-[linear-gradient(135deg,#071027,rgba(10,8,25,0.6))] text-amber-600 rounded-2xl shadow-2xl border border-white/6 overflow-hidden flex flex-col">
      {/* header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-white/6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-full flex items-center justify-center text-black font-bold">AI</div>
          <div>
            <div className="text-sm font-semibold">Portfolio Assistant</div>
            <div className="text-[11px] text-white/60">NeuroXcelion • HackHubHero</div>
          </div>
        </div>
        <button onClick={onClose} className="text-white/70 hover:text-white">✖</button>
      </div>

      {/* messages */}
      <div ref={sc} className="flex-1 px-3 py-2 overflow-y-auto space-y-3">
        {messages.map(m => (
          <div key={m.id} className={`max-w-full ${m.sender === "user" ? "flex justify-end" : "flex justify-start"}`}>
            <div className={`${m.sender === "user" ? "bg-indigo-600/60 text-blue-800" : "bg-white/6 text-yellow-300"} px-3 py-2 rounded-2xl max-w-[85%]`}>
              <div className="text-sm whitespace-pre-wrap">{m.text}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-sm text-white/50">Bot is typing<span className="ml-2">· · ·</span></div>
        )}
      </div>

      {/* input */}
      <div className="px-3 py-2 border-t border-white/6">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter") send(); }}
            placeholder="Ask about projects, skills, contact..."
            className="flex-1 bg-transparent border border-white/8 px-3 py-2 rounded-lg outline-none text-white placeholder-white/40"
          />
          <button onClick={send} disabled={loading || !input.trim()} className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 text-black font-semibold disabled:opacity-60">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
