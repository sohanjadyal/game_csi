/**
 * IntroScene Component
 * Cinematic opening sequence with narration
 */

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import dragonBackground from 'figma:asset/7adeb02683b3136f1eb1747f5192d11cc2851f64.png';

interface IntroSceneProps {
  onComplete: () => void;
}

export function IntroScene({ onComplete }: IntroSceneProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [showSkip, setShowSkip] = useState(true);
  
  const narrationTexts = [
    'Every legend begins from nothing.',
    'Some are born powerful.',
    'Others must rise.',
  ];
  
  useEffect(() => {
    if (textIndex < narrationTexts.length) {
      const timer = setTimeout(() => {
        setTextIndex(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [textIndex]);
  
  return (
    <motion.div
      className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${dragonBackground})`,
          imageRendering: 'auto',
        }}
      />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black" />
      
      {/* Narration text */}
      <div className="relative z-10 max-w-4xl px-8">
        {narrationTexts.map((text, index) => (
          index <= textIndex && (
            <motion.h1
              key={index}
              className="text-white text-5xl md:text-7xl font-serif text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: index === textIndex ? 1 : 0.3, y: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{
                textShadow: '0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(255,255,255,0.3)',
                fontFamily: 'Georgia, serif',
              }}
            >
              {text}
            </motion.h1>
          )
        ))}
      </div>
      
      {/* Skip button */}
      {showSkip && (
        <motion.button
          className="absolute bottom-8 right-8 text-white text-sm px-6 py-3 border-2 border-white/50 rounded-lg hover:bg-white/10 transition-colors"
          onClick={onComplete}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Skip Intro
        </motion.button>
      )}
      
      {/* Particle effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-orange-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}