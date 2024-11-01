import { createFeatureSelector, createSelector } from '@ngrx/store';

export interface IPlayer {
  name: string;
  health: number;
  healthPotions: number;
}

export interface IEnemy {
  health: number;
  name: string;
}

export interface IInteractions {
  lastAction: string;
  whoseTurn: string;
}

export interface IGame {
  player: IPlayer;
  enemy: IEnemy;
  interactions: IInteractions;
}

export interface IGameState {
  game: IGame;
}

export const initialState: IGameState = {
  game: {
    player: {
      name: 'Sir Galahad',
      health: 100,
      healthPotions: 3,
    },
    enemy: {
      name: 'Evil Spirit',
      health: 100,
    },
    interactions: {
      lastAction: 'You encounter an Evil Spirit',
      whoseTurn: "Player"
    },
  },
};

export const selectGameState = createFeatureSelector<IGameState>('game');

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

export const selectPlayerHealthState = createSelector(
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
