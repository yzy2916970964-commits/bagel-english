"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mic, Send, HelpCircle } from "lucide-react";

interface Props {
  onSend: (text: string) => void;
  onHelp: () => void;
  disabled?: boolean;
}

export default function InputArea({ onSend, onHelp, disabled }: Props) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="px-4 py-3 bg-gray-900/80 backdrop-blur-md border-t border-white/10">
      <div className="flex items-center gap-2">
        {/* 求助按钮 */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onHelp}
          disabled={disabled}
          className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0 hover:bg-blue-500/30 transition-colors"
          title="求助 🛟"
        >
          <HelpCircle size={20} />
        </motion.button>

        {/* 文本输入 */}
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入英文回答..."
            disabled={disabled}
            className="w-full bg-gray-800/80 border border-gray-600 rounded-full px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400/50 transition-all disabled:opacity-50"
          />
        </div>

        {/* 麦克风按钮 (占位，语音功能后面集成) */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center flex-shrink-0 hover:shadow-lg hover:shadow-orange-500/30 transition-shadow"
          title="按住说话 (即将支持)"
          disabled
        >
          <Mic size={20} />
        </motion.button>

        {/* 发送按钮 */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white flex items-center justify-center flex-shrink-0 hover:shadow-lg hover:shadow-green-500/30 transition-all disabled:opacity-40 disabled:hover:shadow-none"
        >
          <Send size={18} />
        </motion.button>
      </div>
    </div>
  );
}
