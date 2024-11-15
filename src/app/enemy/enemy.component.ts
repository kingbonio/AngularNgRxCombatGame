import { Component, OnInit } from '@angular/core';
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
  private storeLocal: Store;
  private takeTurnDelay: number = 1500;

  public charactersTurn: boolean = false;

  public enemyName$: Observable<string>;
  public enemyHealth$: Observable<number>;
  public gameWhoseTurn$: Observable<string>;
  public gameCompleted$: Observable<boolean>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.enemyName$ = this.storeLocal.select(selectEnemyNameState);
    this.enemyHealth$ = this.storeLocal.select(selectEnemyHealthState);
    this.gameWhoseTurn$ = this.storeLocal.select(selectInteractionsWhoseTurn);
    this.gameCompleted$ = this.storeLocal.select(selectGameCompleted);
  }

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
