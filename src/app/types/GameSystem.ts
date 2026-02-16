/**
 * Extended Dragon and Game Types
 * Full RPG system with elements, world, shop, and bosses
 */

import { Dragon, DragonStats, DragonType } from './Dragon';

// Element System
export type ElementType = 'Fire' | 'Water' | 'Grass' | 'Rock' | 'Dark' | 'Psychic';

export interface ElementInfo {
  type: ElementType;
  color: string;
  icon: string;
  strongAgainst: ElementType[];
  weakAgainst: ElementType[];
  description: string;
}

export const ELEMENTS: Record<ElementType, ElementInfo> = {
  Fire: {
    type: 'Fire',
    color: '#FF4D2E',
    icon: '🔥',
    strongAgainst: ['Grass'],
    weakAgainst: ['Water', 'Rock'],
    description: 'High burst damage + burn over time',
  },
  Water: {
    type: 'Water',
    color: '#1CA7EC',
    icon: '💧',
    strongAgainst: ['Fire', 'Rock'],
    weakAgainst: ['Grass'],
    description: 'Balanced + healing abilities',
  },
  Grass: {
    type: 'Grass',
    color: '#3CB043',
    icon: '🌿',
    strongAgainst: ['Water'],
    weakAgainst: ['Fire'],
    description: 'Sustain + poison damage',
  },
  Rock: {
    type: 'Rock',
    color: '#8B6F47',
    icon: '🪨',
    strongAgainst: ['Fire', 'Dark'],
    weakAgainst: ['Water', 'Grass'],
    description: 'Tank + high defense',
  },
  Dark: {
    type: 'Dark',
    color: '#2B2B2B',
    icon: '🌑',
    strongAgainst: ['Psychic'],
    weakAgainst: ['Fire'],
    description: 'High critical strike',
  },
  Psychic: {
    type: 'Psychic',
    color: '#9B59B6',
    icon: '🔮',
    strongAgainst: ['Rock'],
    weakAgainst: ['Dark'],
    description: 'Crowd control + stun',
  },
};

// Starter Dragons
export interface StarterDragon {
  name: string;
  element: ElementType;
  lore: string;
  stats: DragonStats;
  passive: string;
}

export const STARTER_DRAGONS: StarterDragon[] = [
  {
    name: 'Inferno',
    element: 'Fire',
    lore: 'Born from the heart of a volcano, Inferno commands flames that never die.',
    passive: 'Burn: Enemies take damage over time',
    stats: {
      name: 'Inferno',
      type: 'Monstrous Nightmare',
      health: 100,
      maxHealth: 100,
      firePower: 45,
      speed: 30,
      level: 1,
      experience: 0,
    },
  },
  {
    name: 'Aquarius',
    element: 'Water',
    lore: 'From the deepest oceans, Aquarius brings the power of the tides.',
    passive: 'Regeneration: Heals 5% HP per turn',
    stats: {
      name: 'Aquarius',
      type: 'Deadly Nadder',
      health: 120,
      maxHealth: 120,
      firePower: 35,
      speed: 25,
      level: 1,
      experience: 0,
    },
  },
  {
    name: 'Verdant',
    element: 'Grass',
    lore: 'Guardian of ancient forests, Verdant wields nature\'s wrath.',
    passive: 'Poison: Weakens enemy defense over time',
    stats: {
      name: 'Verdant',
      type: 'Gronckle',
      health: 110,
      maxHealth: 110,
      firePower: 30,
      speed: 20,
      level: 1,
      experience: 0,
    },
  },
];

// World Map Zones
export interface WorldZone {
  id: string;
  name: string;
  description: string;
  element: ElementType;
  unlocked: boolean;
  completed: boolean;
  enemies: string[];
  bossName?: string;
  rewards: {
    gold: number;
    exp: number;
  };
}

