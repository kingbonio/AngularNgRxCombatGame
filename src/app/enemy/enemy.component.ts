import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  IChangeInHealth,
  IInteractions,
  selectEnemyHealthState,
  selectEnemyNameState, selectEnemyTypeState,
  selectGameCompleted,
  selectInteractionsWhoseTurn, selectLastChangeInHealth,
} from '../state/game.selector';
import {combineLatest, delay, distinctUntilChanged, filter, forkJoin, map, Observable, switchMap, tap} from 'rxjs';
import { attackPlayer, selectNewEnemy } from '../state/game.actions';
import {CharacterStyle, CharacterType, EnemyType} from '../../shared/types/characters';
import {TAKE_TURN_DELAY} from "../data/constants";
import {HealthChangeTypes} from "../../shared/types/health";

@Component({
  selector: 'app-enemy',
  templateUrl: './enemy.component.html',
  styleUrls: ['./enemy.component.scss'],
})
export class EnemyComponent implements OnInit {
  private store: Store = inject(Store);

  public readonly enemyName$: Observable<string> = this.store.select(selectEnemyNameState);
  public readonly enemyHealth$: Observable<number> = this.store.select(selectEnemyHealthState);
  public readonly lastChangeInHealth$: Observable<IChangeInHealth> = this.store.select(selectLastChangeInHealth);
  public readonly gameWhoseTurn$: Observable<CharacterType> = this.store.select(selectInteractionsWhoseTurn);
  public readonly gameCompleted$: Observable<boolean> = this.store.select(selectGameCompleted);
  public readonly enemyType$: Observable<CharacterStyle> = this.store.select(selectEnemyTypeState);
  public readonly isAlive$ = this.enemyHealth$.pipe(
    map((health) => !!health)
  );

  public charactersTurn: boolean = false;
  public characterStyle = CharacterStyle;
  public healthChangeType: HealthChangeTypes = HealthChangeTypes.DEFAULT;
  public healthChangeText: string = '';

  public ngOnInit(): void {
    this.lastChangeInHealth$.subscribe((healthChangeDetails: IChangeInHealth) => {
      if (healthChangeDetails.whoseHealthChanged === CharacterType.ENEMY) {
        this.triggerHealthChangeAnimation(healthChangeDetails);
      }
    });

    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === CharacterType.ENEMY),
      switchMap(() => this.isAlive$),
    ).subscribe((isAlive) => {
      if (!isAlive) {
        setTimeout(
          () => this.store.dispatch(selectNewEnemy()),
          TAKE_TURN_DELAY
        );
      } else if (this.charactersTurn) {
        setTimeout(
          () => this.store.dispatch(attackPlayer()),
          TAKE_TURN_DELAY
        );
      }
    });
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
    }, 900);
  }

  protected readonly CharacterType = CharacterType;
}
