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
  counter: number;
  player: IPlayer;
  enemy: IEnemy;
}

export interface IGameState {
  game: IGame
}

export const initialState: IGameState = {
  game: {
    counter: 0,
    player: {
      health: 100,
      healthPotions: 3
    },
    enemy: {
      health: 30
    }
  }
};


export const selectGameState = createFeatureSelector<IGameState>('game');
export const selectPlayerHealthState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.player.health
)

export const selectPlayerHealthPotionsState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.player.healthPotions
)

export const selectEnemyHealthState = createSelector(
  selectGameState,
  (state: IGameState) => state.game.enemy.health
)
