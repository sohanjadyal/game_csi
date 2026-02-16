/**
 * BattleScene Component
 * Pokemon-style turn-based battle scene
 */

import { useState, useEffect } from 'react';
import { Dragon } from '../types/Dragon';
import { BattleAction, BattlePhase } from '../types/Battle';
import { DragonSprite } from './DragonSprite';
import { PixelHealthBar } from './PixelHealthBar';
import { BattleTextBox } from './BattleTextBox';
import { BattleMenu } from './BattleMenu';
import { DamagePopup } from './DamagePopup';
import { motion } from 'motion/react';

interface BattleSceneProps {
  playerDragon: Dragon;
  enemyDragon: Dragon;
  onBattleEnd: (victory: boolean, expGained: number) => void;
}

interface DamagePopupData {
  id: number;
  damage: number;
  x: number;
  y: number;
  isCritical: boolean;
}

export function BattleScene({ playerDragon, enemyDragon, onBattleEnd }: BattleSceneProps) {
  const [phase, setPhase] = useState<BattlePhase>('selection');
  const [currentTurn, setCurrentTurn] = useState<'player' | 'enemy'>('player');
  const [playerAnim, setPlayerAnim] = useState<'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death'>('idle');
  const [enemyAnim, setEnemyAnim] = useState<'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death'>('idle');
  const [damagePopups, setDamagePopups] = useState<DamagePopupData[]>([]);
  const [popupCounter, setPopupCounter] = useState(0);
  const [battleMessage, setBattleMessage] = useState('What will your dragon do?');
  const [showMenu, setShowMenu] = useState(true);
  const [screenShake, setScreenShake] = useState(false);
  const [playerDefending, setPlayerDefending] = useState(false);
  const [enemyDefending, setEnemyDefending] = useState(false);
  
  // Determine first turn based on speed
  useEffect(() => {
    if (playerDragon.speed >= enemyDragon.speed) {
      setCurrentTurn('player');
      setBattleMessage(`A wild ${enemyDragon.name} appeared!`);
      setTimeout(() => {
        setBattleMessage('What will your dragon do?');
      }, 2000);
    } else {
      setCurrentTurn('enemy');
      setBattleMessage(`A wild ${enemyDragon.name} appeared!`);
      setTimeout(() => executeEnemyTurn(), 2000);
    }
  }, []);
  
  // Handle player action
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
    
    // Reset defending state
    setPlayerDefending(false);
    
    // Set message based on action
    const actionMessage = action === 'attack' 
      ? `${playerDragon.name} used Claw Attack!`
      : `${playerDragon.name} used Fire Blast!`;
    setBattleMessage(actionMessage);
    
    // Determine animation
    const animation = action === 'attack' ? 'attack' : 'fireAttack';
    setPlayerAnim(animation);
    
    // Calculate damage
    setTimeout(() => {
      let damage = action === 'attack' 
        ? playerDragon.basicAttack() 
        : playerDragon.fireAttack();
      
      // Apply defense reduction
      if (enemyDefending) {
        const defense = enemyDragon.defend();
        damage = Math.max(5, damage - defense);
        setEnemyDefending(false);
      }
      
      const actualDamage = enemyDragon.takeDamage(damage);
      const isCritical = damage > (action === 'attack' ? 25 : 50);
      
      // Show damage popup
      showDamagePopup(actualDamage, 'enemy', isCritical);
      
      // Trigger hurt animation
      setEnemyAnim('hurt');
      
      // Screen shake for big hits
      if (isCritical || actualDamage > 30) {
        setScreenShake(true);
        setTimeout(() => setScreenShake(false), 300);
      }
      
      // Show effectiveness message
      setTimeout(() => {
        if (isCritical) {
          setBattleMessage('A critical hit!');
        } else {
          setBattleMessage('The attack hit!');
        }
      }, 500);
      
      // Check if enemy is defeated
      setTimeout(() => {
        setEnemyAnim('idle');
        
        if (!enemyDragon.isAlive()) {
          setEnemyAnim('death');
          setBattleMessage(`Enemy ${enemyDragon.name} fainted!`);
          setTimeout(() => {
            setPhase('victory');
            const expGained = 50 + enemyDragon.level * 10;
            onBattleEnd(true, expGained);
          }, 2000);
        } else {
          setPhase('enemyTurn');
          executeEnemyTurn();
        }
      }, 1500);
      
    }, action === 'fireAttack' ? 400 : 300);
  };
  
  // Execute enemy turn
  const executeEnemyTurn = () => {
    setTimeout(() => {
      // Simple AI
      const action: BattleAction = Math.random() > 0.7 ? 'fireAttack' : Math.random() > 0.5 ? 'attack' : 'defend';
      
      if (action === 'defend') {
        setEnemyDefending(true);
        setBattleMessage(`Enemy ${enemyDragon.name} is defending!`);
        
        setTimeout(() => {
          setPhase('selection');
          setCurrentTurn('player');
          setBattleMessage('What will your dragon do?');
          setShowMenu(true);
        }, 1500);
        return;
      }
      
      setEnemyDefending(false);
      
      const actionMessage = action === 'attack'
        ? `Enemy ${enemyDragon.name} used Claw Attack!`
        : `Enemy ${enemyDragon.name} used Fire Blast!`;
      setBattleMessage(actionMessage);
      
      const animation = action === 'attack' ? 'attack' : 'fireAttack';
      setEnemyAnim(animation);
      
      setTimeout(() => {
        let damage = action === 'attack' 
          ? enemyDragon.basicAttack() 
          : enemyDragon.fireAttack();
        
        // Apply defense reduction
        if (playerDefending) {
          const defense = playerDragon.defend();
          damage = Math.max(5, damage - defense);
          setPlayerDefending(false);
        }
        
        const actualDamage = playerDragon.takeDamage(damage);
        const isCritical = damage > (action === 'attack' ? 25 : 50);
        
        showDamagePopup(actualDamage, 'player', isCritical);
        setPlayerAnim('hurt');
        
        if (isCritical || actualDamage > 30) {
          setScreenShake(true);
          setTimeout(() => setScreenShake(false), 300);
        }
        
        setTimeout(() => {
          if (isCritical) {
            setBattleMessage('A critical hit!');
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
            setCurrentTurn('player');
            setBattleMessage('What will your dragon do?');
            setShowMenu(true);
          }
        }, 1500);
        
      }, action === 'fireAttack' ? 400 : 300);
      
    }, 1000);
  };
  
  // Show damage popup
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
  
  // Remove damage popup
  const removeDamagePopup = (id: number) => {
    setDamagePopups(prev => prev.filter(p => p.id !== id));
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-green-300 overflow-hidden relative">
      {/* Sky/Clouds Background */}
      <div className="absolute inset-0">
        {/* Clouds */}
        <div className="absolute top-10 left-20 w-32 h-16 bg-white rounded-full opacity-70 blur-sm" />
        <div className="absolute top-20 right-32 w-40 h-20 bg-white rounded-full opacity-60 blur-sm" />
        <div className="absolute top-32 left-1/3 w-28 h-14 bg-white rounded-full opacity-50 blur-sm" />
      </div>
      
      {/* Screen shake effect */}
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
          {/* Player Side */}
          <div className="relative">
            {/* Platform shadow */}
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
          
          {/* Enemy Side */}
          <div className="relative">
            {/* Platform shadow */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-48 h-8 bg-black opacity-20 rounded-full blur-sm" />
            
            {/* Grass platform */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-64 h-16 bg-green-400 rounded-full opacity-40 blur-md" />
            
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
        
        {/* Text Box */}
        <BattleTextBox message={battleMessage} showCursor={phase === 'selection'} />
        
        {/* Battle Menu */}
        <BattleMenu
          onAction={handlePlayerAction}
          disabled={phase !== 'selection'}
          showMenu={showMenu}
        />
        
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
      </motion.div>
    </div>
  );
}