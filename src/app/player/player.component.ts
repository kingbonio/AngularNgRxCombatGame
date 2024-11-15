import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { delay, filter, Observable, tap } from 'rxjs';
import { selectGameCompleted, selectInteractionsWhoseTurn, selectPlayerHealth as selectPlayerHealth, selectPlayerHealthPotionsState as selectPlayerHealthPotions, selectPlayerName } from '../state/game.selector';
import { heal, attackPlayer, takeDamageEnemy } from '../state/game.actions';
import { CharacterType } from '../../shared/types/characters';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.scss']
})
export class PlayerComponent implements OnInit {
  private storeLocal: Store;

  public charactersTurn: boolean = false;

  public playerName$: Observable<string>;
  public playerHealth$: Observable<number>;
  public playerHealthPotions$: Observable<number>;
  public gameWhoseTurn$: Observable<string>;
  public gameCompleted$: Observable<boolean>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.playerName$ = this.storeLocal.select(selectPlayerName);
    this.playerHealth$ = this.storeLocal.select(selectPlayerHealth);
    this.playerHealthPotions$ = this.storeLocal.select(selectPlayerHealthPotions);
    this.gameWhoseTurn$ = this.storeLocal.select(selectInteractionsWhoseTurn);
    this.gameCompleted$ = this.storeLocal.select(selectGameCompleted);
  }

  public ngOnInit(): void {
    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === CharacterType.PLAYER ? true : false),
    ).subscribe();
  }

  public takeDamage(): void  {
    this.store.dispatch(attackPlayer());
  }

  public heal(): void  {
    this.store.dispatch(heal());
  }

  public attackEnemy(): void  {
    this.store.dispatch(takeDamageEnemy());
  }

  public isDead(health: number | null): boolean {
    return health !== null && health < 1;
  }
}
