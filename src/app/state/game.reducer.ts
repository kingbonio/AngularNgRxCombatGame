import { createReducer, on } from '@ngrx/store';
import { attackPlayer as attackPlayer, heal, takeDamageEnemy, resetGame } from './game.actions';
import { initialState } from './game.selector';
import { GameReducerHandlers } from './game.reducer.functions';

export const gameReducer = createReducer(
  initialState,
  on(resetGame, (state) => {
    return GameReducerHandlers.getInitialState();
  }),
  on(heal, (state) => {
    return GameReducerHandlers.playerHeal(state);
  }),
  on(attackPlayer, (state) => {
    return GameReducerHandlers.attackPlayer(state);
  }),
  on(takeDamageEnemy, (state) => {
    return GameReducerHandlers.takeDamageEnemy(state);
  })
);
