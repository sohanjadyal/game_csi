/**
 * Dragon Class
 * Core data structure for dragon entities in the game
 */

export type DragonType = 'Deadly Nadder' | 'Monstrous Nightmare' | 'Gronckle' | 'Hideous Zippleback';

export type AnimationState = 'idle' | 'attack' | 'fireAttack' | 'hurt' | 'death';

export interface DragonStats {
  name: string;
  type: DragonType;
  health: number;
  maxHealth: number;
  firePower: number;
  speed: number;
  level: number;
  experience: number;
}

export class Dragon {
  name: string;
  type: DragonType;
  health: number;
  maxHealth: number;
  firePower: number;
  speed: number;
  level: number;
  experience: number;
  isPlayer: boolean;
  currentAnimation: AnimationState;

  constructor(stats: DragonStats, isPlayer: boolean = true) {
    this.name = stats.name;
    this.type = stats.type;
    this.health = stats.health;
    this.maxHealth = stats.maxHealth;
    this.firePower = stats.firePower;
    this.speed = stats.speed;
    this.level = stats.level;
    this.experience = stats.experience;
    this.isPlayer = isPlayer;
    this.currentAnimation = 'idle';
  }

  /**
   * Perform a basic attack
   * Returns damage dealt
   */
  basicAttack(): number {
    const baseDamage = 15 + this.level * 3;
    const variance = Math.random() * 10 - 5; // -5 to +5 variance
    return Math.floor(baseDamage + variance);
  }

  /**
   * Perform a special fire attack
   * Higher damage but based on firePower stat
   */
  fireAttack(): number {
    const baseDamage = this.firePower + this.level * 5;
    const variance = Math.random() * 15 - 7; // -7 to +7 variance
    return Math.floor(baseDamage + variance);
  }

  /**
   * Take damage and reduce health
   * Returns actual damage taken after defense calculations
   */
  takeDamage(damage: number): number {
    const actualDamage = Math.max(1, damage); // Minimum 1 damage
    this.health = Math.max(0, this.health - actualDamage);
    return actualDamage;
  }

  /**
   * Defend to reduce incoming damage next turn
   * Returns defense bonus
   */
  defend(): number {
    return 10 + this.level * 2; // Defense reduces damage
  }

  /**
   * Check if dragon is alive
   */
  isAlive(): boolean {
    return this.health > 0;
  }

  /**
   * Gain experience after battle
   * Returns true if leveled up
   */
  gainExperience(exp: number): boolean {
    this.experience += exp;
    const expNeeded = this.getExpForNextLevel();
    
    if (this.experience >= expNeeded) {
      this.levelUp();
      return true;
    }
    return false;
  }

  /**
   * Calculate experience needed for next level
   */
  getExpForNextLevel(): number {
    return 100 * this.level;
  }

  /**
   * Level up and increase stats
   */
  private levelUp(): void {
    this.level += 1;
    this.experience = 0;
    
    // Increase stats on level up
    this.maxHealth += 20;
    this.health = this.maxHealth; // Restore health on level up
    this.firePower += 5;
    this.speed += 2;
  }

  /**
   * Heal the dragon
   */
  heal(amount: number): void {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  /**
   * Get health percentage for UI
   */
  getHealthPercentage(): number {
    return (this.health / this.maxHealth) * 100;
  }
}

/**
 * Predefined dragon templates
 */
export const DRAGON_TEMPLATES: Record<DragonType, Omit<DragonStats, 'name'>> = {
  'Deadly Nadder': {
    type: 'Deadly Nadder',
    health: 100,
    maxHealth: 100,
    firePower: 35,
    speed: 25,
    level: 1,
    experience: 0,
  },
  'Monstrous Nightmare': {
    type: 'Monstrous Nightmare',
    health: 120,
    maxHealth: 120,
    firePower: 45,
    speed: 15,
    level: 1,
    experience: 0,
  },
  'Gronckle': {
    type: 'Gronckle',
    health: 150,
    maxHealth: 150,
    firePower: 25,
    speed: 10,
    level: 1,
    experience: 0,
  },
  'Hideous Zippleback': {
    type: 'Hideous Zippleback',
    health: 110,
    maxHealth: 110,
    firePower: 40,
    speed: 20,
    level: 1,
    experience: 0,
  },
};
