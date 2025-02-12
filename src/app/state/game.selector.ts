import { createFeatureSelector, createSelector } from '@ngrx/store';
import {CharacterStyle, CharacterType} from '../../shared/types/characters';
import {
  BOSS_ENEMY,
  NORMAL_ENEMY,
  PLAYER_INITIAL_HEALTH,
  PLAYER_INITIAL_HEALTH_POTION_COUNT,
  PLAYER_NAME
} from "../data/constants";

export interface ICharacter {
  name: string;
  health: number;
  healthPotions: number;
  style: CharacterStyle;
}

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
  player: ICharacter;
  enemy: ICharacter;
  interactions: IInteractions;
  enemiesVanquished: number;
  highScore: number;
  complete: boolean;
}

export interface IGameState {
  game: IGame;
}

export const normalEnemyInitialState: ICharacter = NORMAL_ENEMY;
export const bossEnemyInitialState: ICharacter = BOSS_ENEMY;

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
  return createSelector(selectGameState, (state: IGameState) => characterType === CharacterType.PLAYER ? state.game.player.healthPotions : 0)
}
