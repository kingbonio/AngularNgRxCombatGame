import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  selectEnemyHealthState,
  selectEnemyNameState, selectEnemyTypeState,
  selectGameCompleted,
  selectInteractionsWhoseTurn,
} from '../state/game.selector';
import { delay, filter, forkJoin, Observable, switchMap, tap } from 'rxjs';
import { attackPlayer, selectNewEnemy } from '../state/game.actions';
import {CharacterType, EnemyType} from '../../shared/types/characters';

export const TAKE_TURN_DELAY: number = 1500;

@Component({
  selector: 'app-enemy',
  templateUrl: './enemy.component.html',
  styleUrls: ['./enemy.component.scss'],
})
export class EnemyComponent implements OnInit {
  private store: Store = inject(Store);

  public readonly enemyName$: Observable<string> =
    this.store.select(selectEnemyNameState);
  public readonly enemyHealth$: Observable<number> = this.store.select(
    selectEnemyHealthState
  );
  public readonly gameWhoseTurn$: Observable<CharacterType> = this.store.select(
    selectInteractionsWhoseTurn
  );
  public readonly gameCompleted$: Observable<boolean> =
    this.store.select(selectGameCompleted);
  public readonly enemyType$: Observable<EnemyType> =
    this.store.select(selectEnemyTypeState);

  public charactersTurn: boolean = false;

  public enemyType = EnemyType;

  public ngOnInit(): void {
    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === CharacterType.ENEMY),
      switchMap(() => this.enemyHealth$),
    ).subscribe((enemyHealth) => {
      if (this.isDead(enemyHealth)) {
        setTimeout(
          () => this.store.dispatch(selectNewEnemy()),
          TAKE_TURN_DELAY
        );
      } else if (this.charactersTurn) {
        setTimeout(
          () => this.store.dispatch(attackPlayer()),
          TAKE_TURN_DELAY
        );
      }
    });
    // this.enemyHealth$.pipe(
    //   filter((enemyHealth) => !this.isDead(enemyHealth)),
    // ).subscribe();

    // this.gameWhoseTurn$
    //   .pipe(
    //     filter((whoseTurn) => whoseTurn === CharacterType.ENEMY),
    //     tap((whoseTurn) => {
    //       console.log('Whose turn? ', whoseTurn);
    //       return (this.charactersTurn = whoseTurn === CharacterType.ENEMY);
    //     }),
    //     switchMap(() => this.enemyHealth$),
    //     filter((enemyHealth) => !this.isDead(enemyHealth)),
    //     // TODO This is pretty caca
    //     tap((enemyHealth) => {
    //       if (this.isDead(enemyHealth)) {
    //         console.log('Will select new enemy', enemyHealth);
    //         setTimeout(
    //           () => this.store.dispatch(selectNewEnemy()),
    //           TAKE_TURN_DELAY
    //         );
    //       } else {
    //         console.log('Will attack player', enemyHealth);
    //         // TODO Enemy is attacking after being spawned for some reason
    //         setTimeout(
    //           () => this.store.dispatch(attackPlayer()),
    //           TAKE_TURN_DELAY
    //         );
    //       }
    //     })
    //   )
    //   .subscribe();
  }

  // TODO Figure out a way to do this without calling methods all the time
  public isDead(health: number | null): boolean {
    return health !== null && health < 1;
  }
}
