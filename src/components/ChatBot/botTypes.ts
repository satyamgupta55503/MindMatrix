// src/components/ChatBot/botTypes.ts
export type ChatMsg = {
  id: string;
  sender: "user" | "bot";
  text: string;        // always string (never undefined)
  ts: number;
};

export type KBItem = {
  id: string;
  title: string;
  text: string;
  url?: string;
};
