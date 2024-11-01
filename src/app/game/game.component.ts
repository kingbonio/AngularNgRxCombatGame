import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { resetGame } from '../state/game.actions';
import { Observable } from 'rxjs';
import { selectInteractionsLastAction, selectInteractionsWhoseTurn } from '../state/game.selector';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent {
  private storeLocal: Store;

  public gameWhoseTurn$: Observable<string>;
  public gameLastAction$: Observable<string>;

  constructor(private store: Store) {
    this.storeLocal = store;
    this.gameWhoseTurn$ = this.storeLocal.select(selectInteractionsWhoseTurn)
    this.gameLastAction$ = this.storeLocal.select(selectInteractionsLastAction)
  }

  public restart(): void {
    this.store.dispatch(resetGame())
  }
}
