import {CharacterStyle, EnemyType} from "../../shared/types/characters";

export const TAKE_TURN_DELAY: number = 1500;
export const MAX_ENEMY_DAMAGE = 30;
export const MAX_PLAYER_DAMAGE = 30;
export const BOSS_FREQUENCY = 5;
export const FREE_POTIONS_AFTER_BOSS = 2;
export const PLAYER_NAME = 'Sir Galahad';
export const PLAYER_INITIAL_HEALTH = 100;
export const PLAYER_MAX_HEALTH = 100;
export const PLAYER_INITIAL_HEALTH_POTION_COUNT = 3;
export const HEALTH_POTION_EFFECTIVENESS = 50;
export const NORMAL_ENEMY = {
  name: 'Evil Spirit',
  health: 30,
  healthPotions: 0,
  style: CharacterStyle.NORMAL,
}
export const BOSS_ENEMY = {
  name: 'Ancient Guardian',
  health: 60,
  healthPotions: 0,
  style: CharacterStyle.BOSS,
}
