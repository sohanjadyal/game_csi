/**
 * TeamManagement Component
 * Manage your dragon team
 */

import { motion } from 'motion/react';
import { Dragon } from '../types/Dragon';
import { ArrowLeft, Heart, Zap, Shield } from 'lucide-react';

interface TeamManagementProps {
  dragons: Dragon[];
  onBack: () => void;
}

export function TeamManagement({ dragons, onBack }: TeamManagementProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-indigo-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 
            className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Your Dragon Team
          </h1>
          <p className="text-gray-400 text-xl">
            {dragons.length}/3 Dragons
          </p>
        </div>
        
        {/* Dragon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {dragons.map((dragon, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl border-4 border-yellow-600 overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Dragon Visual */}
              <div className="bg-gradient-to-br from-purple-600 to-blue-600 h-48 flex items-center justify-center relative">
                <div className="text-8xl">🐉</div>
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-white font-bold">
                  Lv.{dragon.level}
                </div>
              </div>
              
              {/* Dragon Info */}
              <div className="p-6 space-y-4">
                <h3 className="text-3xl font-bold text-white text-center font-serif">
                  {dragon.name}
                </h3>
                
                <div className="text-sm text-gray-400 text-center">
                  {dragon.type}
                </div>
                
                {/* Stats */}
                <div className="space-y-3">
                  {/* HP */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-red-400">
                        <Heart className="w-4 h-4" />
                        <span className="text-sm">HP</span>
                      </div>
                      <span className="text-white text-sm">{dragon.health}/{dragon.maxHealth}</span>
                    </div>
                    <div className="bg-gray-700 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-red-500 h-full transition-all"
                        style={{ width: `${(dragon.health / dragon.maxHealth) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  {/* Fire Power */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-orange-400">
                      <Zap className="w-4 h-4" />
                      <span className="text-sm">Power</span>
                    </div>
                    <span className="text-white font-bold">{dragon.firePower}</span>
                  </div>
                  
                  {/* Speed */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-blue-400">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm">Speed</span>
                    </div>
                    <span className="text-white font-bold">{dragon.speed}</span>
                  </div>
                </div>
                
                {/* Experience */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>EXP</span>
                    <span>{dragon.experience}/{dragon.getExpForNextLevel()}</span>
                  </div>
                  <div className="bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full transition-all"
                      style={{ 
                        width: `${(dragon.experience / dragon.getExpForNextLevel()) * 100}%` 
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Empty Slots */}
          {[...Array(3 - dragons.length)].map((_, index) => (
            <motion.div
              key={`empty-${index}`}
              className="bg-gray-900/50 rounded-2xl border-4 border-dashed border-gray-700 h-96 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: (dragons.length + index) * 0.1 }}
            >
              <div className="text-center text-gray-600">
                <div className="text-6xl mb-4">🔒</div>
                <p className="text-lg">Empty Slot</p>
                <p className="text-sm">Unlock more dragons</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Back Button */}
        <div className="flex justify-center">
          <motion.button
            className="bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white font-bold text-xl px-8 py-4 rounded-xl flex items-center gap-3 shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
          >
            <ArrowLeft className="w-6 h-6" />
            <span>Back to Map</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
