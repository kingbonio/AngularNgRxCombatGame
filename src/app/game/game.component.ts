import { Component, inject } from '@angular/core';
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
  private store: Store = inject(Store);

  public gameWhoseTurn$: Observable<string> = this.store.select(selectInteractionsWhoseTurn);
  public gameLastAction$: Observable<string> = this.store.select(selectInteractionsLastAction);

  public restart(): void {
    this.store.dispatch(resetGame())
  }
}
