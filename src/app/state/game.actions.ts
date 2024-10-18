import { createAction } from '@ngrx/store';

export const resetGame = createAction('[Game Component] ResetGame');

export const takeDamage = createAction('[Player Component] TakeDamage');
export const heal = createAction('[Player Component] Heal');

export const takeDamageEnemy = createAction('[Enemy Component] TakeDamageEnemy');

