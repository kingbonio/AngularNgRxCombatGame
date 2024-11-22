import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  selectEnemyHealthState,
  selectEnemyNameState,
  selectGameCompleted,
  selectInteractionsWhoseTurn,
} from '../state/game.selector';
import { delay, filter, Observable, switchMap, tap } from 'rxjs';
import { attackPlayer } from '../state/game.actions';
import { CharacterType } from '../../shared/types/characters';

export const TAKE_TURN_DELAY: number = 1500;

@Component({
  selector: 'app-enemy',
  templateUrl: './enemy.component.html',
  styleUrls: ['./enemy.component.scss'],
})
export class EnemyComponent implements OnInit {
  private store: Store = inject(Store);

  public readonly enemyName$: Observable<string> = this.store.select(selectEnemyNameState);
  public readonly enemyHealth$: Observable<number> = this.store.select(selectEnemyHealthState);
  public readonly gameWhoseTurn$: Observable<CharacterType> = this.store.select(selectInteractionsWhoseTurn);
  public readonly gameCompleted$: Observable<boolean> = this.store.select(selectGameCompleted);

  public charactersTurn: boolean = false;

  public ngOnInit(): void {
    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === CharacterType.ENEMY ? true : false),
      filter((whoseTurn) => whoseTurn === CharacterType.ENEMY),
      switchMap(() => this.enemyHealth$),
      delay(TAKE_TURN_DELAY),
      tap((enemyHealth) => {
        if (!this.isDead(enemyHealth)) {
          console.log("Enemy taking turn");
          this.takeTurn();
        }
    })).subscribe();
  }

  public takeTurn(): void {
    this.store.dispatch(attackPlayer());
  }

  public isDead(health: number | null): boolean {
    return health !== null && health < 1;
  }
}
