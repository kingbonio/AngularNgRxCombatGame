import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectEnemyHealthState, selectPlayerHealthPotionsState, selectPlayerHealthState } from './state/game.selector';
import { heal, resetGame, takeDamage, takeDamageEnemy } from './state/game.actions';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
})
export class GameComponent {
  playerHealth$: Observable<number>;
  playerHealthPotions$: Observable<number>;
  enemyHealth$: Observable<number>;


  private storeLocal: Store;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.playerHealth$ = this.storeLocal.select(selectPlayerHealthState);
    this.playerHealthPotions$ = this.storeLocal.select(selectPlayerHealthPotionsState);
    this.enemyHealth$ = this.storeLocal.select(selectEnemyHealthState);
  }

  public restart(): void {
    this.store.dispatch(resetGame())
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
}
