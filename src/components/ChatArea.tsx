"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface Props {
  messages: ChatMessage[];
  isLoading: boolean;
}

export default function ChatArea({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
      <AnimatePresence initial={false}>
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              {msg.role === "assistant" && (
                <span className="text-2xl flex-shrink-0">🐶</span>
              )}
              <div
                className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-br-md"
                    : "bg-gray-800/80 text-gray-100 rounded-bl-md border border-gray-700"
                }`}
              >
                {msg.content}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-end gap-2"
        >
          <span className="text-2xl">🐶</span>
          <div className="bg-gray-800/80 border border-gray-700 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
            <div className="w-2 h-2 bg-orange-400 rounded-full thinking-dot" />
            <div className="w-2 h-2 bg-orange-400 rounded-full thinking-dot" />
            <div className="w-2 h-2 bg-orange-400 rounded-full thinking-dot" />
          </div>
        </motion.div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
