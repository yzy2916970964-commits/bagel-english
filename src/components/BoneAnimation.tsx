"client";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  bones: { id: string; x: number }[];
}

export default function BoneAnimation({ bones }: Props) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {bones.map((bone) => (
          <motion.div
            key={bone.id}
            initial={{
              x: bone.x,
              y: "80vh",
              scale: 0,
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: "10vh",
              scale: [0, 1.3, 1, 0.8],
              rotate: [0, 15, -10, 25],
              opacity: [0, 1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute text-4xl"
            style={{ left: 0 }}
          >
            🦴
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
