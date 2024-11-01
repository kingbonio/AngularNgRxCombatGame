import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import { selectEnemyHealthState } from "../state/game.selector";
import { Observable } from "rxjs";

@Component({
  selector: 'app-enemy',
  templateUrl: './enemy.component.html',
})
export class EnemyComponent {
  private storeLocal: Store;

  public enemyHealth$: Observable<number>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.enemyHealth$ = this.storeLocal.select(selectEnemyHealthState);
  }
}
