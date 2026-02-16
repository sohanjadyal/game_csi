/**
 * StarterSelection Component
 * Choose your starter dragon with full details
 */

import { motion } from 'motion/react';
import { useState } from 'react';
import { StarterDragon, STARTER_DRAGONS, ELEMENTS } from '../types/GameSystem';
import { Flame, Droplet, Leaf, Sparkles } from 'lucide-react';

// Import new pixel art dragons
import fireDragon from 'figma:asset/f8522f478f08b52e972ff6f25878ecc96d04edd7.png';
import waterDragon from 'figma:asset/c17846178aaa9d184f48d8ee4c65f7ef028a5960.png';
import grassDragon from 'figma:asset/2c1eec3b92b14b4677fa2a8fba65180e59257aa2.png';
import vikingVillage from 'figma:asset/6efabe1f2a13dd95843b23ff4abe0e24e99e2456.png';

interface StarterSelectionProps {
  onSelect: (playerName: string, starter: StarterDragon) => void;
}

export function StarterSelection({ onSelect }: StarterSelectionProps) {
  const [playerName, setPlayerName] = useState('');
  const [selectedStarter, setSelectedStarter] = useState<StarterDragon | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  
  const getElementIcon = (element: string) => {
    switch (element) {
      case 'Fire': return <Flame className="w-8 h-8" />;
      case 'Water': return <Droplet className="w-8 h-8" />;
      case 'Grass': return <Leaf className="w-8 h-8" />;
      default: return <Sparkles className="w-8 h-8" />;
    }
  };
  
  const getDragonImage = (element: string) => {
    switch (element) {
      case 'Fire': return fireDragon;
      case 'Water': return waterDragon;
      case 'Grass': return grassDragon;
      default: return fireDragon;
    }
  };
  
  const handleSelect = (starter: StarterDragon) => {
    setSelectedStarter(starter);
    setShowConfirm(true);
  };
  
  const handleConfirm = () => {
    if (playerName.trim() && selectedStarter) {
      onSelect(playerName, selectedStarter);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Animated background with Viking Village */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${vikingVillage})`,
            opacity: 0.85,
          }}
        />
      </div>
      
      <motion.div
        className="relative z-10 max-w-7xl w-full"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Title */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1 
            className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 mb-4"
            style={{
              fontFamily: 'Georgia, serif',
              textShadow: '0 0 30px rgba(255,255,255,0.3)',
            }}
          >
            Dragon Ascension
          </h1>
          <p className="text-2xl text-white/80">Rise of Legends</p>
        </motion.div>
        
        {/* Player Name Input */}
        {!showConfirm && (
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <label className="block text-white text-xl mb-4 font-serif">
              What is your name, Dragon Trainer?
            </label>
            <input
              type="text"
              className="bg-black/50 border-2 border-yellow-500/50 rounded-xl px-6 py-4 text-white text-2xl text-center w-96 focus:border-yellow-500 focus:outline-none backdrop-blur-sm"
              placeholder="Enter your name..."
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              maxLength={20}
              autoFocus
            />
          </motion.div>
        )}
        
        {/* Instruction */}
        {!showConfirm && playerName.trim() && (
          <motion.p
            className="text-center text-white text-xl mb-8 font-serif"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Choose your dragon companion wisely...
          </motion.p>
        )}
        
        {/* Starter Dragon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {STARTER_DRAGONS.map((starter, index) => {
            const element = ELEMENTS[starter.element];
            const isSelected = selectedStarter?.name === starter.name;
            const dragonImage = getDragonImage(starter.element);
            
            return (
              <motion.div
                key={starter.name}
                className={`relative bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl overflow-hidden border-4 cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-yellow-400 shadow-2xl shadow-yellow-500/50 scale-105' 
                    : 'border-gray-700 hover:border-gray-500 hover:scale-102'
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                onClick={() => playerName.trim() && handleSelect(starter)}
              >
                {/* Element Badge */}
                <div 
                  className="absolute top-4 right-4 px-4 py-2 rounded-full text-white font-bold text-sm flex items-center gap-2 z-10"
                  style={{ backgroundColor: element.color }}
                >
                  <span>{element.icon}</span>
                  <span>{starter.element}</span>
                </div>
                
                {/* Dragon Visual - Now with pixel art */}
                <div 
                  className="relative h-72 flex items-center justify-center p-8"
                  style={{
                    background: `radial-gradient(circle, ${element.color}33, ${element.color}11)`,
                  }}
                >
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <img
                      src={dragonImage}
                      alt={starter.name}
                      className="w-56 h-56 object-contain"
                      style={{
                        imageRendering: 'auto',
                        filter: `drop-shadow(0 10px 30px ${element.color}99)`,
                      }}
                    />
                  </motion.div>
                  
                  {/* Floating element particles */}
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-3xl"
                      style={{
                        left: `${15 + i * 18}%`,
                        top: `${30 + (i % 2) * 40}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 2 + i * 0.3,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    >
                      {element.icon}
                    </motion.div>
                  ))}
                </div>
                
                {/* Dragon Info */}
                <div className="p-6 space-y-4">
                  <h3 className="text-3xl font-bold text-white text-center font-serif">
                    {starter.name}
                  </h3>
                  
                  <p className="text-gray-300 text-sm text-center italic">
                    {starter.lore}
                  </p>
                  
                  {/* Stats */}
                  <div className="bg-black/30 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">HP:</span>
                      <span className="text-white font-bold">{starter.stats.maxHealth}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Power:</span>
                      <span className="text-white font-bold">{starter.stats.firePower}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Speed:</span>
                      <span className="text-white font-bold">{starter.stats.speed}</span>
                    </div>
                  </div>
                  
                  {/* Type advantages */}
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-green-400">✓ Strong vs:</span>
                      <span className="text-white">{element.strongAgainst.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-400">✗ Weak vs:</span>
                      <span className="text-white">{element.weakAgainst.join(', ')}</span>
                    </div>
                  </div>
                  
                  {/* Passive Ability */}
                  <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-3">
                    <p className="text-purple-300 text-xs font-bold mb-1">PASSIVE:</p>
                    <p className="text-white text-sm">{starter.passive}</p>
                  </div>
                </div>
                
                {/* Glow effect when selected */}
                {isSelected && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at center, transparent 40%, ${element.color}33)`,
                    }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
        
        {/* Confirm Button */}
        {showConfirm && selectedStarter && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button
              className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-2xl font-bold px-12 py-4 rounded-xl hover:from-yellow-400 hover:to-orange-400 transition-all shadow-2xl hover:scale-105"
              onClick={handleConfirm}
            >
              Begin Your Journey
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}