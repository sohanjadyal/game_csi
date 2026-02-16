/**
 * CharacterSelection Component
 * Screen for selecting Viking trainer and dragon companion
 */

import { useState } from 'react';
import { DragonType, DRAGON_TEMPLATES } from '../types/Dragon';
import { motion } from 'motion/react';

interface CharacterSelectionProps {
  onStartGame: (trainerName: string, dragonName: string, dragonType: DragonType) => void;
}

export function CharacterSelection({ onStartGame }: CharacterSelectionProps) {
  const [trainerName, setTrainerName] = useState('');
  const [dragonName, setDragonName] = useState('');
  const [selectedDragonType, setSelectedDragonType] = useState<DragonType>('Deadly Nadder');
  
  const dragonTypes: DragonType[] = ['Deadly Nadder', 'Monstrous Nightmare', 'Gronckle', 'Hideous Zippleback'];
  
  const canStart = trainerName.trim().length > 0 && dragonName.trim().length > 0;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 via-blue-500 to-blue-900 flex items-center justify-center p-8">
      <motion.div
        className="bg-gray-900 rounded-2xl shadow-2xl p-8 max-w-2xl w-full border-4 border-yellow-600"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl font-bold text-center mb-4 text-yellow-400 drop-shadow-lg">
          How to Train Your Dragon
        </h1>
        <p className="text-center text-gray-300 mb-8 text-lg">
          Create your Viking trainer and choose your dragon companion
        </p>
        
        {/* Trainer Name */}
        <div className="mb-6">
          <label className="block text-white font-bold mb-2 text-lg">Viking Trainer Name</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-yellow-500 focus:outline-none text-lg"
            placeholder="Enter your name..."
            value={trainerName}
            onChange={(e) => setTrainerName(e.target.value)}
            maxLength={20}
          />
        </div>
        
        {/* Dragon Name */}
        <div className="mb-6">
          <label className="block text-white font-bold mb-2 text-lg">Dragon Name</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border-2 border-gray-700 focus:border-yellow-500 focus:outline-none text-lg"
            placeholder="Name your dragon..."
            value={dragonName}
            onChange={(e) => setDragonName(e.target.value)}
            maxLength={20}
          />
        </div>
        
        {/* Dragon Type Selection */}
        <div className="mb-8">
          <label className="block text-white font-bold mb-4 text-lg">Choose Dragon Type</label>
          <div className="grid grid-cols-2 gap-4">
            {dragonTypes.map((type) => {
              const template = DRAGON_TEMPLATES[type];
              const isSelected = selectedDragonType === type;
              
              return (
                <motion.button
                  key={type}
                  className={`p-4 rounded-xl border-4 transition-all ${
                    isSelected 
                      ? 'border-yellow-400 bg-gray-800 shadow-xl shadow-yellow-500/50' 
                      : 'border-gray-700 bg-gray-800 hover:border-gray-500'
                  }`}
                  onClick={() => setSelectedDragonType(type)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <h3 className="text-white font-bold mb-2">{type}</h3>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p>❤️ Health: {template.maxHealth}</p>
                    <p>🔥 Fire Power: {template.firePower}</p>
                    <p>⚡ Speed: {template.speed}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
        
        {/* Start Button */}
        <motion.button
          className={`w-full py-4 rounded-xl font-bold text-2xl transition-all shadow-lg ${
            canStart
              ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:from-yellow-400 hover:to-orange-400'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
          onClick={() => canStart && onStartGame(trainerName, dragonName, selectedDragonType)}
          disabled={!canStart}
          whileHover={canStart ? { scale: 1.05 } : {}}
          whileTap={canStart ? { scale: 0.95 } : {}}
        >
          Start Adventure
        </motion.button>
      </motion.div>
    </div>
  );
}
