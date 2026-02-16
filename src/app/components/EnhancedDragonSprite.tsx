/**
 * EnhancedDragonSprite Component
 * Proper dragon artwork with element-based styling and idle animations
 */

import { motion } from 'motion/react';
import { Dragon, AnimationState } from '../types/Dragon';
import { ElementType, ELEMENTS } from '../types/GameSystem';
import { useEffect } from 'react';

// Import new pixel art dragons
import fireDragon from 'figma:asset/f8522f478f08b52e972ff6f25878ecc96d04edd7.png';
import waterDragon from 'figma:asset/2c1eec3b92b14b4677fa2a8fba65180e59257aa2.png';
import grassDragon from 'figma:asset/2c1eec3b92b14b4677fa2a8fba65180e59257aa2.png';
import rockDragon from 'figma:asset/50b11f6e8afb150001c250ef4d6222e40bec28c8.png';
import darkDragon from 'figma:asset/e5429cb42cfc642d4218f4b509b2f7f4664441bb.png';
import psychicDragon from 'figma:asset/e5429cb42cfc642d4218f4b509b2f7f4664441bb.png';

interface EnhancedDragonSpriteProps {
  dragon: Dragon;
  element: ElementType;
  animation: AnimationState;
  isPlayer: boolean;
  onAnimationComplete?: () => void;
}

export function EnhancedDragonSprite({ 
  dragon, 
  element,
  animation, 
  isPlayer, 
  onAnimationComplete 
}: EnhancedDragonSpriteProps) {
  const elementInfo = ELEMENTS[element];
  
  // Get dragon image based on element
  const getDragonImage = () => {
    switch (element) {
      case 'Fire':
        return fireDragon;
      case 'Water':
        return waterDragon;
      case 'Grass':
        return grassDragon;
      case 'Rock':
        return rockDragon;
      case 'Dark':
        return darkDragon;
      case 'Psychic':
        return psychicDragon;
      default:
        return fireDragon;
    }
  };
  
  // Get dragon visual style based on element
  const getDragonStyle = () => {
    switch (element) {
      case 'Fire':
        return {
          gradient: 'from-red-600 via-orange-500 to-yellow-500',
          glow: 'shadow-red-500/50',
          particles: '🔥',
          auraColor: '#ff6b00',
        };
      case 'Water':
        return {
          gradient: 'from-blue-600 via-cyan-500 to-blue-400',
          glow: 'shadow-blue-500/50',
          particles: '💧',
          auraColor: '#1ca7ec',
        };
      case 'Grass':
        return {
          gradient: 'from-green-600 via-lime-500 to-green-400',
          glow: 'shadow-green-500/50',
          particles: '🍃',
          auraColor: '#3cb043',
        };
      case 'Rock':
        return {
          gradient: 'from-stone-600 via-amber-700 to-stone-500',
          glow: 'shadow-stone-500/50',
          particles: '🪨',
          auraColor: '#8b6f47',
        };
      case 'Dark':
        return {
          gradient: 'from-purple-900 via-indigo-800 to-black',
          glow: 'shadow-purple-500/50',
          particles: '🌑',
          auraColor: '#2b2b2b',
        };
      case 'Psychic':
        return {
          gradient: 'from-purple-600 via-pink-500 to-purple-400',
          glow: 'shadow-purple-500/50',
          particles: '✨',
          auraColor: '#9b59b6',
        };
      default:
        return {
          gradient: 'from-gray-600 to-gray-400',
          glow: 'shadow-gray-500/50',
          particles: '⭐',
          auraColor: '#666666',
        };
    }
  };
  
  const style = getDragonStyle();
  const dragonImage = getDragonImage();
  
  // Animation variants
  const getAnimationProps = () => {
    switch (animation) {
      case 'attack':
        return {
          animate: { 
            x: isPlayer ? [0, 80, 0] : [0, -80, 0],
            y: isPlayer ? [0, -20, 0] : [0, 15, 0],
            scale: [1, 1.15, 1],
            rotate: isPlayer ? [0, 8, 0] : [0, -8, 0],
          },
          transition: { duration: 0.6, ease: 'easeInOut' },
        };
      
      case 'fireAttack':
        return {
          animate: { 
            scale: [1, 1.25, 1.15, 1],
            rotate: isPlayer ? [0, -12, 8, -5, 0] : [0, 12, -8, 5, 0],
            y: [0, -15, -10, 0],
            skewY: isPlayer ? [0, -3, 2, 0] : [0, 3, -2, 0],
          },
          transition: { duration: 0.8, ease: 'easeInOut' },
        };
      
      case 'hurt':
        return {
          animate: { 
            x: isPlayer ? [-12, 12, -10, 10, -8, 8, 0] : [12, -12, 10, -10, 8, -8, 0],
            rotate: isPlayer ? [5, -5, 4, -4, 0] : [-5, 5, -4, 4, 0],
            opacity: [1, 0.4, 1, 0.5, 1],
          },
          transition: { duration: 0.6 },
        };
      
      case 'death':
        return {
          animate: { 
            opacity: [1, 0.8, 0.5, 0.2, 0],
            scale: [1, 0.98, 0.9, 0.8, 0.6],
            y: [0, 5, 15, 25, 40],
            rotate: isPlayer ? [0, -5, -10, -15, -20] : [0, 5, 10, 15, 20],
          },
          transition: { duration: 1.5, ease: 'easeOut' },
        };
      
      default: // idle
        return {
          animate: { 
            y: [0, -10, 0],
            scale: [1, 1.03, 1],
            rotate: [0, 2, 0, -2, 0],
          },
          transition: { 
            duration: 3, 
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
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [animation, onAnimationComplete]);
  
  return (
    <div className="relative">
      <motion.div
        className="relative"
        {...getAnimationProps()}
      >
        {/* Dragon pixel art */}
        <div className="relative">
          {/* Glow/Aura effect */}
          <motion.div
            className="absolute inset-0 rounded-full blur-3xl opacity-40"
            style={{ backgroundColor: style.auraColor }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          
          {/* Actual dragon image */}
          <div 
            className={`relative ${isPlayer ? '' : 'scale-x-[-1]'}`}
            style={{
              filter: `drop-shadow(0 15px 40px ${style.auraColor}99)`,
            }}
          >
            <img
              src={dragonImage}
              alt={`${element} Dragon`}
              className="w-64 h-64 object-contain"
              style={{
                imageRendering: 'auto',
                filter: 'brightness(1.05) contrast(1.05)',
              }}
            />
          </div>
          
          {/* Element particles floating around */}
          {animation === 'idle' && (
            <>
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl"
                  style={{
                    left: `${30 + i * 25}%`,
                    top: `${20 + i * 20}%`,
                  }}
                  animate={{
                    y: [0, -15, 0],
                    x: [0, (i - 1) * 5, 0],
                    opacity: [0.3, 0.7, 0.3],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  {style.particles}
                </motion.div>
              ))}
            </>
          )}
        </div>
        
        {/* Platform shadow */}
        <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-56 h-8 bg-black opacity-20 rounded-full blur-lg" />
      </motion.div>
    </div>
  );
}