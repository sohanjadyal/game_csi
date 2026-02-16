/**
 * BattleTextBox Component
 * Pokemon-style text box for battle messages
 */

import { motion } from 'motion/react';

interface BattleTextBoxProps {
  message: string;
  showCursor?: boolean;
}

export function BattleTextBox({ message, showCursor = false }: BattleTextBoxProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t-8 border-gray-900 p-6 shadow-2xl">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-50 border-4 border-gray-800 rounded-lg p-6 relative">
          <p className="text-gray-900 text-xl font-bold leading-relaxed tracking-wide">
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
      </div>
    </div>
  );
}
