/**
 * VictoryDefeatScreen Component
 * Shows results after battle ends with pixel art banners
 */

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import bannerAssets from 'figma:asset/c81aa7359152ca65b5a55e6d237bc772c6b692a6.png';

interface VictoryDefeatScreenProps {
  victory: boolean;
  expGained: number;
  leveledUp: boolean;
  newLevel?: number;
  onContinue: () => void;
  goldGained?: number;
}

export function VictoryDefeatScreen({ 
  victory, 
  expGained, 
  leveledUp, 
  newLevel,
  onContinue,
  goldGained = 0,
}: VictoryDefeatScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 bg-black flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="relative flex flex-col items-center gap-8"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
      >
        {/* Pixel art banner */}
        <motion.div
          className="relative"
          initial={{ scale: 0.5, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            delay: 0.3, 
            type: 'spring', 
            stiffness: 300, 
            damping: 10,
            bounce: 0.6,
          }}
        >
          <img
            src={bannerAssets}
            alt={victory ? 'Victory' : 'Defeat'}
            className="w-96 h-auto object-contain"
            style={{
              imageRendering: 'pixelated',
              filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.8))',
              clipPath: victory ? 'inset(0 0 50% 0)' : 'inset(50% 0 0 0)',
            }}
          />
          
          {/* Sparkle particles for victory */}
          {victory && (
            <>
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-300 rounded-full"
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{
                    x: [0, (Math.random() - 0.5) * 200],
                    y: [0, (Math.random() - 0.5) * 200],
                    opacity: [1, 0],
                    scale: [1, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    delay: 0.5 + Math.random() * 0.5,
                  }}
                />
              ))}
            </>
          )}
        </motion.div>

        {/* Rewards section */}
        <motion.div
          className="bg-black/80 backdrop-blur-md rounded-2xl border-4 border-yellow-600/60 p-8 min-w-[400px]"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
        >
          <div className="space-y-4">
            {victory && (
              <>
                {/* Experience gained */}
                <motion.div
                  className="flex items-center justify-between text-white text-xl"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-3xl">⭐</span>
                    <span className="font-bold">Experience:</span>
                  </span>
                  <span className="text-green-400 font-bold text-2xl">+{expGained}</span>
                </motion.div>

                {/* Gold gained */}
                {goldGained > 0 && (
                  <motion.div
                    className="flex items-center justify-between text-white text-xl"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-3xl">🪙</span>
                      <span className="font-bold">Gold:</span>
                    </span>
                    <span className="text-yellow-400 font-bold text-2xl">+{goldGained}</span>
                  </motion.div>
                )}

                {/* Level up notification */}
                {leveledUp && (
                  <motion.div
                    className="bg-gradient-to-r from-green-600 to-green-500 rounded-xl p-4 mt-4"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ delay: 1, duration: 0.5 }}
                  >
                    <p className="text-2xl font-bold text-white text-center">
                      ⭐ LEVEL UP! ⭐
                    </p>
                    <p className="text-xl text-white text-center mt-1">
                      Now Level {newLevel}!
                    </p>
                  </motion.div>
                )}
              </>
            )}

            {/* Defeat message */}
            {!victory && (
              <motion.p
                className="text-gray-300 text-xl text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Your dragon fought bravely but was defeated...
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Continue button (scroll style) */}
        <motion.button
          className="relative group"
          onClick={onContinue}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="bg-gradient-to-r from-yellow-700 to-yellow-600 px-12 py-4 rounded-2xl border-4 border-yellow-500/60 shadow-2xl">
            <div className="flex items-center gap-3">
              <span
                className="text-2xl font-bold text-white"
                style={{
                  fontFamily: 'Georgia, serif',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                }}
              >
                CONTINUE
              </span>
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
          </div>
          
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl"
            style={{
              boxShadow: '0 0 40px rgba(234, 179, 8, 0.6)',
              opacity: 0,
            }}
            whileHover={{ opacity: 1 }}
          />
        </motion.button>
      </motion.div>

      {/* Screen shake effect on defeat */}
      {!victory && (
        <motion.div
          className="fixed inset-0 pointer-events-none"
          animate={{
            x: [0, -5, 5, -5, 5, 0],
            y: [0, 5, -5, 5, -5, 0],
          }}
          transition={{
            duration: 0.5,
            delay: 0.3,
          }}
        />
      )}
    </motion.div>
  );
}