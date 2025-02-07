import { createAction } from '@ngrx/store';

export const resetGame = createAction('[Game Component] ResetGame');

export const heal = createAction('[Player Component] Heal');

export const attackPlayer = createAction('[Enemy Component] AttackPlayer');
export const selectNewEnemy = createAction('[Enemy Component] SelectNewEnemy');
export const takeDamageEnemy = createAction('[Enemy Component] TakeDamageEnemy');
