/**
 * HealthBar Component
 * Displays dragon health with smooth transitions
 */

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface HealthBarProps {
  currentHealth: number;
  maxHealth: number;
  label: string;
  showValues?: boolean;
}

export function HealthBar({ currentHealth, maxHealth, label, showValues = true }: HealthBarProps) {
  const [displayHealth, setDisplayHealth] = useState(currentHealth);
  
  // Smooth health bar transition
  useEffect(() => {
    const duration = 500; // ms
    const steps = 20;
    const stepValue = (currentHealth - displayHealth) / steps;
    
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
  
  const percentage = Math.max(0, Math.min(100, (displayHealth / maxHealth) * 100));
  
  // Color based on health percentage
  const getHealthColor = () => {
    if (percentage > 60) return 'bg-green-500';
    if (percentage > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-bold text-white drop-shadow-lg">{label}</span>
        {showValues && (
          <span className="text-sm font-bold text-white drop-shadow-lg">
            {Math.floor(displayHealth)} / {maxHealth}
          </span>
        )}
      </div>
      
      <div className="relative h-6 bg-gray-800 rounded-full overflow-hidden border-2 border-gray-700 shadow-lg">
        <motion.div
          className={`h-full ${getHealthColor()} transition-colors duration-300`}
          initial={{ width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
        
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white to-transparent opacity-20" />
      </div>
    </div>
  );
}
