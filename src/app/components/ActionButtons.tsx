/**
 * ActionButtons Component
 * Battle action buttons for player input
 */

import { Flame, Sword, Shield } from 'lucide-react';
import { BattleAction } from '../types/Battle';

interface ActionButtonsProps {
  onAction: (action: BattleAction) => void;
  disabled: boolean;
}

export function ActionButtons({ onAction, disabled }: ActionButtonsProps) {
  const buttonBaseClass = "flex-1 py-4 px-6 rounded-lg font-bold text-white transition-all duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";
  
  return (
    <div className="flex gap-4 w-full max-w-2xl">
      <button
        className={`${buttonBaseClass} bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 active:scale-95`}
        onClick={() => onAction('attack')}
        disabled={disabled}
      >
        <Sword className="w-5 h-5" />
        <span>Attack</span>
      </button>
      
      <button
        className={`${buttonBaseClass} bg-gradient-to-br from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 active:scale-95`}
        onClick={() => onAction('fireAttack')}
        disabled={disabled}
      >
        <Flame className="w-5 h-5" />
        <span>Fire Attack</span>
      </button>
      
      <button
        className={`${buttonBaseClass} bg-gradient-to-br from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 active:scale-95`}
        onClick={() => onAction('defend')}
        disabled={disabled}
      >
        <Shield className="w-5 h-5" />
        <span>Defend</span>
      </button>
    </div>
  );
}
