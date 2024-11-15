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

  private takeTurnDelay: number = 1500;

  public charactersTurn: boolean = false;

  public ngOnInit(): void {
    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === CharacterType.ENEMY ? true : false),
      filter((whoseTurn) => whoseTurn === CharacterType.ENEMY),
      delay(this.takeTurnDelay),
      tap((whoseTurn) => {
        this.takeTurn();
    })).subscribe();
  }

  public takeTurn(): void {
    this.store.dispatch(attackPlayer());
  }

  public isDead(health: number | null): boolean {
    return health !== null && health < 1;
  }
}
