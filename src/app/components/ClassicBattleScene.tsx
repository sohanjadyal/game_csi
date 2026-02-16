/**
 * ClassicBattleScene Component
 * Redesigned battle interface with proper RPG layout and dragon artwork
 */

import { useState, useEffect } from 'react';
import { Dragon } from '../types/Dragon';
import { BattlePhase } from '../types/Battle';
import { ElementType, ELEMENTS } from '../types/GameSystem';
import { EnhancedDragonSprite } from './EnhancedDragonSprite';
import { PixelHealthBar } from './PixelHealthBar';
import { BattleDialogueBox } from './BattleDialogueBox';
import { MoveSelection, Move } from './MoveSelection';
import { DamagePopup } from './DamagePopup';
import { motion } from 'motion/react';
import battleBg from 'figma:asset/9bd7729139957dea18a2f60465687950952117f1.png';

interface ClassicBattleSceneProps {
  playerDragon: Dragon;
  enemyDragon: Dragon;
  playerElement: ElementType;
  enemyElement: ElementType;
  isBoss?: boolean;
  onBattleEnd: (victory: boolean, expGained: number) => void;
  playerTeam?: Dragon[];
  playerTeamElements?: ElementType[];
  onCaptureWildDragon?: (dragon: Dragon, element: ElementType) => void;
  onSwitchDragon?: (dragon: Dragon, element: ElementType) => void;
}

interface DamagePopupData {
  id: number;
  damage: number;
  x: number;
  y: number;
  isCritical: boolean;
}

type MenuState = 'main' | 'moves' | 'animating' | 'dragon';

