/**
 * Main App Component
 * Dragon Ascension: Rise of Legends
 * 
 * AAA-LEVEL DRAGON RPG
 * 
 * GAME FLOW:
 * 1. Cinematic Intro with narration
 * 2. Starter Dragon Selection (Fire/Water/Grass)
 * 3. World Map with 5 zones
 * 4. Elemental Battle System with VFX
 * 5. Shop for items and upgrades
 * 6. Team Management (up to 3 dragons)
 * 7. Boss Battles (Rock Titan, Dark Phantom)
 * 8. Final Boss: The Red Death (3 phases)
 * 9. Cinematic Outro
 * 
 * FEATURES:
 * - Full elemental system (Fire, Water, Grass, Rock, Dark, Psychic)
 * - Type advantages/disadvantages
 * - Experience and leveling
 * - Shop system with gold economy
 * - Multiple dragons
 * - Boss battles with special mechanics
 * - Cinematic storytelling
 */

import { useState } from 'react';
import { Dragon } from './types/Dragon';
import { 
  GameScreen, 
  StarterDragon, 
  WORLD_ZONES, 
  WorldZone, 
  ShopItem,
  ElementType,
  BOSSES,
} from './types/GameSystem';
import { MainMenu } from './components/MainMenu';
import { IntroScene } from './components/IntroScene';
import { StarterSelection } from './components/StarterSelection';
import { InteractiveWorldMap } from './components/InteractiveWorldMap';
import { ClassicBattleScene } from './components/ClassicBattleScene';
import { Shop } from './components/Shop';
import { TeamManagement } from './components/TeamManagement';
import { OutroScene } from './components/OutroScene';
import { VictoryDefeatScreen } from './components/VictoryDefeatScreen';

