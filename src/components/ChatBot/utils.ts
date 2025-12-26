// src/components/ChatBot/utils.ts
import type { KBItem } from "./botTypes";
import { KB } from "./knowledge";

/** Normalize & tokenize */
function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

/** Very small fuzzy score: count common tokens */
export function scoreKB(query: string, kb: KBItem[]) {
  const q = normalize(query).split(" ").filter(Boolean);
  return kb
    .map(k => {
      const tokens = normalize(k.text + " " + k.title).split(" ").filter(Boolean);
      const set = new Set(tokens);
      let common = 0;
      for (const t of q) if (set.has(t)) common++;
      const score = common / Math.sqrt(q.length * Math.max(1, tokens.length));
      return { item: k, score };
    })
    .sort((a, b) => b.score - a.score);
}

/** Get best local KB answer — returns summary string and sources array */
export function getLocalAnswer(query: string, top = 3) {
  const scored = scoreKB(query, KB);
  const picks = scored.filter(s => s.score > 0).slice(0, top);
  if (picks.length === 0) return { answer: "", sources: [] };

  // build short answer from top pick
  const best = picks[0].item;
  const answer = `${best.title}: ${best.text}`;
  const sources = picks.map(p => ({ title: p.item.title, url: p.item.url, snippet: p.item.text.slice(0, 160) }));

  return { answer, sources };
}

/** Optional: call an external free LLM — replace KEY or leave empty to skip
 * NOTE: For production keep key server-side. This is client-side optional demo only.
 */
export async function getAIAnswer(prompt: string) {
  const HF_KEY = ""; // <-- add your HuggingFace API key here if you want (optional)
  if (!HF_KEY) return ""; // no key => skip AI call

  try {
    const res = await fetch("https://api-inference.huggingface.co/models/gpt2", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 200 } })
    });
    const data = await res.json();
    // shape depends on model; try safe extraction
    if (Array.isArray(data) && data[0]?.generated_text) return String(data[0].generated_text);
    if (data.generated_text) return String(data.generated_text);
    if (typeof data === "string") return data;
    return "";
  } catch (e) {
    console.error("AI fetch error:", e);
    return "";
  }
}
