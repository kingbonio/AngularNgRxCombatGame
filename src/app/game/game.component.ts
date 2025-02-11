import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { resetGame } from '../state/game.actions';
import { Observable } from 'rxjs';
import {
  selectEnemiesVanquished, selectHighScore,
  selectInteractionsLastAction,
  selectInteractionsWhoseTurn
} from '../state/game.selector';
import {CharacterType} from "../../shared/types/characters";

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnInit {
  private store: Store = inject(Store);

  public characterType = CharacterType;

  public gameWhoseTurn$: Observable<string> = this.store.select(selectInteractionsWhoseTurn);
  public gameLastAction$: Observable<string> = this.store.select(selectInteractionsLastAction);
  public enemiesVanquished$: Observable<number> = this.store.select(selectEnemiesVanquished);
  public highScore$: Observable<number> = this.store.select(selectHighScore);

  public ngOnInit(): void {

  }

  public restart(): void {
    this.store.dispatch(resetGame())
  }

  protected readonly CharacterType = CharacterType;
}