function App() {
  const [gameScreen, setGameScreen] = useState<GameScreen>('intro');
  const [playerName, setPlayerName] = useState('');
  const [playerDragons, setPlayerDragons] = useState<Dragon[]>([]);
  const [dragonElements, setDragonElements] = useState<ElementType[]>([]);
  const [gold, setGold] = useState(500);
  const [zones, setZones] = useState<WorldZone[]>(WORLD_ZONES);
  const [currentZone, setCurrentZone] = useState<WorldZone | null>(null);
  const [currentEnemy, setCurrentEnemy] = useState<Dragon | null>(null);
  const [currentEnemyElement, setCurrentEnemyElement] = useState<ElementType>('Fire');
  const [isBossBattle, setIsBossBattle] = useState(false);
  const [currentBoss, setCurrentBoss] = useState<string | null>(null);
  
  // Battle results
  const [battleVictory, setBattleVictory] = useState(false);
  const [expGained, setExpGained] = useState(0);
  const [leveledUp, setLeveledUp] = useState(false);
  const [showResults, setShowResults] = useState(false);
  
  /**
   * Handle intro completion
   */
  const handleIntroComplete = () => {
    setGameScreen('starter_selection');
  };
  
  /**
   * Handle starter selection
   */
  const handleStarterSelect = (name: string, starter: StarterDragon) => {
    setPlayerName(name);
    
    const newDragon = new Dragon({
      ...starter.stats,
      name: starter.stats.name,
    }, true);
    
    setPlayerDragons([newDragon]);
    setDragonElements([starter.element]);
    setGameScreen('world_map');
  };
  
  /**
   * Handle zone selection
   */
  const handleZoneSelect = (zone: WorldZone) => {
    setCurrentZone(zone);
    
    // Check if this is a boss zone
    if (zone.bossName) {
      // Boss battle
      setIsBossBattle(true);
      const bossKey = zone.id === 'mountain' ? 'rock_titan' : zone.id === 'ruins' ? 'dark_phantom' : 'red_death';
      setCurrentBoss(bossKey);
      const bossData = BOSSES[bossKey];
      
      const boss = new Dragon({
        name: bossData.name,
        type: 'Monstrous Nightmare',
        health: bossData.health,
        maxHealth: bossData.maxHealth,
        firePower: bossData.firePower,
        speed: bossData.speed,
        level: bossData.level,
        experience: 0,
      }, false);
      
      setCurrentEnemy(boss);
      setCurrentEnemyElement(bossData.element);
    } else {
      // Regular enemy
      setIsBossBattle(false);
      const enemyDragon = generateEnemyForZone(zone);
      setCurrentEnemy(enemyDragon);
      setCurrentEnemyElement(zone.element);
    }
    
    setGameScreen('battle');
  };
  
  /**
   * Generate enemy dragon for zone
   */
  const generateEnemyForZone = (zone: WorldZone): Dragon => {
    const enemyName = zone.enemies[Math.floor(Math.random() * zone.enemies.length)];
    const playerLevel = playerDragons[0]?.level || 1;
    const enemyLevel = Math.max(1, playerLevel + Math.floor(Math.random() * 2));
    
    const enemy = new Dragon({
      name: enemyName,
      type: 'Deadly Nadder',
      health: 80 + enemyLevel * 20,
      maxHealth: 80 + enemyLevel * 20,
      firePower: 30 + enemyLevel * 5,
      speed: 20 + enemyLevel * 2,
      level: enemyLevel,
      experience: 0,
    }, false);
    
    return enemy;
  };
  
  /**
   * Handle battle end
   */
  const handleBattleEnd = (victory: boolean, exp: number) => {
    setBattleVictory(victory);
    setExpGained(exp);
    
    if (victory) {
      // Award gold
      const goldReward = currentZone?.rewards.gold || 100;
      setGold(prev => prev + goldReward);
      
      // Award experience to all dragons
      playerDragons.forEach(dragon => {
        const didLevelUp = dragon.gainExperience(exp);
        if (didLevelUp) setLeveledUp(true);
      });
      
      // Mark zone as completed
      if (currentZone) {
        setZones(prev => prev.map(z => 
          z.id === currentZone.id ? { ...z, completed: true } : z
        ));
        
        // Unlock next zone
        const zoneIndex = zones.findIndex(z => z.id === currentZone.id);
        if (zoneIndex < zones.length - 1) {
          setZones(prev => prev.map((z, i) => 
            i === zoneIndex + 1 ? { ...z, unlocked: true } : z
          ));
        }
      }
      
      // Check if final boss defeated
      if (currentBoss === 'red_death') {
        setTimeout(() => {
          setGameScreen('outro');
        }, 3000);
        return;
      }
    }
    
    setShowResults(true);
  };
  
  /**
   * Handle continue after battle
   */
  const handleContinueAfterBattle = () => {
    setShowResults(false);
    
    if (battleVictory) {
      // Heal dragon
      const mainDragon = playerDragons[0];
      if (mainDragon) {
        mainDragon.heal(mainDragon.maxHealth);
      }
      setGameScreen('world_map');
    } else {
      // On defeat, restore health and return to map
      const mainDragon = playerDragons[0];
      if (mainDragon) {
        mainDragon.heal(mainDragon.maxHealth);
      }
      setGameScreen('world_map');
    }
  };
  
  /**
   * Handle shop purchase
   */
  const handleShopPurchase = (item: ShopItem) => {
    if (gold >= item.price) {
      setGold(prev => prev - item.price);
      
      // Apply item effect
      const mainDragon = playerDragons[0];
      if (mainDragon) {
        switch (item.effect) {
          case 'heal_50':
            mainDragon.heal(50);
            break;
          case 'revive':
            mainDragon.heal(mainDragon.maxHealth);
            break;
          case 'max_hp_20':
            mainDragon.maxHealth += 20;
            mainDragon.health = mainDragon.maxHealth;
            break;
          case 'attack_5':
            mainDragon.firePower += 5;
            break;
          case 'fire_10':
            mainDragon.firePower += 10;
            break;
        }
      }
    }
  };
  
  /**
   * Handle outro completion
   */
  const handleOutroComplete = () => {
    // Reset to world map for continued adventure
    setGameScreen('world_map');
  };
  
  /**
   * Check for Red Death unlock
   */
  const checkRedDeathUnlock = () => {
    // Unlock Red Death if all other zones completed
    const allCompleted = zones.slice(0, -1).every(z => z.completed);
    if (allCompleted) {
      // Create Red Death as a special challenge
      setZones(prev => [...prev.slice(0, -1), {
        id: 'red_death',
        name: 'Inferno Depths',
        description: 'The legendary lair of The Red Death.',
        element: 'Fire' as ElementType,
        unlocked: true,
        completed: false,
        enemies: [],
        bossName: 'The Red Death',
        rewards: { gold: 1000, exp: 500 },
      }]);
    }
  };
  
  /**
   * Handle wild dragon capture
   */
  const handleCaptureWildDragon = (dragon: Dragon, element: ElementType) => {
    if (playerDragons.length < 6) { // Max 6 dragons
      // Heal the captured dragon
      dragon.heal(dragon.maxHealth);
      
      setPlayerDragons(prev => [...prev, dragon]);
      setDragonElements(prev => [...prev, element]);
    }
  };
  
  /**
   * Handle dragon switching during battle
   */
  const handleSwitchDragon = (index: number) => {
    if (index >= 0 && index < playerDragons.length) {
      const temp = playerDragons[0];
      const tempElement = dragonElements[0];
      
      const newDragons = [...playerDragons];
      const newElements = [...dragonElements];
      
      newDragons[0] = newDragons[index];
      newDragons[index] = temp;
      
      newElements[0] = newElements[index];
      newElements[index] = tempElement;
      
      setPlayerDragons(newDragons);
      setDragonElements(newElements);
    }
  };
  
  return (
    <>
      {/* Intro Scene */}
      {gameScreen === 'intro' && (
        <IntroScene onComplete={handleIntroComplete} />
      )}
      
      {/* Starter Selection */}
      {gameScreen === 'starter_selection' && (
        <StarterSelection onSelect={handleStarterSelect} />
      )}
      
      {/* World Map */}
      {gameScreen === 'world_map' && (
        <InteractiveWorldMap
          zones={zones}
          playerDragons={playerDragons}
          gold={gold}
          onZoneSelect={handleZoneSelect}
          onShopClick={() => setGameScreen('shop')}
          onTeamClick={() => setGameScreen('team_management')}
        />
      )}
      
      {/* Battle - Now using ClassicBattleScene */}
      {gameScreen === 'battle' && currentEnemy && playerDragons[0] && (
        <ClassicBattleScene
          playerDragon={playerDragons[0]}
          enemyDragon={currentEnemy}
          playerElement={dragonElements[0]}
          enemyElement={currentEnemyElement}
          isBoss={isBossBattle}
          onBattleEnd={handleBattleEnd}
          playerTeam={playerDragons}
          playerTeamElements={dragonElements}
          onCaptureWildDragon={!isBossBattle ? handleCaptureWildDragon : undefined}
          onSwitchDragon={(dragon, element) => {
            const index = playerDragons.findIndex(d => d === dragon);
            if (index > 0) handleSwitchDragon(index);
          }}
        />
      )}
      
      {/* Shop */}
      {gameScreen === 'shop' && (
        <Shop
          gold={gold}
          onPurchase={handleShopPurchase}
          onBack={() => setGameScreen('world_map')}
        />
      )}
      
      {/* Team Management */}
      {gameScreen === 'team_management' && (
        <TeamManagement
          dragons={playerDragons}
          onBack={() => setGameScreen('world_map')}
        />
      )}
      
      {/* Outro */}
      {gameScreen === 'outro' && playerDragons[0] && (
        <OutroScene
          playerName={playerName}
          dragonName={playerDragons[0].name}
          onContinue={handleOutroComplete}
        />
      )}
      
      {/* Victory/Defeat Screen */}
      {showResults && (
        <VictoryDefeatScreen
          victory={battleVictory}
          expGained={expGained}
          leveledUp={leveledUp}
          newLevel={playerDragons[0]?.level}
          goldGained={currentZone?.rewards.gold || 0}
          onContinue={handleContinueAfterBattle}
        />
      )}
    </>
  );
}

export default App;