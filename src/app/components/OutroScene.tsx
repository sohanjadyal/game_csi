/**
 * OutroScene Component
 * Cinematic ending after defeating The Red Death
 */

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface OutroSceneProps {
  playerName: string;
  dragonName: string;
  onContinue: () => void;
}

export function OutroScene({ playerName, dragonName, onContinue }: OutroSceneProps) {
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);
  
  useEffect(() => {
    const timer1 = setTimeout(() => setShowText(true), 2000);
    const timer2 = setTimeout(() => setShowButton(true), 5000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);
  
  return (
    <motion.div
      className="min-h-screen bg-gradient-to-b from-orange-400 via-pink-500 to-purple-900 flex items-center justify-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      {/* Sunset Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1661362758906-3a85700516c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBza3klMjBjbG91ZHN8ZW58MXx8fHwxNzcxMjEzNTc2fDA&ixlib=rb-4.1.0&q=80&w=1080)',
        }}
      />
      
      {/* Flying silhouette */}
      <motion.div
        className="absolute"
        initial={{ x: -200, y: 300 }}
        animate={{ x: window.innerWidth + 200, y: 200 }}
        transition={{ duration: 15, ease: 'linear', repeat: Infinity }}
      >
        <div className="text-9xl opacity-80">🐉</div>
      </motion.div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.5 }}
        >
          <h1 
            className="text-7xl font-bold text-white mb-8"
            style={{
              fontFamily: 'Georgia, serif',
              textShadow: '0 0 30px rgba(0,0,0,0.8), 0 0 60px rgba(0,0,0,0.5)',
            }}
          >
            Victory
          </h1>
          
          <p className="text-2xl text-white/90 mb-12">
            {playerName} and {dragonName} have defeated The Red Death.
          </p>
        </motion.div>
        
        {showText && (
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
          >
            <p 
              className="text-4xl text-white leading-relaxed"
              style={{
                fontFamily: 'Georgia, serif',
                textShadow: '0 0 20px rgba(0,0,0,0.8)',
              }}
            >
              "This is not the end.
            </p>
            <p 
              className="text-4xl text-white leading-relaxed"
              style={{
                fontFamily: 'Georgia, serif',
                textShadow: '0 0 20px rgba(0,0,0,0.8)',
              }}
            >
              It is only the beginning."
            </p>
          </motion.div>
        )}
        
        {showButton && (
          <motion.button
            className="mt-16 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-2xl font-bold px-12 py-4 rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
            onClick={onContinue}
          >
            Continue Adventure
          </motion.button>
        )}
      </div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
              y: [0, -50],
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