export const WORLD_ZONES: WorldZone[] = [
  {
    id: 'forest',
    name: 'Whispering Forest',
    description: 'A mystical forest where grass dragons roam.',
    element: 'Grass',
    unlocked: true,
    completed: false,
    enemies: ['Wild Grass Dragon', 'Forest Guardian'],
    rewards: { gold: 100, exp: 50 },
  },
  {
    id: 'volcano',
    name: 'Inferno Peaks',
    description: 'Scorching volcano home to fire dragons.',
    element: 'Fire',
    unlocked: false,
    completed: false,
    enemies: ['Fire Whelp', 'Lava Dragon'],
    rewards: { gold: 150, exp: 75 },
  },
  {
    id: 'lake',
    name: 'Crystal Lake',
    description: 'Serene waters inhabited by water dragons.',
    element: 'Water',
    unlocked: false,
    completed: false,
    enemies: ['Water Serpent', 'Tide Dragon'],
    rewards: { gold: 150, exp: 75 },
  },
  {
    id: 'mountain',
    name: 'Stone Summit',
    description: 'Rocky peaks where rock dragons dwell.',
    element: 'Rock',
    unlocked: false,
    completed: false,
    enemies: ['Mountain Drake', 'Boulder Beast'],
    bossName: 'Rock Titan Dragon',
    rewards: { gold: 200, exp: 100 },
  },
  {
    id: 'ruins',
    name: 'Shadow Ruins',
    description: 'Ancient ruins corrupted by dark energy.',
    element: 'Dark',
    unlocked: false,
    completed: false,
    enemies: ['Shadow Wyrm', 'Dark Spirit'],
    bossName: 'Dark Phantom Dragon',
    rewards: { gold: 250, exp: 150 },
  },
];

// Shop Items
export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  effect: string;
  category: 'potion' | 'equipment' | 'boost';
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'health_potion',
    name: 'Health Potion',
    description: 'Restores 50 HP',
    price: 50,
    icon: '🧪',
    effect: 'heal_50',
    category: 'potion',
  },
  {
    id: 'revive',
    name: 'Revive',
    description: 'Revives a fainted dragon',
    price: 100,
    icon: '✨',
    effect: 'revive',
    category: 'potion',
  },
  {
    id: 'dragon_armor',
    name: 'Dragon Armor',
    description: '+20 Max HP permanently',
    price: 200,
    icon: '🛡️',
    effect: 'max_hp_20',
    category: 'equipment',
  },
  {
    id: 'claw_enhance',
    name: 'Claw Enhancement',
    description: '+5 Attack Power permanently',
    price: 150,
    icon: '⚔️',
    effect: 'attack_5',
    category: 'equipment',
  },
  {
    id: 'fire_boost',
    name: 'Fire Booster',
    description: '+10 Fire Power permanently',
    price: 200,
    icon: '🔥',
    effect: 'fire_10',
    category: 'equipment',
  },
  {
    id: 'xp_boost',
    name: 'XP Boost',
    description: 'Double XP for 3 battles',
    price: 150,
    icon: '⭐',
    effect: 'xp_double_3',
    category: 'boost',
  },
];

// Boss Data
export interface BossData {
  name: string;
  element: ElementType;
  level: number;
  health: number;
  maxHealth: number;
  firePower: number;
  speed: number;
  phases: number;
  specialAttack: string;
  arena: string;
  lore: string;
}

export const BOSSES: Record<string, BossData> = {
  rock_titan: {
    name: 'Rock Titan Dragon',
    element: 'Rock',
    level: 10,
    health: 300,
    maxHealth: 300,
    firePower: 50,
    speed: 15,
    phases: 2,
    specialAttack: 'Meteor Crash',
    arena: 'mountain',
    lore: 'An ancient titan awakened from stone slumber.',
  },
  dark_phantom: {
    name: 'Dark Phantom Dragon',
    element: 'Dark',
    level: 15,
    health: 400,
    maxHealth: 400,
    firePower: 60,
    speed: 30,
    phases: 2,
    specialAttack: 'Shadow Void',
    arena: 'ruins',
    lore: 'A corrupted spirit that feeds on fear.',
  },
  red_death: {
    name: 'The Red Death',
    element: 'Fire',
    level: 20,
    health: 600,
    maxHealth: 600,
    firePower: 80,
    speed: 25,
    phases: 3,
    specialAttack: 'Lava Eruption',
    arena: 'volcano',
    lore: 'The legendary dragon of destruction. None have survived its wrath.',
  },
};

// Game State
export type GameScreen = 
  | 'intro' 
  | 'starter_selection' 
  | 'world_map' 
  | 'battle' 
  | 'shop' 
  | 'team_management'
  | 'boss_battle'
  | 'outro';

export interface GameState {
  screen: GameScreen;
  playerName: string;
  dragons: Dragon[];
  gold: number;
  inventory: ShopItem[];
  completedZones: string[];
  currentZone?: WorldZone;
  currentBoss?: string;
}
