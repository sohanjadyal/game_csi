/**
 * WorldMap Component
 * Interactive world map with clickable zones
 */

import { motion } from 'motion/react';
import { WorldZone, ELEMENTS } from '../types/GameSystem';
import { Lock, Trophy, Sword, ShoppingBag, Users } from 'lucide-react';
import { Dragon } from '../types/Dragon';

interface WorldMapProps {
  zones: WorldZone[];
  playerDragons: Dragon[];
  gold: number;
  onZoneSelect: (zone: WorldZone) => void;
  onShopClick: () => void;
  onTeamClick: () => void;
}

export function WorldMap({ zones, playerDragons, gold, onZoneSelect, onShopClick, onTeamClick }: WorldMapProps) {
  const getZoneImage = (zoneId: string) => {
    switch (zoneId) {
      case 'forest': return 'url(https://images.unsplash.com/photo-1662118535698-40b06d9d2481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0aWNhbCUyMGZvcmVzdCUyMGZhbnRhc3l8ZW58MXx8fHwxNzcxMjQ0MTIzfDA&ixlib=rb-4.1.0&q=80&w=1080)';
      case 'volcano': return 'url(https://images.unsplash.com/photo-1623059570754-5462839e76a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2xjYW5vJTIwbGF2YSUyMGVydXB0aW9ufGVufDF8fHx8MTc3MTIzNzExM3ww&ixlib=rb-4.1.0&q=80&w=1080)';
      case 'lake': return 'url(https://images.unsplash.com/photo-1668784317773-4995105691ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlzdGFsJTIwY2xlYXIlMjBsYWtlJTIwd2F0ZXJ8ZW58MXx8fHwxNzcxMjQ0MTI0fDA&ixlib=rb-4.1.0&q=80&w=1080)';
      case 'mountain': return 'url(https://images.unsplash.com/photo-1767709879762-c7a6ce819aeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlcGljJTIwZmFudGFzeSUyMG1vdW50YWlucyUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzEyNDQxMjN8MA&ixlib=rb-4.1.0&q=80&w=1080)';
      case 'ruins': return 'url(https://images.unsplash.com/photo-1719968109598-7c3466966450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZmFudGFzeSUyMHJ1aW5zJTIwY2FzdGxlfGVufDF8fHx8MTc3MTI0NDEyNHww&ixlib=rb-4.1.0&q=80&w=1080)';
      default: return '';
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      {/* Header */}
      <div className="relative z-10 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center">
            {/* Title */}
            <div>
              <h1 
                className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                World Map
              </h1>
              <p className="text-gray-400 text-lg">Choose your destination</p>
            </div>
            
            {/* Stats */}
            <div className="flex gap-6">
              {/* Gold */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-yellow-500/30 rounded-xl px-6 py-3">
                <div className="text-yellow-400 text-sm mb-1">Gold</div>
                <div className="text-white text-2xl font-bold">🪙 {gold}</div>
              </div>
              
              {/* Team Size */}
              <div className="bg-black/50 backdrop-blur-sm border-2 border-purple-500/30 rounded-xl px-6 py-3">
                <div className="text-purple-400 text-sm mb-1">Dragons</div>
                <div className="text-white text-2xl font-bold">🐉 {playerDragons.length}/3</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Zone Grid */}
      <div className="relative z-10 max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {zones.map((zone, index) => {
            const element = ELEMENTS[zone.element];
            const isLocked = !zone.unlocked;
            
            return (
              <motion.div
                key={zone.id}
                className={`relative rounded-2xl overflow-hidden border-4 ${
                  isLocked 
                    ? 'border-gray-700 opacity-60' 
                    : zone.completed 
                    ? 'border-green-500' 
                    : 'border-gray-600 hover:border-yellow-500 cursor-pointer'
                } transition-all bg-black/80 backdrop-blur-sm`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => !isLocked && onZoneSelect(zone)}
                whileHover={!isLocked ? { scale: 1.05 } : {}}
              >
                {/* Background Image */}
                <div 
                  className="h-48 bg-cover bg-center relative"
                  style={{ backgroundImage: getZoneImage(zone.id) }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  {/* Element Badge */}
                  <div 
                    className="absolute top-4 right-4 px-3 py-2 rounded-full text-white font-bold text-sm"
                    style={{ backgroundColor: element.color }}
                  >
                    {element.icon} {zone.element}
                  </div>
                  
                  {/* Lock Icon */}
                  {isLocked && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Lock className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                  
                  {/* Completed Badge */}
                  {zone.completed && (
                    <div className="absolute top-4 left-4 bg-green-500 px-3 py-2 rounded-full text-white font-bold text-sm flex items-center gap-2">
                      <Trophy className="w-4 h-4" />
                      <span>Completed</span>
                    </div>
                  )}
                </div>
                
                {/* Zone Info */}
                <div className="p-6 space-y-3">
                  <h3 className="text-2xl font-bold text-white font-serif">{zone.name}</h3>
                  <p className="text-gray-400 text-sm">{zone.description}</p>
                  
                  {/* Rewards */}
                  {!isLocked && (
                    <div className="flex gap-4 text-sm">
                      <div className="flex items-center gap-1 text-yellow-400">
                        <span>🪙</span>
                        <span>{zone.rewards.gold}</span>
                      </div>
                      <div className="flex items-center gap-1 text-purple-400">
                        <span>⭐</span>
                        <span>{zone.rewards.exp} XP</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Boss indicator */}
                  {zone.bossName && !isLocked && (
                    <div className="bg-red-900/30 border border-red-500/30 rounded-lg px-3 py-2 text-red-400 text-sm font-bold flex items-center gap-2">
                      <Sword className="w-4 h-4" />
                      <span>Boss: {zone.bossName}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-6 justify-center">
          <motion.button
            className="bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 text-white font-bold text-xl px-8 py-4 rounded-xl flex items-center gap-3 shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onShopClick}
          >
            <ShoppingBag className="w-6 h-6" />
            <span>Visit Shop</span>
          </motion.button>
          
          <motion.button
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-bold text-xl px-8 py-4 rounded-xl flex items-center gap-3 shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onTeamClick}
          >
            <Users className="w-6 h-6" />
            <span>Manage Team</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
