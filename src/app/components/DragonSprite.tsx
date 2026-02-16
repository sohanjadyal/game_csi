/**
 * DragonSprite Component
 * Visual representation of a dragon with animations
 */

import { motion } from 'motion/react';
import { Dragon, AnimationState } from '../types/Dragon';
import { useEffect, useState } from 'react';

interface DragonSpriteProps {
  dragon: Dragon;
  animation: AnimationState;
  isPlayer: boolean;
  onAnimationComplete?: () => void;
}

export function DragonSprite({ dragon, animation, isPlayer, onAnimationComplete }: DragonSpriteProps) {
  const [showFireEffect, setShowFireEffect] = useState(false);
  
  // Get dragon color based on type
  const getDragonColor = () => {
    switch (dragon.type) {
      case 'Deadly Nadder': return 'from-blue-600 to-blue-400';
      case 'Monstrous Nightmare': return 'from-red-600 to-orange-500';
      case 'Gronckle': return 'from-gray-600 to-gray-400';
      case 'Hideous Zippleback': return 'from-green-600 to-green-400';
      default: return 'from-purple-600 to-purple-400';
    }
  };
  
  // Animation variants
  const getAnimationProps = () => {
    switch (animation) {
      case 'attack':
        return {
          animate: { 
            x: isPlayer ? [0, 80, 0] : [0, -80, 0],
            scale: [1, 1.2, 1],
          },
          transition: { duration: 0.6, ease: 'easeInOut' },
        };
      
      case 'fireAttack':
        setTimeout(() => setShowFireEffect(true), 300);
        setTimeout(() => setShowFireEffect(false), 800);
        return {
          animate: { 
            scale: [1, 1.3, 1.1, 1],
            rotate: isPlayer ? [0, -10, 10, 0] : [0, 10, -10, 0],
          },
          transition: { duration: 0.8, ease: 'easeInOut' },
        };
      
      case 'hurt':
        return {
          animate: { 
            x: isPlayer ? [-10, 10, -10, 10, 0] : [10, -10, 10, -10, 0],
            opacity: [1, 0.5, 1],
          },
          transition: { duration: 0.5 },
        };
      
      case 'death':
        return {
          animate: { 
            opacity: [1, 0.5, 0],
            scale: [1, 1.1, 0.8],
            rotate: isPlayer ? -90 : 90,
          },
          transition: { duration: 1.2, ease: 'easeOut' },
        };
      
      default: // idle
        return {
          animate: { 
            y: [0, -8, 0],
          },
          transition: { 
            duration: 2, 
            repeat: Infinity, 
            ease: 'easeInOut',
          },
        };
    }
  };
  
  useEffect(() => {
    if (animation !== 'idle' && animation !== 'death') {
      const timer = setTimeout(() => {
        if (onAnimationComplete) onAnimationComplete();
      }, animation === 'fireAttack' ? 800 : 600);
      return () => clearTimeout(timer);
    } else if (animation === 'death') {
      const timer = setTimeout(() => {
        if (onAnimationComplete) onAnimationComplete();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [animation, onAnimationComplete]);
  
  return (
    <div className="relative">
      {/* Dragon Body */}
      <motion.div
        className="relative"
        {...getAnimationProps()}
      >
        {/* Main dragon shape - simplified SVG-like shape */}
        <div className={`w-40 h-40 bg-gradient-to-br ${getDragonColor()} rounded-full relative shadow-2xl border-4 border-gray-800`}>
          {/* Dragon features */}
          
          {/* Eyes */}
          <div className={`absolute ${isPlayer ? 'right-8' : 'left-8'} top-12 w-6 h-6 bg-yellow-300 rounded-full border-2 border-black`}>
            <div className="absolute top-1 left-1 w-3 h-3 bg-black rounded-full" />
          </div>
          
          {/* Horns/Spikes */}
          <div className={`absolute ${isPlayer ? 'right-12' : 'left-12'} -top-4`}>
            <div className="w-0 h-0 border-l-8 border-r-8 border-b-16 border-l-transparent border-r-transparent border-b-gray-700" />
          </div>
          <div className={`absolute ${isPlayer ? 'right-6' : 'left-6'} -top-6`}>
            <div className="w-0 h-0 border-l-6 border-r-6 border-b-12 border-l-transparent border-r-transparent border-b-gray-700" />
          </div>
          
          {/* Wing */}
          <div className={`absolute ${isPlayer ? '-left-8' : '-right-8'} top-16 w-20 h-16 bg-gray-700 opacity-60 rounded-full transform ${isPlayer ? '-rotate-45' : 'rotate-45'}`} />
          
          {/* Tail */}
          <div className={`absolute ${isPlayer ? '-right-12' : '-left-12'} top-24 w-16 h-8 bg-gradient-to-r ${getDragonColor()} rounded-full transform ${isPlayer ? 'rotate-45' : '-rotate-45'}`} />
        </div>
        
        {/* Dragon Name */}
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
          <div className="bg-gray-800 px-3 py-1 rounded-full border-2 border-gray-600">
            <span className="text-white text-sm font-bold">{dragon.name}</span>
          </div>
        </div>
      </motion.div>
      
      {/* Fire Effect */}
      {showFireEffect && (
        <motion.div
          className={`absolute ${isPlayer ? 'right-0' : 'left-0'} top-1/2 -translate-y-1/2`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0], x: isPlayer ? [0, 100] : [0, -100] }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            {/* Fire particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 rounded-full"
                style={{
                  background: i % 2 === 0 ? '#ff6b00' : '#ffdd00',
                  top: Math.random() * 40 - 20,
                  left: Math.random() * 40 - 20,
                }}
                animate={{
                  scale: [0, 1.5, 0],
                  opacity: [1, 0.8, 0],
                }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
