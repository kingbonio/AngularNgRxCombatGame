import {Component, inject, Input, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {
  IChangeInHealth,
  selectEnemyHealthState,
  selectEnemyNameState,
  selectEnemyTypeState, selectGameCompleted,
  selectInteractionsWhoseTurn,
  selectLastChangeInHealth, selectPlayerHealthPotionsState,
  selectPlayerHealthState,
  selectPlayerName,
} from '../state/game.selector';
import {map, Observable, of, switchMap, tap} from 'rxjs';
import {attackPlayer, heal, selectNewEnemy, takeDamageEnemy} from '../state/game.actions';
import {CharacterType, EnemyType} from '../../shared/types/characters';
import {TAKE_TURN_DELAY} from "../data/constants";
import {HealthChangeTypes} from "../../shared/types/health";

@Component({
  selector: 'app-character-card',
  templateUrl: './character-card.component.html',
  styleUrls: ['./character-card.component.scss'],
})
export class CharacterCardComponent implements OnInit {
  @Input() public characterType: CharacterType = CharacterType.NONE;

  private store: Store = inject(Store);

  // TODO This isn't good
  public characterName$: Observable<string> = of('');
  public characterHealth$: Observable<number> = of(-1);
  public playerHealthPotions$: Observable<number> = of(0);

  public readonly lastChangeInHealth$: Observable<IChangeInHealth> = this.store.select(selectLastChangeInHealth);
  public readonly gameWhoseTurn$: Observable<CharacterType> = this.store.select(selectInteractionsWhoseTurn);
  // TODO How to handle this?
  public readonly enemyType$: Observable<EnemyType> = this.store.select(selectEnemyTypeState);
  public readonly gameCompleted$: Observable<boolean> = this.store.select(selectGameCompleted);
  public isAlive$: Observable<boolean> = of(true);

  public charactersTurn: boolean = false;
  public enemyType = EnemyType;
  public healthChangeType: HealthChangeTypes = HealthChangeTypes.DEFAULT;
  public healthChangeText: string = '';

  public ngOnInit(): void {
    // TODO This isn't good
    this.characterName$ = this.characterType === CharacterType.ENEMY ? this.store.select(selectEnemyNameState) : this.store.select(selectPlayerName);
    this.characterHealth$ = this.characterType === CharacterType.ENEMY ? this.store.select(selectEnemyHealthState) : this.store.select(selectPlayerHealthState);
    this.playerHealthPotions$ = this.characterType === CharacterType.PLAYER ?  this.store.select(selectPlayerHealthPotionsState) : of(0);

    this.isAlive$ = this.characterHealth$.pipe(
      map((health) => !!health)
    );

    this.lastChangeInHealth$.subscribe((healthChangeDetails: IChangeInHealth) => {
      if (healthChangeDetails.whoseHealthChanged === this.characterType) {
        this.triggerHealthChangeAnimation(healthChangeDetails);
      }
    });

    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === this.characterType),
      switchMap(() => this.isAlive$),
    ).subscribe((isAlive) => {
      if (!isAlive && this.characterType === CharacterType.ENEMY) {
        setTimeout(
          () => this.store.dispatch(selectNewEnemy()),
          TAKE_TURN_DELAY
        );
      } else if (this.charactersTurn && this.characterType === CharacterType.ENEMY) {
        setTimeout(
          () => this.store.dispatch(attackPlayer()),
          TAKE_TURN_DELAY
        );
      }
    });
  }

  public heal(): void  {
    this.store.dispatch(heal());
  }

  public attackEnemy(): void  {
    this.store.dispatch(takeDamageEnemy());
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
