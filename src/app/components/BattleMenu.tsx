/**
 * BattleMenu Component
 * Pokemon-style menu for battle actions
 */

import { motion } from 'motion/react';
import { BattleAction } from '../types/Battle';

interface BattleMenuProps {
  onAction: (action: BattleAction) => void;
  disabled: boolean;
  showMenu: boolean;
}

export function BattleMenu({ onAction, disabled, showMenu }: BattleMenuProps) {
  if (!showMenu) return null;
  
  return (
    <motion.div
      className="absolute bottom-0 right-0 w-96 bg-white border-t-8 border-l-8 border-gray-900 p-6 shadow-2xl"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="grid grid-cols-2 gap-3">
        <button
          className="bg-gray-50 border-4 border-gray-800 rounded-lg p-4 font-bold text-xl text-gray-900 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          onClick={() => onAction('attack')}
          disabled={disabled}
        >
          ATTACK
        </button>
        
        <button
          className="bg-gray-50 border-4 border-gray-800 rounded-lg p-4 font-bold text-xl text-gray-900 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          onClick={() => onAction('fireAttack')}
          disabled={disabled}
        >
          FIRE
        </button>
        
        <button
          className="bg-gray-50 border-4 border-gray-800 rounded-lg p-4 font-bold text-xl text-gray-900 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          onClick={() => onAction('defend')}
          disabled={disabled}
        >
          DEFEND
        </button>
        
        <button
          className="bg-gray-50 border-4 border-gray-800 rounded-lg p-4 font-bold text-xl text-gray-900 hover:bg-gray-200 active:bg-gray-300 opacity-50 cursor-not-allowed transition-colors"
          disabled
        >
          RUN
        </button>
      </div>
    </motion.div>
  );
}
