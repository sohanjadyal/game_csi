/**
 * PixelHealthBar Component
 * Retro RPG health bar with pixel art assets
 */

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import healthBarAsset from 'figma:asset/b6c9a77faf0e050433d892a326e65e7ec9d96a3d.png';
import xpBarAsset from 'figma:asset/a8930f7be9e36ea19712119d79f4863503c21611.png';

interface PixelHealthBarProps {
  name: string;
  level: number;
  currentHealth: number;
  maxHealth: number;
  isPlayer: boolean;
  experience?: number;
  expForNextLevel?: number;
}

export function PixelHealthBar({ 
  name, 
  level, 
  currentHealth, 
  maxHealth, 
  isPlayer,
  experience = 0,
  expForNextLevel = 100,
}: PixelHealthBarProps) {
  const [displayHealth, setDisplayHealth] = useState(currentHealth);
  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState(false);
  
  // Smooth health transition
  useEffect(() => {
    const duration = 500;
    const steps = 30;
    const stepValue = (currentHealth - displayHealth) / steps;
    
    // Trigger flash effect when taking damage
    if (currentHealth < displayHealth) {
      setFlash(true);
      setTimeout(() => setFlash(false), 200);
    }
    
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayHealth(currentHealth);
        clearInterval(interval);
      } else {
        setDisplayHealth(prev => prev + stepValue);
      }
    }, duration / steps);
    
    return () => clearInterval(interval);
  }, [currentHealth]);
  
  const healthPercentage = Math.max(0, (displayHealth / maxHealth) * 100);
  const expPercentage = (experience / expForNextLevel) * 100;
  
  // Shake when HP is very low
  useEffect(() => {
    if (healthPercentage > 0 && healthPercentage <= 20 && !shake) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  }, [healthPercentage]);
  
  // Determine which sprite frame to use based on health percentage (0-5 from full to empty)
  const getSpriteFrame = (percentage: number): number => {
    if (percentage >= 90) return 0; // Full
    if (percentage >= 70) return 1;
    if (percentage >= 50) return 2;
    if (percentage >= 30) return 3;
    if (percentage >= 10) return 4;
    return 5; // Empty
  };
  
  const healthFrame = getSpriteFrame(healthPercentage);
  const xpFrame = getSpriteFrame(expPercentage);
  
  return (
    <motion.div 
      className="relative z-30"
      animate={shake ? {
        x: [0, -3, 3, -3, 3, 0],
        y: [0, 3, -3, 3, -3, 0],
      } : {}}
      transition={{ duration: 0.5 }}
    >
      {/* Name and Level badge */}
      <div className="mb-2 flex items-center justify-between px-2">
        <span 
          className="text-white font-bold text-xl text-center"
          style={{
            fontFamily: 'Georgia, serif',
            textShadow: '2px 2px 4px rgba(0,0,0,0.9), -1px -1px 2px rgba(0,0,0,0.8)',
          }}
        >
          {name}
        </span>
        <span 
          className="text-yellow-300 font-bold text-lg"
          style={{
            fontFamily: 'Georgia, serif',
            textShadow: '2px 2px 4px rgba(0,0,0,0.9)',
          }}
        >
          Lv {level}
        </span>
      </div>

      {/* Health Bar */}
      <motion.div
        className="relative"
        animate={flash ? {
          filter: ['brightness(2)', 'brightness(1)'],
        } : {}}
        transition={{ duration: 0.2 }}
      >
        {/* Red/Pink gradient health bar container */}
        <div className="relative w-72 h-12 flex items-center">
          {/* Circular icon badge on the left */}
          <div 
            className="absolute left-0 z-10 w-12 h-12 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              border: '3px solid #000',
              boxShadow: '0 4px 8px rgba(0,0,0,0.8), inset 0 2px 4px rgba(255,255,255,0.3)',
            }}
          >
            <span className="text-2xl">❤️</span>
          </div>
          
          {/* Health bar background */}
          <div 
            className="absolute left-8 w-64 h-10 rounded-r-lg"
            style={{
              background: 'linear-gradient(135deg, #374151 0%, #1f2937 100%)',
              border: '3px solid #000',
              borderLeft: 'none',
              boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.8)',
            }}
          >
            {/* Health bar fill - Red/Pink gradient */}
            <motion.div
              className="h-full rounded-r-lg relative overflow-hidden"
              style={{
                width: `${healthPercentage}%`,
                background: healthPercentage > 50 
                  ? 'linear-gradient(135deg, #f87171 0%, #ef4444 50%, #dc2626 100%)'
                  : healthPercentage > 20
                  ? 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)'
                  : 'linear-gradient(135deg, #f87171 0%, #dc2626 50%, #991b1b 100%)',
                boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.4)',
                transition: 'width 0.5s ease-out',
              }}
              initial={{ width: 0 }}
              animate={{ width: `${healthPercentage}%` }}
            >
              {/* Shine effect */}
              <div 
                className="absolute top-0 left-0 right-0 h-1/3 rounded-r-lg opacity-50"
                style={{
                  background: 'linear-gradient(to bottom, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)',
                }}
              />
            </motion.div>
            
            {/* Yellow tip accent */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-2"
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
              }}
            />
          </div>
          
          {/* HP text overlay */}
          <div 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white font-bold text-sm tabular-nums z-20"
            style={{
              fontFamily: 'monospace',
              textShadow: '2px 2px 3px rgba(0,0,0,0.9), -1px -1px 2px rgba(0,0,0,0.8)',
            }}
          >
            {Math.floor(displayHealth)}/{maxHealth}
          </div>
        </div>
      </motion.div>
      
      {/* Experience Bar (Player only) */}
      {isPlayer && (
        <motion.div
          className="relative mt-2"
          animate={expPercentage >= 100 ? {
            filter: ['brightness(1)', 'brightness(2)', 'brightness(1)'],
          } : {}}
          transition={{ duration: 0.5, repeat: expPercentage >= 100 ? 3 : 0 }}
        >
          <img
            src={xpBarAsset}
            alt="XP Bar"
            className="w-72 h-auto object-contain"
            style={{
              imageRendering: 'pixelated',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8))',
              clipPath: `inset(${xpFrame * (100/6)}% 0 ${100 - (xpFrame + 1) * (100/6)}% 0)`,
            }}
          />
          
          {/* Level up glow effect */}
          {expPercentage >= 100 && (
            <motion.div
              className="absolute inset-0"
              animate={{
                boxShadow: [
                  '0 0 0px rgba(34, 197, 94, 0)',
                  '0 0 30px rgba(34, 197, 94, 0.8)',
                  '0 0 0px rgba(34, 197, 94, 0)',
                ],
              }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </motion.div>
      )}
      
      {/* Low HP warning effect */}
      {healthPercentage > 0 && healthPercentage <= 20 && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          <div className="absolute inset-0 bg-red-600/40 rounded-lg blur-sm" />
        </motion.div>
      )}
    </motion.div>
  );
}