import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { delay, filter, Observable, tap } from 'rxjs';
import {
  IChangeInHealth,
  selectGameCompleted,
  selectInteractionsWhoseTurn, selectLastChangeInHealth,
  selectPlayerHealth as selectPlayerHealth,
  selectPlayerHealthPotionsState as selectPlayerHealthPotions,
  selectPlayerName
} from '../state/game.selector';
import { heal, attackPlayer, takeDamageEnemy } from '../state/game.actions';
import { CharacterType } from '../../shared/types/characters';
import {TAKE_TURN_DELAY} from "../data/constants";
import {HealthChangeTypes} from "../enemy/enemy.component";

@Component({
  selector: 'app-player',
  templateUrl: './player.component.html',
  styleUrls: ['./player.component.scss']
})
export class PlayerComponent implements OnInit {
  private store: Store = inject(Store);

  public readonly playerName$: Observable<string> = this.store.select(selectPlayerName);
  public readonly playerHealth$: Observable<number> = this.store.select(selectPlayerHealth);
  public readonly playerHealthPotions$: Observable<number> = this.store.select(selectPlayerHealthPotions);
  public readonly lastChangeInHealth$: Observable<IChangeInHealth> = this.store.select(selectLastChangeInHealth);
  public readonly gameWhoseTurn$: Observable<string> = this.store.select(selectInteractionsWhoseTurn);
  public readonly gameCompleted$: Observable<boolean> = this.store.select(selectGameCompleted);

  public charactersTurn: boolean = false;
  public healthChangeType: HealthChangeTypes = HealthChangeTypes.DEFAULT;
  public healthChangeText: string = '';

  public ngOnInit(): void {
    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === CharacterType.PLAYER ? true : false),
    ).subscribe();

    this.lastChangeInHealth$.subscribe((healthChangeDetails: IChangeInHealth) => {
      if (healthChangeDetails.whoseHealthChanged === CharacterType.PLAYER) {
        this.triggerHealthChangeAnimation(healthChangeDetails);
      }
    });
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

  public triggerHealthChangeAnimation(healthChanges: IChangeInHealth): void {
    if (healthChanges.healthApplied !== null) {
      this.healthChangeType = HealthChangeTypes.HEAL;
      this.healthChangeText = `+ ${healthChanges.healthApplied}`;
    } else if (healthChanges.damageTaken === 0) {
      this.healthChangeType = HealthChangeTypes.MISS;
      this.healthChangeText = 'Missed';
    } else if (healthChanges.damageTaken !== null) {
      this.healthChangeType = HealthChangeTypes.DAMAGE;
      this.healthChangeText = `- ${healthChanges.damageTaken}`;
    } else {
      this.healthChangeType = HealthChangeTypes.DEFAULT;
      this.healthChangeText = '';
    }

    setTimeout(() => {
      this.healthChangeType = HealthChangeTypes.DEFAULT;
      this.healthChangeText = '';
    }, TAKE_TURN_DELAY);
  }
}
