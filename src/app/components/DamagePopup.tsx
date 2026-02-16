/**
 * DamagePopup Component
 * Floating damage text that appears when damage is dealt
 */

import { motion } from 'motion/react';

interface DamagePopupProps {
  damage: number;
  x: number;
  y: number;
  isCritical?: boolean;
  onComplete: () => void;
}

export function DamagePopup({ damage, x, y, isCritical = false, onComplete }: DamagePopupProps) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${
        isCritical ? 'text-orange-400 text-4xl' : 'text-red-500 text-3xl'
      } font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`}
      style={{ left: x, top: y }}
      initial={{ opacity: 1, y: 0, scale: 0.5 }}
      animate={{ 
        opacity: 0, 
        y: -60, 
        scale: isCritical ? 1.5 : 1,
      }}
      transition={{ duration: 1, ease: 'easeOut' }}
      onAnimationComplete={onComplete}
    >
      -{damage}
      {isCritical && (
        <span className="text-yellow-300 ml-2 text-2xl">CRIT!</span>
      )}
    </motion.div>
  );
}
