import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import { selectEnemyHealthState, selectEnemyNameState, selectInteractionsWhoseTurn } from "../state/game.selector";
import { Observable } from "rxjs";
import { takeDamage } from "../state/game.actions";

@Component({
  selector: 'app-enemy',
  templateUrl: './enemy.component.html',
  styleUrls: ['./enemy.component.scss']
})
export class EnemyComponent {
  private storeLocal: Store;

  public enemyName$: Observable<string>;
  public enemyHealth$: Observable<number>;
  public gameWhoseTurn$: Observable<string>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.enemyName$ = this.storeLocal.select(selectEnemyNameState);
    this.enemyHealth$ = this.storeLocal.select(selectEnemyHealthState);
    this.gameWhoseTurn$ = this.storeLocal.select(selectInteractionsWhoseTurn);
  }

  public takeTurn(): void {
    this.store.dispatch(takeDamage());
  }

  public isDead(health: number | null): boolean {
    return health !== null && health < 1;
  }
}
