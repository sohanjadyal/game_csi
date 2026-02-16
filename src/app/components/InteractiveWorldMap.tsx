/**
 * InteractiveWorldMap Component
 * Fantasy world map with player character movement and elemental auras
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WorldZone, ELEMENTS, ElementType } from '../types/GameSystem';
import { Lock, Trophy, ShoppingBag, Users, Sword } from 'lucide-react';
import { Dragon } from '../types/Dragon';

// Import assets
import fantasyMap from 'figma:asset/3848a6ffa6f480f55058b20bcfa2ea5c3811ec52.png';
import playerWalking from 'figma:asset/dae24796187f43ef86b645c200a76ad3dbda86f8.png';
import playerStanding from 'figma:asset/15fc97a8f0ed5e565a4df267f2f15ff594728301.png';
import shopAsset from 'figma:asset/d176dceef0a4f52201cdbea06000775ea60ca405.png';

interface WorldMapProps {
  zones: WorldZone[];
  playerDragons: Dragon[];
  gold: number;
  onZoneSelect: (zone: WorldZone) => void;
  onShopClick: () => void;
  onTeamClick: () => void;
}

// Region coordinates on the map (percentage-based for responsiveness)
const REGION_POSITIONS: Record<string, { x: number; y: number; mapX: number; mapY: number }> = {
  forest: { x: 72, y: 62, mapX: 72, mapY: 62 }, // Whispering Forest (green forest biome - bottom right)
  lake: { x: 18, y: 22, mapX: 18, mapY: 22 }, // Crystal Lake (snow biome - top left)
  volcano: { x: 82, y: 28, mapX: 82, mapY: 28 }, // Inferno Peaks (fire/mountain biome - top right)
  mountain: { x: 52, y: 18, mapX: 52, mapY: 18 }, // Stone Summit (northern central - snow meets fire)
  ruins: { x: 30, y: 68, mapX: 30, mapY: 68 }, // Shadow Ruins (desert/yellow region - bottom left)
};

// Castle shop position (center of map)
const CASTLE_POSITION = { x: 50, y: 50 };

interface RegionMarkerProps {
  zone: WorldZone;
  position: { x: number; y: number; mapX: number; mapY: number };
  isSelected: boolean;
  onClick: () => void;
  onHover: (zone: WorldZone | null) => void;
}

function RegionMarker({ zone, position, isSelected, onClick, onHover }: RegionMarkerProps) {
  const element = ELEMENTS[zone.element];
  const isLocked = !zone.unlocked;
  
  // Smart label positioning to prevent overlaps
  const getLabelPosition = () => {
    const { mapX, mapY } = position;
    
    // If region is in top half, place label below
    if (mapY < 40) {
      return { top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' };
    }
    // If region is in bottom half, place label above
    if (mapY > 60) {
      return { bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' };
    }
    // Middle regions - place to the side
    if (mapX < 50) {
      return { top: '50%', left: 'calc(100% + 8px)', transform: 'translateY(-50%)' };
    } else {
      return { top: '50%', right: 'calc(100% + 8px)', transform: 'translateY(-50%)' };
    }
  };
  
  const labelStyle = getLabelPosition();
  
  return (
    <motion.div
      className="absolute"
      style={{
        left: `${position.mapX}%`,
        top: `${position.mapY}%`,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isSelected ? 1.3 : 1,
        opacity: isLocked ? 0.4 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onMouseEnter={() => onHover(zone)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Locked overlay */}
      {isLocked && (
        <div className="absolute inset-0 w-20 h-20 md:w-24 md:h-24 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 bg-black/60 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-gray-700">
          <Lock className="w-8 h-8 md:w-10 md:h-10 text-gray-400" />
        </div>
      )}
      
      <motion.button
        className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full border-3 flex items-center justify-center transition-all ${
          isLocked 
            ? 'border-gray-600 bg-gray-800/80 cursor-not-allowed' 
            : zone.completed 
            ? 'border-yellow-400 bg-gradient-to-br from-yellow-500/80 to-orange-500/80' 
            : `border-white/50 bg-gradient-to-br`
        }`}
        style={{
          backgroundColor: !isLocked && !zone.completed ? `${element.color}cc` : undefined,
          boxShadow: isSelected ? `0 0 40px ${element.color}, 0 0 80px ${element.color}` : isLocked ? 'none' : `0 0 20px ${element.color}`,
        }}
        onClick={!isLocked ? onClick : undefined}
        whileHover={!isLocked ? { scale: 1.1 } : {}}
        whileTap={!isLocked ? { scale: 0.95 } : {}}
        animate={{
          boxShadow: isSelected 
            ? [`0 0 20px ${element.color}`, `0 0 40px ${element.color}`, `0 0 20px ${element.color}`]
            : undefined,
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Icon */}
        {isLocked ? (
          <div className="opacity-0"></div>
        ) : zone.completed ? (
          <Trophy className="w-5 h-5 md:w-6 md:h-6 text-white" />
        ) : (
          <span className="text-xl md:text-2xl">{element.icon}</span>
        )}
        
        {/* Pulsing ring for selected region */}
        {isSelected && !isLocked && (
          <motion.div
            className="absolute inset-0 rounded-full border-4"
            style={{ borderColor: element.color }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
        
        {/* Completed checkmark */}
        {zone.completed && (
          <div className="absolute -top-2 -right-2 bg-green-500 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white">
            <span className="text-white text-xs">✓</span>
          </div>
        )}
      </motion.button>
      
      {/* Region label - smart positioning */}
      <div 
        className="absolute whitespace-nowrap text-white font-bold text-xs md:text-sm text-center drop-shadow-lg px-2 md:px-3 py-1 md:py-1.5 rounded-lg"
        style={{ 
          textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
          backgroundColor: isSelected ? `${element.color}dd` : 'rgba(0,0,0,0.7)',
          ...labelStyle,
        }}
      >
        {zone.name}
      </div>
    </motion.div>
  );
}

interface PlayerCharacterProps {
  position: { x: number; y: number };
  element: ElementType;
  isMoving: boolean;
}

function PlayerCharacter({ position, element, isMoving }: PlayerCharacterProps) {
  const elementInfo = ELEMENTS[element];
  
  return (
    <motion.div
      className="absolute z-30 pointer-events-none"
      initial={{ x: `${position.x}%`, y: `${position.y}%` }}
      animate={{ 
        x: `${position.x}%`, 
        y: `${position.y}%`,
      }}
      transition={{ 
        type: 'spring',
        stiffness: 50,
        damping: 15,
        mass: 0.5,
      }}
      style={{
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Player sprite */}
      <div className="relative">
        <motion.img 
          src={isMoving ? playerWalking : playerStanding}
          alt="Player"
          className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-2xl"
          style={{
            imageRendering: 'pixelated',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))',
          }}
          animate={isMoving ? {
            y: [0, -4, 0],
          } : {}}
          transition={{
            duration: 0.3,
            repeat: isMoving ? Infinity : 0,
          }}
        />
        
        {/* Elemental Aura Effects */}
        <AnimatePresence>
          {element === 'Fire' && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0 left-1/2"
                  initial={{ scale: 0, x: '-50%', y: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1.5, 0],
                    y: [-20, -40, -60],
                    x: ['-50%', `${(Math.random() - 0.5) * 40}px`],
                    opacity: [1, 0.8, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                >
                  <div className="text-2xl">🔥</div>
                </motion.div>
              ))}
            </>
          )}
          
          {element === 'Water' && (
            <>
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0 left-1/2 w-2 h-2 bg-blue-400 rounded-full"
                  initial={{ scale: 0, x: '-50%', y: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1, 0.5],
                    y: [-10, -30, -50],
                    x: ['-50%', `${(Math.random() - 0.5) * 60}px`],
                    opacity: [1, 0.6, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                  style={{
                    boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
                  }}
                />
              ))}
            </>
          )}
          
          {element === 'Grass' && (
            <>
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0 left-1/2"
                  initial={{ scale: 0, x: '-50%', y: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1, 0.8],
                    y: [-15, -40, -70],
                    x: ['-50%', `${(Math.random() - 0.5) * 50}px`],
                    opacity: [1, 0.8, 0],
                    rotate: [0, Math.random() * 360],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                >
                  <div className="text-xl">🍃</div>
                </motion.div>
              ))}
            </>
          )}
          
          {element === 'Rock' && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0 left-1/2 w-3 h-3 bg-amber-700 rounded-sm"
                  initial={{ scale: 0, x: '-50%', y: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1.2, 0],
                    y: [-5, -20, -35],
                    x: ['-50%', `${(Math.random() - 0.5) * 40}px`],
                    opacity: [1, 0.7, 0],
                    rotate: [0, Math.random() * 180],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </>
          )}
          
          {element === 'Dark' && (
            <>
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0 left-1/2 w-4 h-4 bg-purple-900/60 rounded-full blur-sm"
                  initial={{ scale: 0, x: '-50%', y: 0, opacity: 0.8 }}
                  animate={{
                    scale: [0, 2, 1],
                    y: [-10, -25, -45],
                    x: ['-50%', `${(Math.random() - 0.5) * 70}px`],
                    opacity: [0.8, 0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.13,
                  }}
                  style={{
                    boxShadow: '0 0 15px rgba(147, 51, 234, 0.6)',
                  }}
                />
              ))}
            </>
          )}
          
          {element === 'Psychic' && (
            <>
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bottom-0 left-1/2"
                  initial={{ scale: 0, x: '-50%', y: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1.5, 0],
                    y: [-15, -35, -60],
                    x: ['-50%', `${Math.sin((i / 12) * Math.PI * 2) * 50}px`],
                    opacity: [1, 0.7, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.17,
                  }}
                >
                  <div className="text-lg">✨</div>
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>
        
        {/* Glowing aura ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: `0 0 30px ${elementInfo.color}, 0 0 60px ${elementInfo.color}`,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </div>
    </motion.div>
  );
}

export function InteractiveWorldMap({ zones, playerDragons, gold, onZoneSelect, onShopClick, onTeamClick }: WorldMapProps) {
  const [selectedZone, setSelectedZone] = useState<WorldZone | null>(null);
  const [hoveredZone, setHoveredZone] = useState<WorldZone | null>(null);
  const [playerPosition, setPlayerPosition] = useState({ x: 50, y: 90 }); // Bottom center - more visible
  const [playerElement, setPlayerElement] = useState<ElementType>('Grass');
  const [isMoving, setIsMoving] = useState(false);
  const [cameraOffset, setCameraOffset] = useState({ x: 0, y: 0 });
  
  const handleZoneClick = (zone: WorldZone) => {
    if (!zone.unlocked) return;
    
    setSelectedZone(zone);
    setIsMoving(true);
    
    // Move player to new region
    const newPosition = REGION_POSITIONS[zone.id];
    setPlayerPosition(newPosition);
    setPlayerElement(zone.element);
    
    // Camera pan effect (subtle)
    const offsetX = (50 - newPosition.x) * 0.1;
    const offsetY = (50 - newPosition.y) * 0.1;
    setCameraOffset({ x: offsetX, y: offsetY });
    
    // Stop moving animation after travel time
    setTimeout(() => {
      setIsMoving(false);
    }, 1000);
  };
  
  const handleStartBattle = () => {
    if (selectedZone) {
      onZoneSelect(selectedZone);
    }
  };
  
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Get click position relative to map container
    const mapContainer = e.currentTarget;
    const rect = mapContainer.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    // Move player to clicked position
    setPlayerPosition({ x, y });
    setIsMoving(true);
    
    // Determine element based on position (rough approximation)
    let newElement: ElementType = 'Grass';
    if (x < 30 && y < 30) newElement = 'Water'; // Top-left (Crystal Lake)
    else if (x > 75 && y < 35) newElement = 'Fire'; // Top-right (Inferno Peaks)
    else if (x > 65 && y > 55) newElement = 'Grass'; // Bottom-right (Whispering Forest)
    else if (x < 35 && y > 60) newElement = 'Dark'; // Bottom-left (Shadow Ruins)
    else if (x > 45 && x < 55 && y < 25) newElement = 'Rock'; // Top-center (Stone Summit)
    
    setPlayerElement(newElement);
    
    // Stop moving animation after travel time
    setTimeout(() => {
      setIsMoving(false);
    }, 1000);
  };
  
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900 overflow-hidden">
      {/* Animated background stars */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      {/* Header UI */}
      <div className="absolute top-0 left-0 right-0 z-40 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Title */}
            <div className="text-center">
              <h1 
                className="text-3xl md:text-5xl font-bold text-white mb-1 drop-shadow-2xl"
                style={{ 
                  fontFamily: 'Georgia, serif',
                  textShadow: '3px 3px 8px rgba(0,0,0,0.9), -1px -1px 3px rgba(0,0,0,0.8), 0 0 20px rgba(255,165,0,0.5)',
                  WebkitTextStroke: '1px rgba(255,140,0,0.6)',
                }}
              >
                🐉 Dragon Ascension
              </h1>
              <p 
                className="text-gray-100 text-sm md:text-lg font-semibold"
                style={{
                  textShadow: '2px 2px 6px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.8)',
                }}
              >
                Explore the Realm of Legends
              </p>
            </div>
            
            {/* Stats */}
            <div className="flex gap-2 md:gap-3 relative -left-4 md:-left-8">
              <div className="bg-black/60 backdrop-blur-md border-2 border-yellow-500/40 rounded-lg px-2 md:px-3 py-1 md:py-1.5">
                <div className="text-yellow-400 text-[10px] md:text-xs">Gold</div>
                <div className="text-white text-sm md:text-base font-bold">🪙 {gold}</div>
              </div>
              
              <div className="bg-black/60 backdrop-blur-md border-2 border-purple-500/40 rounded-lg px-2 md:px-3 py-1 md:py-1.5">
                <div className="text-purple-400 text-[10px] md:text-xs">Team</div>
                <div className="text-white text-sm md:text-base font-bold">🐉 {playerDragons.length}/3</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Main Map Container */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center p-4 md:p-8"
        animate={{ 
          x: cameraOffset.x,
          y: cameraOffset.y,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <div className="relative w-full h-full max-w-6xl max-h-[600px] md:max-h-[700px]">
          {/* Fantasy Map Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center rounded-3xl border-4 border-yellow-600/40 shadow-2xl cursor-pointer"
            style={{
              backgroundImage: `url(${fantasyMap})`,
              filter: 'brightness(0.85) contrast(1.1)',
            }}
            onClick={handleMapClick}
          >
            {/* Overlay gradient for better visibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 rounded-3xl pointer-events-none" />
            
            {/* Ambient Map Animations */}
            {/* Volcano smoke at Inferno Peaks (top right) */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={`smoke-${i}`}
                className="absolute w-12 h-12 bg-gray-600/30 rounded-full blur-xl pointer-events-none"
                style={{
                  left: '82%',
                  top: '28%',
                }}
                animate={{
                  y: [-20, -60, -100],
                  x: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 60],
                  opacity: [0.6, 0.3, 0],
                  scale: [0.5, 1, 1.5],
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 0.8,
                }}
              />
            ))}
            
            {/* Water shimmer at Crystal Lake (top left) */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`water-${i}`}
                className="absolute w-2 h-2 bg-blue-300/60 rounded-full blur-sm pointer-events-none"
                style={{
                  left: `${18 + (Math.random() - 0.5) * 8}%`,
                  top: `${22 + (Math.random() - 0.5) * 8}%`,
                }}
                animate={{
                  scale: [0.5, 1.5, 0.5],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2 + Math.random(),
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
            
            {/* Floating leaves at Whispering Forest (bottom right) */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`leaf-${i}`}
                className="absolute text-2xl pointer-events-none"
                style={{
                  left: `${72 + (Math.random() - 0.5) * 10}%`,
                  top: `${62 + (Math.random() - 0.5) * 10}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, (Math.random() - 0.5) * 20, 0],
                  rotate: [0, 360],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 5 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 0.7,
                }}
              >
                🍃
              </motion.div>
            ))}
            
            {/* Dark fog at Shadow Ruins (bottom left) */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={`fog-${i}`}
                className="absolute w-20 h-20 bg-purple-900/20 rounded-full blur-2xl pointer-events-none"
                style={{
                  left: '30%',
                  top: '68%',
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  x: [(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 80, (Math.random() - 0.5) * 40],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 6 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 1.5,
                }}
              />
            ))}
          </div>
          
          {/* Region Markers */}
          {zones.map((zone) => {
            const position = REGION_POSITIONS[zone.id];
            if (!position) return null;
            
            return (
              <RegionMarker
                key={zone.id}
                zone={zone}
                position={position}
                isSelected={selectedZone?.id === zone.id}
                onClick={() => handleZoneClick(zone)}
                onHover={setHoveredZone}
              />
            );
          })}
          
          {/* Player Character */}
          <PlayerCharacter
            position={playerPosition}
            element={playerElement}
            isMoving={isMoving}
          />
          
          {/* Central Castle Shop */}
          <motion.div
            className="absolute z-20"
            style={{
              left: `${CASTLE_POSITION.x}%`,
              top: `${CASTLE_POSITION.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          >
            <motion.button
              className="relative flex flex-col items-center justify-center"
              onClick={onShopClick}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Pixel art shop backpack */}
              <motion.img
                src={shopAsset}
                alt="Shop"
                className="w-20 h-20 md:w-28 md:h-28 object-contain drop-shadow-2xl"
                style={{
                  imageRendering: 'pixelated',
                  filter: 'drop-shadow(0 8px 16px rgba(234, 179, 8, 0.6))',
                }}
                animate={{
                  filter: [
                    'drop-shadow(0 8px 16px rgba(234, 179, 8, 0.6))',
                    'drop-shadow(0 8px 24px rgba(234, 179, 8, 0.9))',
                    'drop-shadow(0 8px 16px rgba(234, 179, 8, 0.6))',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              <div 
                className="text-white font-bold text-sm md:text-base text-center mt-1 px-3 py-1 rounded-lg bg-black/80 border-2 border-yellow-500/50"
                style={{
                  textShadow: '2px 2px 4px rgba(0,0,0,0.9)',
                }}
              >
                SHOP
              </div>
              
              {/* Sparkle particles around shop */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-yellow-300 rounded-full"
                  style={{
                    left: '50%',
                    top: '40%',
                  }}
                  animate={{
                    x: [0, Math.cos((i / 8) * Math.PI * 2) * 50, 0],
                    y: [0, Math.sin((i / 8) * Math.PI * 2) * 50, 0],
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.375,
                  }}
                />
              ))}
            </motion.button>
          </motion.div>
          
          {/* Tooltip on hover */}
          <AnimatePresence>
            {hoveredZone && hoveredZone.unlocked && (
              <motion.div
                className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-black/90 backdrop-blur-md border-2 rounded-xl p-4 min-w-[250px] md:min-w-[300px]"
                style={{ borderColor: ELEMENTS[hoveredZone.element].color }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold text-lg">{hoveredZone.name}</h3>
                    <span 
                      className="px-2 py-1 rounded-full text-white text-sm font-bold"
                      style={{ backgroundColor: ELEMENTS[hoveredZone.element].color }}
                    >
                      {ELEMENTS[hoveredZone.element].icon} {hoveredZone.element}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{hoveredZone.description}</p>
                  <div className="flex gap-4 text-sm pt-2 border-t border-gray-700">
                    <div className="flex items-center gap-1 text-yellow-400">
                      <span>🪙</span>
                      <span>{hoveredZone.rewards.gold} Gold</span>
                    </div>
                    <div className="flex items-center gap-1 text-purple-400">
                      <span>⭐</span>
                      <span>{hoveredZone.rewards.exp} XP</span>
                    </div>
                  </div>
                  {hoveredZone.bossName && (
                    <div className="flex items-center gap-2 bg-red-900/30 border border-red-500/30 rounded-lg px-3 py-2 text-red-400 text-sm font-bold">
                      <Sword className="w-4 h-4" />
                      <span>Boss: {hoveredZone.bossName}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      
      {/* Bottom Action Panel */}
      <div className="absolute bottom-0 left-0 right-0 z-40 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row gap-3 md:gap-6 justify-center items-center">
            {/* Start Battle Button (only when zone selected) */}
            <AnimatePresence>
              {selectedZone && selectedZone.unlocked && (
                <motion.button
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-3 md:py-4 rounded-xl flex items-center gap-3 shadow-2xl border-2 border-red-400/50"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStartBattle}
                >
                  <Sword className="w-5 h-5 md:w-6 md:h-6" />
                  <span>Start Battle</span>
                  <span className="text-2xl">{ELEMENTS[selectedZone.element].icon}</span>
                </motion.button>
              )}
            </AnimatePresence>
            
            {/* Team Button */}
            <motion.button
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-bold text-base md:text-xl px-6 md:px-8 py-3 md:py-4 rounded-xl flex items-center gap-3 shadow-xl border-2 border-purple-400/30"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onTeamClick}
            >
              <Users className="w-5 h-5 md:w-6 md:h-6" />
              <span>Team ({playerDragons.length})</span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}