import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { resetGame } from '../state/game.actions';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
})
export class GameComponent {
  private storeLocal: Store;

  constructor(private store: Store) {
    this.storeLocal = store;
  }

  public restart(): void {
    this.store.dispatch(resetGame())
  }
}
