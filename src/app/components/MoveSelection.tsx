/**
 * MoveSelection Component
 * RPG-style move selection panel
 */

import { motion } from 'motion/react';
import { ElementType, ELEMENTS } from '../types/GameSystem';

export interface Move {
  name: string;
  element: ElementType;
  power: number;
  energyCost: number;
  type: 'attack' | 'special';
}

interface MoveSelectionProps {
  moves: Move[];
  onMoveSelect: (move: Move) => void;
  disabled?: boolean;
}

export function MoveSelection({ moves, onMoveSelect, disabled = false }: MoveSelectionProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {moves.map((move, index) => {
        const element = ELEMENTS[move.element];
        
        return (
          <motion.button
            key={index}
            className="bg-gradient-to-br from-gray-50 to-gray-100 border-4 border-gray-800 rounded-xl p-4 hover:from-gray-100 hover:to-gray-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-left"
            onClick={() => onMoveSelect(move)}
            disabled={disabled}
            whileHover={!disabled ? { scale: 1.02 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-900 font-bold text-lg">{move.name}</span>
              <span className="text-2xl">{element.icon}</span>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <span className="font-bold">PWR:</span>
                <span>{move.power}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="font-bold">EN:</span>
                <span>{move.energyCost}</span>
              </div>
              <div 
                className="px-2 py-0.5 rounded text-white text-xs font-bold"
                style={{ backgroundColor: element.color }}
              >
                {move.element}
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