export function ClassicBattleScene({ 
  playerDragon, 
  enemyDragon, 
  playerElement,
  enemyElement,
  isBoss = false,
  onBattleEnd,
  playerTeam,
  playerTeamElements,
  onCaptureWildDragon,
  onSwitchDragon
}: ClassicBattleSceneProps) {
  const [phase, setPhase] = useState<BattlePhase>('selection');
  const [menuState, setMenuState] = useState<MenuState>('main');
  const [playerAnim, setPlayerAnim] = useState<'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death'>('idle');
  const [enemyAnim, setEnemyAnim] = useState<'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death'>('idle');
  const [damagePopups, setDamagePopups] = useState<DamagePopupData[]>([]);
  const [popupCounter, setPopupCounter] = useState(0);
  const [battleMessage, setBattleMessage] = useState('');
  const [screenShake, setScreenShake] = useState(false);
  const [playerDefending, setPlayerDefending] = useState(false);
  const [enemyDefending, setEnemyDefending] = useState(false);
  const [showSuperEffective, setShowSuperEffective] = useState(false);
  const [showElementVFX, setShowElementVFX] = useState(false);
  const [vfxElement, setVfxElement] = useState<ElementType>('Fire');
  
  const playerElementInfo = ELEMENTS[playerElement];
  const enemyElementInfo = ELEMENTS[enemyElement];
  
  // Define player moves based on element
  const playerMoves: Move[] = [
    {
      name: playerElement === 'Fire' ? 'Flame Strike' : playerElement === 'Water' ? 'Aqua Bite' : 'Vine Whip',
      element: playerElement,
      power: 40,
      energyCost: 10,
      type: 'attack',
    },
    {
      name: playerElement === 'Fire' ? 'Fire Blast' : playerElement === 'Water' ? 'Water Pulse' : 'Solar Beam',
      element: playerElement,
      power: 65,
      energyCost: 20,
      type: 'special',
    },
    {
      name: 'Tail Whip',
      element: playerElement,
      power: 30,
      energyCost: 5,
      type: 'attack',
    },
    {
      name: playerElement === 'Fire' ? 'Inferno' : playerElement === 'Water' ? 'Hydro Cannon' : 'Leaf Storm',
      element: playerElement,
      power: 80,
      energyCost: 30,
      type: 'special',
    },
  ];
  
  useEffect(() => {
    if (playerDragon.speed >= enemyDragon.speed) {
      setBattleMessage(isBoss ? `Boss ${enemyDragon.name} appears!` : `A wild ${enemyDragon.name} appeared!`);
      setTimeout(() => {
        setBattleMessage(`What will ${playerDragon.name} do?`);
      }, 2000);
    } else {
      setBattleMessage(isBoss ? `Boss ${enemyDragon.name} appears!` : `A wild ${enemyDragon.name} appeared!`);
      setTimeout(() => executeEnemyTurn(), 2000);
    }
  }, []);
  
  const checkEffectiveness = (attackerElement: ElementType, defenderElement: ElementType): number => {
    const attacker = ELEMENTS[attackerElement];
    if (attacker.strongAgainst.includes(defenderElement)) return 1.5;
    if (attacker.weakAgainst.includes(defenderElement)) return 0.5;
    return 1;
  };
  
  const handleMainMenuAction = (action: 'attack' | 'defend' | 'run') => {
    if (phase !== 'selection') return;
    
    if (action === 'attack') {
      setMenuState('moves');
      return;
    }
    
    if (action === 'defend') {
      setPhase('animating');
      setPlayerDefending(true);
      setBattleMessage(`${playerDragon.name} braced itself!`);
      
      setTimeout(() => {
        setPhase('enemyTurn');
        executeEnemyTurn();
      }, 1500);
      return;
    }
    
    if (action === 'run') {
      setBattleMessage("Can't run from a trainer battle!");
      setTimeout(() => {
        setBattleMessage(`What will ${playerDragon.name} do?`);
      }, 1500);
    }
  };
  
  const handleMoveSelect = (move: Move) => {
    setPhase('animating');
    setMenuState('animating');
    setPlayerDefending(false);
    
    setBattleMessage(`${playerDragon.name} used ${move.name}!`);
    
    const animation = move.type === 'special' ? 'fireAttack' : 'attack';
    setPlayerAnim(animation);
    
    if (move.type === 'special') {
      setVfxElement(playerElement);
      setShowElementVFX(true);
      setTimeout(() => setShowElementVFX(false), 1000);
    }
    
    setTimeout(() => {
      let damage = move.power + Math.floor(Math.random() * 10);
      
      const effectiveness = checkEffectiveness(playerElement, enemyElement);
      damage = Math.floor(damage * effectiveness);
      
      if (enemyDefending) {
        const defense = enemyDragon.defend();
        damage = Math.max(5, damage - defense);
        setEnemyDefending(false);
      }
      
      const actualDamage = enemyDragon.takeDamage(damage);
      const isCritical = effectiveness > 1 || damage > 60;
      
      showDamagePopup(actualDamage, 'enemy', isCritical);
      setEnemyAnim('hurt');
      
      if (isCritical) {
        setScreenShake(true);
        setTimeout(() => setScreenShake(false), 300);
      }
      
      setTimeout(() => {
        if (effectiveness > 1) {
          setBattleMessage("It's super effective!");
          setShowSuperEffective(true);
          setTimeout(() => setShowSuperEffective(false), 1500);
        } else if (effectiveness < 1) {
          setBattleMessage("It's not very effective...");
        } else {
          setBattleMessage('The attack hit!');
        }
      }, 500);
      
      setTimeout(() => {
        setEnemyAnim('idle');
        
        if (!enemyDragon.isAlive()) {
          setEnemyAnim('death');
          setBattleMessage(`${enemyDragon.name} fainted!`);
          setTimeout(() => {
            setPhase('victory');
            const expGained = (isBoss ? 200 : 50) + enemyDragon.level * 10;
            onBattleEnd(true, expGained);
          }, 2000);
        } else {
          setPhase('enemyTurn');
          executeEnemyTurn();
        }
      }, 1500);
      
    }, animation === 'fireAttack' ? 400 : 300);
  };
  
  const executeEnemyTurn = () => {
    setTimeout(() => {
      const action: 'attack' | 'special' | 'defend' = 
        isBoss ? 'special' : Math.random() > 0.7 ? 'special' : Math.random() > 0.5 ? 'attack' : 'defend';
      
      if (action === 'defend') {
        setEnemyDefending(true);
        setBattleMessage(`${enemyDragon.name} is defending!`);
        
        setTimeout(() => {
          setPhase('selection');
          setMenuState('main');
          setBattleMessage(`What will ${playerDragon.name} do?`);
        }, 1500);
        return;
      }
      
      setEnemyDefending(false);
      
      const moveName = action === 'special' 
        ? `${enemyElementInfo.icon} Elemental Blast`
        : 'Claw Attack';
      
      setBattleMessage(`${enemyDragon.name} used ${moveName}!`);
      
      const animation = action === 'special' ? 'fireAttack' : 'attack';
      setEnemyAnim(animation);
      
      if (action === 'special') {
        setVfxElement(enemyElement);
        setShowElementVFX(true);
        setTimeout(() => setShowElementVFX(false), 1000);
      }
      
      setTimeout(() => {
        let damage = action === 'special' ? enemyDragon.fireAttack() : enemyDragon.basicAttack();
        
        const effectiveness = checkEffectiveness(enemyElement, playerElement);
        damage = Math.floor(damage * effectiveness);
        
        if (playerDefending) {
          const defense = playerDragon.defend();
          damage = Math.max(5, damage - defense);
          setPlayerDefending(false);
        }
        
        const actualDamage = playerDragon.takeDamage(damage);
        const isCritical = effectiveness > 1 || damage > 60;
        
        showDamagePopup(actualDamage, 'player', isCritical);
        setPlayerAnim('hurt');
        
        if (isCritical) {
          setScreenShake(true);
          setTimeout(() => setScreenShake(false), 300);
        }
        
        setTimeout(() => {
          if (effectiveness > 1) {
            setBattleMessage("It's super effective!");
          } else if (effectiveness < 1) {
            setBattleMessage("It's not very effective...");
          } else {
            setBattleMessage('The attack hit!');
          }
        }, 500);
        
        setTimeout(() => {
          setPlayerAnim('idle');
          
          if (!playerDragon.isAlive()) {
            setPlayerAnim('death');
            setBattleMessage(`${playerDragon.name} fainted!`);
            setTimeout(() => {
              setPhase('defeat');
              onBattleEnd(false, 0);
            }, 2000);
          } else {
            setPhase('selection');
            setMenuState('main');
            setBattleMessage(`What will ${playerDragon.name} do?`);
          }
        }, 1500);
        
      }, animation === 'fireAttack' ? 400 : 300);
      
    }, 1000);
  };
  
  const showDamagePopup = (damage: number, target: 'player' | 'enemy', isCritical: boolean) => {
    const x = target === 'player' ? window.innerWidth * 0.25 : window.innerWidth * 0.75;
    const y = target === 'player' ? window.innerHeight * 0.55 : window.innerHeight * 0.3;
    
    const newPopup: DamagePopupData = {
      id: popupCounter,
      damage,
      x,
      y,
      isCritical,
    };
    
    setDamagePopups(prev => [...prev, newPopup]);
    setPopupCounter(prev => prev + 1);
  };
  
  const removeDamagePopup = (id: number) => {
    setDamagePopups(prev => prev.filter(p => p.id !== id));
  };
  
  const getElementVFX = () => {
    const effectColor = ELEMENTS[vfxElement].color;
    const particles = [...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full"
        style={{
          width: '12px',
          height: '12px',
          backgroundColor: effectColor,
          left: '50%',
          top: '50%',
        }}
        initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
        animate={{
          scale: [0, 2, 0],
          x: (Math.random() - 0.5) * 300,
          y: (Math.random() - 0.5) * 300,
          opacity: [1, 0.8, 0],
        }}
        transition={{ duration: 1, delay: i * 0.03 }}
      />
    ));
    
    return <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">{particles}</div>;
  };
  
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Pixel Art Cave Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${battleBg})`,
          imageRendering: 'pixelated',
        }}
      />
      
      {/* Boss battle red tint overlay */}
      {isBoss && (
        <div className="absolute inset-0 bg-red-900/20" />
      )}
      
      <motion.div
        className="relative w-full h-full flex flex-col"
        animate={screenShake ? { x: [-15, 15, -15, 15, 0], y: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
      >
        {/* Health Bars - Classic Pokemon positioning */}
        {/* Enemy Health Bar - Top Right (above enemy dragon) */}
        <div className="absolute top-4 right-4 md:top-8 md:right-12 z-20">
          <PixelHealthBar
            name={enemyDragon.name}
            level={enemyDragon.level}
            currentHealth={enemyDragon.health}
            maxHealth={enemyDragon.maxHealth}
            isPlayer={false}
          />
        </div>
        
        {/* Player Health Bar - Bottom Left (above player dragon) */}
        <div className="absolute bottom-64 left-4 md:bottom-72 md:left-12 z-20">
          <PixelHealthBar
            name={playerDragon.name}
            level={playerDragon.level}
            currentHealth={playerDragon.health}
            maxHealth={playerDragon.maxHealth}
            isPlayer={true}
            experience={playerDragon.experience}
            expForNextLevel={playerDragon.getExpForNextLevel()}
          />
        </div>
        
        {/* Battle Arena - Dragons positioned responsively */}
        <div className="flex-1 relative">
          {/* Player Dragon - Bottom Left, Responsive sizing */}
          <div className="absolute bottom-16 left-4 md:bottom-20 md:left-12 scale-75 md:scale-100">
            <EnhancedDragonSprite
              dragon={playerDragon}
              element={playerElement}
              animation={playerAnim}
              isPlayer={true}
              onAnimationComplete={() => setPlayerAnim('idle')}
            />
            
            {playerDefending && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl md:text-7xl pointer-events-none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 0.8 }}
              >
                🛡️
              </motion.div>
            )}
          </div>
          
          {/* Enemy Dragon - Top Right, Responsive sizing */}
          <div className="absolute top-12 right-4 md:top-24 md:right-20 scale-50 md:scale-85">
            <EnhancedDragonSprite
              dragon={enemyDragon}
              element={enemyElement}
              animation={enemyAnim}
              isPlayer={false}
              onAnimationComplete={() => setEnemyAnim('idle')}
            />
            
            {enemyDefending && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl md:text-7xl pointer-events-none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 0.8 }}
              >
                🛡️
              </motion.div>
            )}
          </div>
        </div>
        
        {/* Battle UI Panel - Bottom - Fully Responsive */}
        <div className="w-full p-2 md:p-6 pb-safe">
          <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-2 md:gap-4">
            {/* Action Menu - Full width on mobile, left side on desktop */}
            <div className="w-full md:w-[28rem] md:ml-8 order-2 md:order-1">
              {menuState === 'main' && (
                <motion.div
                  className="bg-white border-4 md:border-8 border-gray-800 rounded-xl md:rounded-2xl p-2 md:p-4"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                >
                  <div className="grid grid-cols-2 gap-2 md:gap-3">
                    <button
                      className="bg-gradient-to-br from-red-500 to-red-600 hover:from-red-400 hover:to-red-500 text-white font-bold text-sm md:text-xl py-3 md:py-4 px-4 md:px-6 rounded-lg md:rounded-xl border-2 md:border-4 border-gray-900 active:scale-95 transition-all disabled:opacity-50"
                      onClick={() => handleMainMenuAction('attack')}
                      disabled={phase !== 'selection'}
                    >
                      FIGHT
                    </button>
                    
                    <button
                      className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-bold text-sm md:text-xl py-3 md:py-4 px-4 md:px-6 rounded-lg md:rounded-xl border-2 md:border-4 border-gray-900 transition-all opacity-50 cursor-not-allowed"
                      disabled
                    >
                      BAG
                    </button>
                    
                    <button
                      className={`bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-400 hover:to-purple-500 text-white font-bold text-sm md:text-xl py-3 md:py-4 px-4 md:px-6 rounded-lg md:rounded-xl border-2 md:border-4 border-gray-900 active:scale-95 transition-all ${(!playerTeam || playerTeam.length <= 1) ? 'opacity-50 cursor-not-allowed' : ''}`}
                      onClick={() => playerTeam && playerTeam.length > 1 && setMenuState('dragon')}
                      disabled={phase !== 'selection' || !playerTeam || playerTeam.length <= 1}
                    >
                      DRAGON
                    </button>
                    
                    <button
                      className="bg-gradient-to-br from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-white font-bold text-sm md:text-xl py-3 md:py-4 px-4 md:px-6 rounded-lg md:rounded-xl border-2 md:border-4 border-gray-900 active:scale-95 transition-all disabled:opacity-50"
                      onClick={() => handleMainMenuAction('run')}
                      disabled={phase !== 'selection'}
                    >
                      RUN
                    </button>
                  </div>
                </motion.div>
              )}
              
              {menuState === 'moves' && (
                <motion.div
                  className="bg-white border-4 md:border-8 border-gray-800 rounded-xl md:rounded-2xl p-2 md:p-4"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                >
                  <MoveSelection
                    moves={playerMoves}
                    onMoveSelect={handleMoveSelect}
                    disabled={phase !== 'selection'}
                  />
                  
                  <button
                    className="mt-2 md:mt-3 w-full bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 px-4 rounded-lg border-2 border-gray-700 transition-all text-sm md:text-base"
                    onClick={() => setMenuState('main')}
                  >
                    ← Back
                  </button>
                </motion.div>
              )}
              
              {menuState === 'dragon' && playerTeam && (
                <motion.div
                  className="bg-white border-4 md:border-8 border-gray-800 rounded-xl md:rounded-2xl p-2 md:p-4 max-h-64 md:max-h-96 overflow-y-auto"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                >
                  <h3 className="text-base md:text-xl font-bold mb-2 md:mb-3 text-center">Switch Dragon</h3>
                  <div className="space-y-2">
                    {playerTeam.map((dragon, index) => {
                      const isActive = index === 0;
                      const element = playerTeamElements ? playerTeamElements[index] : null;
                      const elementInfo = element ? ELEMENTS[element] : null;
                      
                      return (
                        <button
                          key={index}
                          className={`w-full p-2 md:p-3 rounded-lg border-2 md:border-4 transition-all text-left ${
                            isActive 
                              ? 'border-yellow-500 bg-yellow-50 cursor-not-allowed' 
                              : dragon.isAlive()
                              ? 'border-gray-700 bg-white hover:bg-gray-50 active:scale-95'
                              : 'border-red-500 bg-red-50 opacity-50 cursor-not-allowed'
                          }`}
                          onClick={() => {
                            if (!isActive && dragon.isAlive() && onSwitchDragon) {
                              onSwitchDragon(dragon, element);
                              setMenuState('main');
                              setPhase('enemyTurn');
                              setBattleMessage(`Go, ${dragon.name}!`);
                              setTimeout(() => executeEnemyTurn(), 1000);
                            }
                          }}
                          disabled={isActive || !dragon.isAlive()}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-1 md:gap-2">
                                <span className="font-bold text-sm md:text-lg">{dragon.name}</span>
                                {elementInfo && (
                                  <span className="text-xs md:text-sm">{elementInfo.icon}</span>
                                )}
                                {isActive && (
                                  <span className="text-[10px] md:text-xs bg-yellow-500 text-white px-1 md:px-2 py-0.5 md:py-1 rounded-full">ACTIVE</span>
                                )}
                                {!dragon.isAlive() && (
                                  <span className="text-[10px] md:text-xs bg-red-500 text-white px-1 md:px-2 py-0.5 md:py-1 rounded-full">FAINTED</span>
                                )}
                              </div>
                              <div className="text-xs md:text-sm text-gray-600 mt-1">
                                Lv. {dragon.level} • HP: {dragon.health}/{dragon.maxHealth}
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5 md:h-2 mt-1">
                                <div 
                                  className={`h-1.5 md:h-2 rounded-full transition-all ${
                                    dragon.health > dragon.maxHealth * 0.5 ? 'bg-green-500' :
                                    dragon.health > dragon.maxHealth * 0.2 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${(dragon.health / dragon.maxHealth) * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  
                  <button
                    className="mt-2 md:mt-3 w-full bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold py-2 px-4 rounded-lg border-2 border-gray-700 transition-all text-sm md:text-base"
                    onClick={() => setMenuState('main')}
                  >
                    ← Back
                  </button>
                </motion.div>
              )}
            </div>
            
            {/* Dialogue Box - Full width on mobile, right side on desktop */}
            {/* Only show when main menu is active or during animations to avoid blocking view */}
            {(menuState === 'main' || menuState === 'animating') && (
              <div className="w-full md:flex-1 md:max-w-2xl order-1 md:order-2">
                <BattleDialogueBox
                  message={battleMessage}
                  dragonName={playerDragon.name}
                  showCursor={phase === 'selection' && menuState === 'main'}
                />
              </div>
            )}
          </div>
        </div>
        
        {/* Damage Popups */}
        {damagePopups.map(popup => (
          <DamagePopup
            key={popup.id}
            damage={popup.damage}
            x={popup.x}
            y={popup.y}
            isCritical={popup.isCritical}
            onComplete={() => removeDamagePopup(popup.id)}
          />
        ))}
        
        {/* Element VFX */}
        {showElementVFX && getElementVFX()}
        
        {/* Super Effective Text - Responsive sizing */}
        {showSuperEffective && (
          <motion.div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50"
            initial={{ scale: 0, opacity: 0, rotate: -10 }}
            animate={{ scale: [0, 1.3, 1], opacity: [0, 1, 0], rotate: [- 10, 5, 0] }}
            transition={{ duration: 1.5 }}
          >
            <div 
              className="text-3xl md:text-7xl font-black text-yellow-400 px-4 md:px-8 py-2 md:py-4 rounded-xl md:rounded-2xl"
              style={{
                textShadow: '2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000',
                WebkitTextStroke: '2px black',
              }}
            >
              SUPER EFFECTIVE!
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}