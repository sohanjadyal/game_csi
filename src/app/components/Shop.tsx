/**
 * Shop Component
 * Fantasy-themed village shop for items and upgrades
 */

import { motion } from 'motion/react';
import { useState } from 'react';
import { ShopItem, SHOP_ITEMS } from '../types/GameSystem';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

interface ShopProps {
  gold: number;
  onPurchase: (item: ShopItem) => void;
  onBack: () => void;
}

export function Shop({ gold, onPurchase, onBack }: ShopProps) {
  const [selectedItem, setSelectedItem] = useState<ShopItem | null>(null);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  
  const handlePurchase = (item: ShopItem) => {
    if (gold >= item.price) {
      onPurchase(item);
      setPurchaseSuccess(true);
      setTimeout(() => setPurchaseSuccess(false), 2000);
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'potion': return 'from-green-600 to-green-700';
      case 'equipment': return 'from-blue-600 to-blue-700';
      case 'boost': return 'from-purple-600 to-purple-700';
      default: return 'from-gray-600 to-gray-700';
    }
  };
  
  return (
    <div 
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1719620130908-63ea56345922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMGZhbnRhc3klMjB2aWxsYWdlfGVufDF8fHx8MTc3MTI0NDEyNHww&ixlib=rb-4.1.0&q=80&w=1080)',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10 min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 
                className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Dragon's Haven Shop
              </h1>
              <p className="text-gray-300 text-xl italic">
                "Quality goods for legendary trainers"
              </p>
            </div>
            
            {/* Gold Display */}
            <div className="bg-black/70 backdrop-blur-sm border-4 border-yellow-500 rounded-2xl px-8 py-4">
              <div className="text-yellow-400 text-sm mb-1 text-center">Your Gold</div>
              <div className="text-white text-4xl font-bold text-center">🪙 {gold}</div>
            </div>
          </div>
          
          {/* Shop Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {SHOP_ITEMS.map((item, index) => {
              const canAfford = gold >= item.price;
              
              return (
                <motion.div
                  key={item.id}
                  className={`bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl border-4 overflow-hidden ${
                    canAfford ? 'border-yellow-600 hover:border-yellow-400' : 'border-gray-700 opacity-60'
                  } transition-all cursor-pointer`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={canAfford ? { scale: 1.05 } : {}}
                  onClick={() => setSelectedItem(item)}
                >
                  {/* Item Header */}
                  <div className={`bg-gradient-to-r ${getCategoryColor(item.category)} p-4 flex items-center justify-between`}>
                    <div className="text-6xl">{item.icon}</div>
                    <div className="text-right">
                      <div className="text-white/70 text-xs uppercase tracking-wide">{item.category}</div>
                      <div className="text-white text-2xl font-bold">🪙 {item.price}</div>
                    </div>
                  </div>
                  
                  {/* Item Details */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-2xl font-bold text-white">{item.name}</h3>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                    
                    {/* Buy Button */}
                    <button
                      className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                        canAfford
                          ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600'
                          : 'bg-gray-700 cursor-not-allowed'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        canAfford && handlePurchase(item);
                      }}
                      disabled={!canAfford}
                    >
                      {canAfford ? 'Purchase' : 'Not Enough Gold'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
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
      
      {/* Purchase Success Animation */}
      {purchaseSuccess && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="bg-green-500 text-white text-3xl font-bold px-12 py-6 rounded-2xl shadow-2xl">
            ✓ Purchase Successful!
          </div>
        </motion.div>
      )}
    </div>
  );
}
