// import { createSelector } from '@ngrx/store';

import { createFeatureSelector, createSelector } from '@ngrx/store';

// export interface FeatureState {
//   counter: number;
// }

// export interface AppState {
//   feature: FeatureState;
// }

// export const selectFeature = (state: AppState) => state.feature;

// export const selectFeatureCount = createSelector(
//   selectFeature,
//   (state: FeatureState) => state.counter
// );
export interface IPlayer {
  health: number;
  healthPotions: number;
}

export interface IEnemy {
  health: number;
}

export interface IGame {
  player: IPlayer;
  enemy: IEnemy;
}

export interface IGameState {
  game: IGame;
  // player: IPlayer;
}

export const initialState: IGameState = {
  game: {
    player: {
      health: 100,
      healthPotions: 3
    },
    enemy: {
      health: 30
    }
  },
  // player: {
  //   health: 100,
  //   healthPotions: 3
  // }
};


export const selectGameState = createFeatureSelector<IGameState>('game');


/**
 * Player states
 */

export const selectPlayerState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.player
)

export const selectPlayerHealth2 = createSelector(
  selectPlayerState,
  (state: IPlayer) => state.health
)

export const selectPlayerHealthState = createSelector(
  selectPlayerState,
  (state: IPlayer) => state.health
)

export const selectPlayerHealthPotionsState = createSelector(
  selectPlayerState,
  (state: IPlayer) => state.healthPotions
)

/**
 * Enemy states
 */

export const selectEnemyState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.enemy
)

export const selectEnemyHealthState = createSelector(
  selectEnemyState,
  (state: IEnemy) => state.health
)
