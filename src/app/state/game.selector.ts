import { createFeatureSelector, createSelector } from '@ngrx/store';
import {CharacterStyle, CharacterType, EnemyType, PlayerType} from '../../shared/types/characters';
import {
  BOSS_ENEMY,
  NORMAL_ENEMY,
  PLAYER_INITIAL_HEALTH,
  PLAYER_INITIAL_HEALTH_POTION_COUNT,
  PLAYER_NAME
} from "../data/constants";

export interface IPlayer {
  name: string;
  health: number;
  healthPotions: number;
  style: CharacterStyle;
}

export interface IEnemy {
  name: string;
  health: number;
  healthPotions: number;
  style: CharacterStyle;
}

export const normalEnemyInitialState: IEnemy = NORMAL_ENEMY;

export const bossEnemyInitialState: IEnemy = BOSS_ENEMY;

export interface IInteractions {
  lastAction: string;
  damageTaken: number | null;
  healthApplied: number | null;
  whoseHealthChanged: CharacterType;
  whoseTurn: CharacterType;
}

export interface IChangeInHealth {
  damageTaken: number | null;
  healthApplied: number | null;
  whoseHealthChanged: CharacterType;
}

export interface IGame {
  player: IPlayer;
  enemy: IEnemy;
  interactions: IInteractions;
  enemiesVanquished: number;
  highScore: number;
  complete: boolean;
}

export interface IGameState {
  game: IGame;
}

export const initialState: IGameState = {
  game: {
    player: {
      name: PLAYER_NAME,
      health: PLAYER_INITIAL_HEALTH,
      healthPotions: PLAYER_INITIAL_HEALTH_POTION_COUNT,
      style: CharacterStyle.PLAYER
    },
    enemy: normalEnemyInitialState,
    interactions: {
      lastAction: `You encounter an ${normalEnemyInitialState.name}`,
      healthApplied: null,
      damageTaken: null,
      whoseHealthChanged: CharacterType.PLAYER,
      whoseTurn: CharacterType.PLAYER
    },
    enemiesVanquished: 0,
    highScore: 0,
    complete: false
  },
};

export const selectGameState = createFeatureSelector<IGameState>('game');

/**
 * Game states
 */

export const selectGameCompleted = createSelector(
  selectGameState,
  (state: IGameState) => state.game.complete
);

export const selectEnemiesVanquished = createSelector(
  selectGameState,
  (state: IGameState) => state.game.enemiesVanquished
)

export const selectHighScore = createSelector(
  selectGameState,
  (state: IGameState) => state.game.highScore
)


/**
 * Interactions states
 */

export const selectInteractions = createSelector(
  selectGameState,
  (state: IGameState) => state.game.interactions
);

export const selectInteractionsLastAction = createSelector(
  selectInteractions,
  (state: IInteractions) => state.lastAction
)

export const selectInteractionsWhoseTurn = createSelector(
  selectInteractions,
  (state: IInteractions) => state.whoseTurn
)
export const selectLastChangeInHealth = createSelector(
  selectInteractions,
  (state: IInteractions): IChangeInHealth => {
    return {
      healthApplied: state.healthApplied,
      damageTaken: state.damageTaken,
      whoseHealthChanged: state.whoseHealthChanged,
    }
  }
)


/**
 * Player states
 */

export const selectPlayerState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.player
);

export const selectPlayerName = createSelector(
  selectPlayerState,
  (state: IPlayer) => state.name
);

export const selectPlayerHealth = createSelector(
  selectPlayerState,
  (state: IPlayer) => state.health
);

export const selectPlayerHealthPotionsState = createSelector(
  selectPlayerState,
  (state: IPlayer) => state.healthPotions
);


/**
 * Enemy states
 */

export const selectEnemyState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.enemy
);

export const selectEnemyHealthState = createSelector(
  selectEnemyState,
  (state: IEnemy) => state.health
);

export const selectEnemyNameState = createSelector(
  selectEnemyState,
  (state: IEnemy) => state.name
);

export const selectEnemyTypeState = createSelector(
  selectEnemyState,
  (state: IEnemy) => state.style
)


/**
 * Character states
 */

export const selectCharacterState = (characterType: CharacterType) => {
  return createSelector(selectGameState, (state: IGameState) => characterType === CharacterType.PLAYER ? state.game.player : state.game.enemy)
}

export const selectCharacterNameState = (characterType: CharacterType) => {
  return createSelector(selectGameState, (state: IGameState) => characterType === CharacterType.PLAYER ? state.game.player.name : state.game.enemy.name)
}

export const selectCharacterStyleState = (characterType: CharacterType) => {
  return createSelector(selectGameState, (state: IGameState) => characterType === CharacterType.PLAYER ? state.game.player.style : state.game.enemy.style)
}

export const selectCharacterHealthState = (characterType: CharacterType) => {
  return createSelector(selectGameState, (state: IGameState) => characterType === CharacterType.PLAYER ? state.game.player.health : state.game.enemy.health)
}

export const selectCharacterHealthPotionsState = (characterType: CharacterType) => {
  return createSelector(selectGameState, (state: IGameState) => characterType === CharacterType.PLAYER ? state.game.player.healthPotions : null)
}
