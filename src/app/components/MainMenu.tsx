/**
 * MainMenu Component
 * Pixel art main menu with scroll-style buttons
 */

import { motion } from 'motion/react';
import scrollButtons from 'figma:asset/56881b1d8c375c5be22296d3013f6add8cbd34be.png';

interface MainMenuProps {
  onPlay: () => void;
  onSettings?: () => void;
  onStore?: () => void;
  onQuit?: () => void;
}

interface MenuButton {
  label: string;
  action: () => void;
  index: number;
}

export function MainMenu({ onPlay, onSettings, onStore, onQuit }: MainMenuProps) {
  const buttons: MenuButton[] = [
    { label: 'PLAY', action: onPlay, index: 0 },
    { label: 'SETTINGS', action: onSettings || (() => {}), index: 1 },
    { label: 'STORE', action: onStore || (() => {}), index: 2 },
    { label: 'QUIT', action: onQuit || (() => {}), index: 3 },
  ];

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden">
      {/* Animated stars background */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main menu container */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <h1
            className="text-6xl md:text-8xl font-bold text-white mb-4"
            style={{
              fontFamily: 'Georgia, serif',
              textShadow: '4px 4px 12px rgba(0,0,0,0.9), -2px -2px 4px rgba(0,0,0,0.8), 0 0 30px rgba(255,165,0,0.6)',
              WebkitTextStroke: '2px rgba(255,140,0,0.7)',
            }}
          >
            🐉 Dragon Ascension
          </h1>
          <p
            className="text-xl md:text-3xl text-yellow-300 font-bold"
            style={{
              textShadow: '3px 3px 8px rgba(0,0,0,0.9)',
            }}
          >
            Rise of Legends
          </p>
        </motion.div>

        {/* Menu buttons */}
        <div className="flex flex-col gap-6">
          {buttons.map((button, index) => (
            <motion.button
              key={button.label}
              className="relative"
              onClick={button.action}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
              whileHover={{ 
                scale: 1.05,
                filter: 'brightness(1.2) drop-shadow(0 0 20px rgba(255,200,100,0.8))',
              }}
              whileTap={{ scale: 0.95, filter: 'brightness(0.9)' }}
              style={{
                imageRendering: 'pixelated',
              }}
            >
              {/* Pixel art scroll button */}
              <div className="relative w-64 h-16 flex items-center justify-center">
                {/* Render individual scroll as sprite from sprite sheet */}
                <div
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${scrollButtons})`,
                    backgroundPosition: index < 2 ? `0 ${index * 50}%` : `100% ${(index - 2) * 50}%`,
                    backgroundSize: '200% 200%',
                    imageRendering: 'pixelated',
                  }}
                />
                
                {/* Text overlay */}
                <span
                  className="relative z-10 text-2xl font-bold pointer-events-none"
                  style={{
                    fontFamily: 'Georgia, serif',
                    color: '#5a3a2a',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                  }}
                >
                  {button.label}
                </span>
              </div>

              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                style={{
                  boxShadow: '0 0 30px rgba(255,200,100,0.6)',
                  opacity: 0,
                }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          ))}
        </div>

        {/* Floating dragons decoration */}
        <motion.div
          className="absolute -left-32 top-0 text-8xl opacity-30"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        >
          🐉
        </motion.div>
        <motion.div
          className="absolute -right-32 bottom-0 text-8xl opacity-30"
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: 2,
          }}
        >
          🐉
        </motion.div>
      </motion.div>
    </div>
  );
}
