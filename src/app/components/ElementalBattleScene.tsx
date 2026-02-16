/**
 * ElementalBattleScene Component
 * Enhanced battle with elemental effects and VFX
 */

import { useState, useEffect } from 'react';
import { Dragon } from '../types/Dragon';
import { BattleAction, BattlePhase } from '../types/Battle';
import { ElementType, ELEMENTS } from '../types/GameSystem';
import { DragonSprite } from './DragonSprite';
import { PixelHealthBar } from './PixelHealthBar';
import { BattleTextBox } from './BattleTextBox';
import { BattleMenu } from './BattleMenu';
import { DamagePopup } from './DamagePopup';
import { motion } from 'motion/react';

interface ElementalBattleSceneProps {
  playerDragon: Dragon;
  enemyDragon: Dragon;
  playerElement: ElementType;
  enemyElement: ElementType;
  isBoss?: boolean;
  bossPhase?: number;
  onBattleEnd: (victory: boolean, expGained: number) => void;
}

interface DamagePopupData {
  id: number;
  damage: number;
  x: number;
  y: number;
  isCritical: boolean;
}

export function ElementalBattleScene({ 
  playerDragon, 
  enemyDragon, 
  playerElement,
  enemyElement,
  isBoss = false,
  bossPhase = 1,
  onBattleEnd 
}: ElementalBattleSceneProps) {
  const [phase, setPhase] = useState<BattlePhase>('selection');
  const [playerAnim, setPlayerAnim] = useState<'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death'>('idle');
  const [enemyAnim, setEnemyAnim] = useState<'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death'>('idle');
  const [damagePopups, setDamagePopups] = useState<DamagePopupData[]>([]);
  const [popupCounter, setPopupCounter] = useState(0);
  const [battleMessage, setBattleMessage] = useState('');
  const [showMenu, setShowMenu] = useState(true);
  const [screenShake, setScreenShake] = useState(false);
  const [playerDefending, setPlayerDefending] = useState(false);
  const [enemyDefending, setEnemyDefending] = useState(false);
  const [showElementEffect, setShowElementEffect] = useState(false);
  const [effectType, setEffectType] = useState<'fire' | 'water' | 'grass' | 'rock' | 'dark' | 'psychic'>('fire');
  const [showSuperEffective, setShowSuperEffective] = useState(false);
  
  const playerElementInfo = ELEMENTS[playerElement];
  const enemyElementInfo = ELEMENTS[enemyElement];
  
  useEffect(() => {
    if (playerDragon.speed >= enemyDragon.speed) {
      setBattleMessage(isBoss ? `Boss ${enemyDragon.name} appears!` : `Wild ${enemyDragon.name} appeared!`);
      setTimeout(() => {
        setBattleMessage('What will your dragon do?');
      }, 2000);
    } else {
      setBattleMessage(isBoss ? `Boss ${enemyDragon.name} appears!` : `Wild ${enemyDragon.name} appeared!`);
      setTimeout(() => executeEnemyTurn(), 2000);
    }
  }, []);
  
  // Check type effectiveness
  const checkEffectiveness = (attackerElement: ElementType, defenderElement: ElementType): number => {
    const attacker = ELEMENTS[attackerElement];
    if (attacker.strongAgainst.includes(defenderElement)) return 1.5; // Super effective
    if (attacker.weakAgainst.includes(defenderElement)) return 0.5; // Not very effective
    return 1; // Normal
  };
  
  const handlePlayerAction = (action: BattleAction) => {
    if (phase !== 'selection') return;
    
    setPhase('animating');
    setShowMenu(false);
    
    if (action === 'defend') {
      setPlayerDefending(true);
      setBattleMessage(`${playerDragon.name} braced itself!`);
      setPlayerAnim('idle');
      
      setTimeout(() => {
        setPhase('enemyTurn');
        executeEnemyTurn();
      }, 1500);
      return;
    }
    
    setPlayerDefending(false);
    
    const actionMessage = action === 'attack' 
      ? `${playerDragon.name} used Claw Attack!`
      : `${playerDragon.name} used ${playerElementInfo.icon} Elemental Blast!`;
    setBattleMessage(actionMessage);
    
    const animation = action === 'attack' ? 'attack' : 'fireAttack';
    setPlayerAnim(animation);
    
    // Show element effect
    if (action === 'fireAttack') {
      setEffectType(playerElement.toLowerCase() as any);
      setShowElementEffect(true);
      setTimeout(() => setShowElementEffect(false), 800);
    }
    
    setTimeout(() => {
      let damage = action === 'attack' 
        ? playerDragon.basicAttack() 
        : playerDragon.fireAttack();
      
      // Apply type effectiveness
      const effectiveness = checkEffectiveness(playerElement, enemyElement);
      damage = Math.floor(damage * effectiveness);
      
      // Apply defense
      if (enemyDefending) {
        const defense = enemyDragon.defend();
        damage = Math.max(5, damage - defense);
        setEnemyDefending(false);
      }
      
      const actualDamage = enemyDragon.takeDamage(damage);
      const isCritical = effectiveness > 1 || damage > 40;
      
      showDamagePopup(actualDamage, 'enemy', isCritical);
      setEnemyAnim('hurt');
      
      if (isCritical || actualDamage > 30) {
        setScreenShake(true);
        setTimeout(() => setScreenShake(false), 300);
      }
      
      setTimeout(() => {
        if (effectiveness > 1) {
          setBattleMessage('It\'s super effective!');
          setShowSuperEffective(true);
          setTimeout(() => setShowSuperEffective(false), 1500);
        } else if (effectiveness < 1) {
          setBattleMessage('It\'s not very effective...');
        } else {
          setBattleMessage('The attack hit!');
        }
      }, 500);
      
      setTimeout(() => {
        setEnemyAnim('idle');
        
        if (!enemyDragon.isAlive()) {
          setEnemyAnim('death');
          setBattleMessage(isBoss ? `You defeated ${enemyDragon.name}!` : `Enemy ${enemyDragon.name} fainted!`);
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
      
    }, action === 'fireAttack' ? 400 : 300);
  };
  
  const executeEnemyTurn = () => {
    setTimeout(() => {
      const action: BattleAction = isBoss && bossPhase >= 2
        ? 'fireAttack' // Bosses use special attacks more
        : Math.random() > 0.7 ? 'fireAttack' : Math.random() > 0.5 ? 'attack' : 'defend';
      
      if (action === 'defend') {
        setEnemyDefending(true);
        setBattleMessage(`Enemy ${enemyDragon.name} is defending!`);
        
        setTimeout(() => {
          setPhase('selection');
          setBattleMessage('What will your dragon do?');
          setShowMenu(true);
        }, 1500);
        return;
      }
      
      setEnemyDefending(false);
      
      const actionMessage = action === 'attack'
        ? `Enemy ${enemyDragon.name} used Claw Attack!`
        : `Enemy ${enemyDragon.name} used ${enemyElementInfo.icon} Elemental Blast!`;
      setBattleMessage(actionMessage);
      
      const animation = action === 'attack' ? 'attack' : 'fireAttack';
      setEnemyAnim(animation);
      
      if (action === 'fireAttack') {
        setEffectType(enemyElement.toLowerCase() as any);
        setShowElementEffect(true);
        setTimeout(() => setShowElementEffect(false), 800);
      }
      
      setTimeout(() => {
        let damage = action === 'attack' 
          ? enemyDragon.basicAttack() 
          : enemyDragon.fireAttack();
        
        const effectiveness = checkEffectiveness(enemyElement, playerElement);
        damage = Math.floor(damage * effectiveness);
        
        if (playerDefending) {
          const defense = playerDragon.defend();
          damage = Math.max(5, damage - defense);
          setPlayerDefending(false);
        }
        
        const actualDamage = playerDragon.takeDamage(damage);
        const isCritical = effectiveness > 1 || damage > 40;
        
        showDamagePopup(actualDamage, 'player', isCritical);
        setPlayerAnim('hurt');
        
        if (isCritical || actualDamage > 30) {
          setScreenShake(true);
          setTimeout(() => setScreenShake(false), 300);
        }
        
        setTimeout(() => {
          if (effectiveness > 1) {
            setBattleMessage('It\'s super effective!');
          } else if (effectiveness < 1) {
            setBattleMessage('It\'s not very effective...');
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
            setBattleMessage('What will your dragon do?');
            setShowMenu(true);
          }
        }, 1500);
        
      }, action === 'fireAttack' ? 400 : 300);
      
    }, 1000);
  };
  
  const showDamagePopup = (damage: number, target: 'player' | 'enemy', isCritical: boolean) => {
    const x = target === 'player' ? window.innerWidth * 0.3 : window.innerWidth * 0.7;
    const y = target === 'player' ? window.innerHeight * 0.6 : window.innerHeight * 0.35;
    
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
  
  const getElementVFX = (type: string) => {
    switch (type) {
      case 'fire':
        return [...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-red-600"
            style={{
              left: '50%',
              top: '50%',
            }}
            initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 2, 0],
              x: (Math.random() - 0.5) * 200,
              y: (Math.random() - 0.5) * 200,
              opacity: [1, 0.8, 0],
            }}
            transition={{ duration: 0.8, delay: i * 0.05 }}
          />
        ));
      case 'water':
        return [...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-600"
            style={{
              left: '50%',
              top: '50%',
            }}
            initial={{ scale: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 1.5, 0],
              y: [-50, 50],
              x: (Math.random() - 0.5) * 100,
              opacity: [1, 0.6, 0],
            }}
            transition={{ duration: 0.7, delay: i * 0.06 }}
          />
        ));
      case 'grass':
        return [...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl"
            style={{
              left: '50%',
              top: '50%',
            }}
            initial={{ scale: 0, y: 0, opacity: 1 }}
            animate={{
              scale: [0, 1, 0.5],
              y: [0, -100, -150],
              x: (Math.random() - 0.5) * 80,
              opacity: [1, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 1, delay: i * 0.08 }}
          >
            🍃
          </motion.div>
        ));
      default:
        return null;
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-green-300 overflow-hidden relative">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-20 w-32 h-16 bg-white rounded-full opacity-70 blur-sm" />
        <div className="absolute top-20 right-32 w-40 h-20 bg-white rounded-full opacity-60 blur-sm" />
      </div>
      
      {isBoss && (
        <div className="absolute inset-0 bg-red-900/20" />
      )}
      
      <motion.div
        className="relative h-full min-h-screen"
        animate={screenShake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.3 }}
      >
        {/* Health Bars */}
        <PixelHealthBar
          name={enemyDragon.name}
          level={enemyDragon.level}
          currentHealth={enemyDragon.health}
          maxHealth={enemyDragon.maxHealth}
          isPlayer={false}
        />
        
        <PixelHealthBar
          name={playerDragon.name}
          level={playerDragon.level}
          currentHealth={playerDragon.health}
          maxHealth={playerDragon.maxHealth}
          isPlayer={true}
          experience={playerDragon.experience}
          expForNextLevel={playerDragon.getExpForNextLevel()}
        />
        
        {/* Battle Arena */}
        <div className="flex items-center justify-between px-20 pt-48 pb-48 min-h-screen">
          <div className="relative">
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-48 h-8 bg-black opacity-20 rounded-full blur-sm" />
            
            <DragonSprite
              dragon={playerDragon}
              animation={playerAnim}
              isPlayer={true}
              onAnimationComplete={() => setPlayerAnim('idle')}
            />
            
            {playerDefending && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.6 }}
              >
                <div className="text-6xl">🛡️</div>
              </motion.div>
            )}
          </div>
          
          <div className="relative">
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-48 h-8 bg-black opacity-20 rounded-full blur-sm" />
            
            <DragonSprite
              dragon={enemyDragon}
              animation={enemyAnim}
              isPlayer={false}
              onAnimationComplete={() => setEnemyAnim('idle')}
            />
            
            {enemyDefending && (
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.6 }}
              >
                <div className="text-6xl">🛡️</div>
              </motion.div>
            )}
          </div>
        </div>
        
        <BattleTextBox message={battleMessage} showCursor={phase === 'selection'} />
        <BattleMenu
          onAction={handlePlayerAction}
          disabled={phase !== 'selection'}
          showMenu={showMenu}
        />
        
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
        
        {showElementEffect && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {getElementVFX(effectType)}
          </div>
        )}
        
        {showSuperEffective && (
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-yellow-400 pointer-events-none"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5 }}
            style={{ textShadow: '0 0 20px #000, 0 0 40px #000' }}
          >
            SUPER EFFECTIVE!
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
