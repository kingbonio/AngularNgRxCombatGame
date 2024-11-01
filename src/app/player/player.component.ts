import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectEnemyHealthState, selectPlayerHealth2, selectPlayerHealthPotionsState } from '../state/game.selector';
import { heal, resetGame, takeDamage, takeDamageEnemy } from '../state/game.actions';

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
})
export class PlayerComponent {
  private storeLocal: Store;

  public playerHealth$: Observable<number>;
  public playerHealthPotions$: Observable<number>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.playerHealth$ = this.storeLocal.select(selectPlayerHealth2);
    this.playerHealthPotions$ = this.storeLocal.select(selectPlayerHealthPotionsState);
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
