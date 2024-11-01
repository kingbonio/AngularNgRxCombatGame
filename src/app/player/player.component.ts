import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectEnemyHealthState, selectInteractionsWhoseTurn, selectPlayerHealth as selectPlayerHealth, selectPlayerHealthPotionsState as selectPlayerHealthPotions, selectPlayerName } from '../state/game.selector';
import { heal, resetGame, takeDamage, takeDamageEnemy } from '../state/game.actions';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.scss']
})
export class PlayerComponent {
  private storeLocal: Store;

  public playerName$: Observable<string>;
  public playerHealth$: Observable<number>;
  public playerHealthPotions$: Observable<number>;
  public gameWhoseTurn$: Observable<string>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.playerName$ = this.storeLocal.select(selectPlayerName);
    this.playerHealth$ = this.storeLocal.select(selectPlayerHealth);
    this.playerHealthPotions$ = this.storeLocal.select(selectPlayerHealthPotions);
    this.gameWhoseTurn$ = this.storeLocal.select(selectInteractionsWhoseTurn);
  }

  public takeDamage(): void  {
    this.store.dispatch(takeDamage());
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
