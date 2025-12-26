'use client';
import { useState } from "react";
import ChatIcon from "./ChatIcon";
import ChatWindow from "./ChatWindow";

export default function ChatBot() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* Chat Icon — bottom-left, spins + grows on hover */}
      <div 
        className="fixed bottom-4 left-4 z-50 sm:bottom-6 sm:left-6
                   transform transition-all duration-300
                   hover:animate-spin hover:scale-110 cursor-pointer"
      >
        <ChatIcon onClick={() => setOpen(o => !o)} />
      </div>

      {/* Chat Window — responsive */}
      {open && (
        <div 
          className="fixed bottom-20 left-4 z-50 sm:bottom-24 sm:left-6
                     w-[90vw] sm:w-[350px] max-w-[400px]"
        >
          <ChatWindow onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
