import { createReducer, on } from '@ngrx/store';
import { attackPlayer as attackPlayer, heal, takeDamageEnemy, resetGame, selectNewEnemy } from './game.actions';
import { initialState } from './game.selector';
import { GameReducerHandlers } from './game.reducer.handlers';

export const gameReducer = createReducer(
  initialState,
  on(resetGame, (state) => {
    return GameReducerHandlers.getInitialState(state);
  }),
  on(heal, (state) => {
    return GameReducerHandlers.playerHeal(state);
  }),
  on(attackPlayer, (state) => {
    return GameReducerHandlers.attackPlayer(state);
  }),
  on(takeDamageEnemy, (state) => {
    return GameReducerHandlers.takeDamageEnemy(state);
  }),
  on(selectNewEnemy, (state) => {
    return GameReducerHandlers.selectNewEnemy(state);
  })
);
