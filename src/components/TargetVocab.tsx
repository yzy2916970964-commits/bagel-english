"use client";
import { motion, AnimatePresence } from "framer-motion";

interface VocabItem {
  word: string;
  activated: boolean;
}

interface Props {
  vocabList: VocabItem[];
}

export default function TargetVocab({ vocabList }: Props) {
  return (
    <div className="flex gap-3 px-4 py-3 justify-center">
      {vocabList.map((item, i) => (
        <motion.div
          key={item.word}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all duration-500 ${
            item.activated
              ? "bg-gradient-to-r from-yellow-500/30 to-orange-500/30 border-yellow-400 text-yellow-300 vocab-glow"
              : "bg-gray-800/50 border-gray-600 text-gray-400"
          }`}
        >
          <AnimatePresence mode="wait">
            {item.activated && (
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                className="mr-1"
              >
                ✅
              </motion.span>
            )}
          </AnimatePresence>
          {item.word}
        </motion.div>
      ))}
    </div>
  );
}
