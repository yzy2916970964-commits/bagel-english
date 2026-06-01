"use client";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center justify-center gap-3 py-4 px-4 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm border-b border-white/10"
    >
      <motion.span
        className="text-4xl"
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      >
        🐶
      </motion.span>
      <div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
          Bagel&apos;s IELTS Challenge
        </h1>
        <p className="text-xs text-gray-400">跟贝果练口语，赚骨头！🦴</p>
      </div>
    </motion.header>
  );
}
