/**
 * BattleDialogueBox Component
 * Classic RPG-style dialogue box for battle messages
 */

import { motion } from 'motion/react';

interface BattleDialogueBoxProps {
  message: string;
  dragonName?: string;
  showCursor?: boolean;
}

export function BattleDialogueBox({ message, dragonName, showCursor = false }: BattleDialogueBoxProps) {
  return (
    <div className="bg-white border-8 border-gray-800 rounded-2xl p-6 relative shadow-2xl">
      {/* Decorative corner */}
      <div className="absolute -top-2 -left-2 w-8 h-8 bg-yellow-400 border-4 border-gray-800 rounded-full" />
      
      <p className="text-gray-900 text-xl font-bold leading-relaxed tracking-wide min-h-[3rem]">
        {message}
      </p>
      
      {showCursor && (
        <motion.span
          className="absolute bottom-4 right-6 text-2xl text-gray-900"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        >
          ▼
        </motion.span>
      )}
    </div>
  );
}
