import {Component, inject, Input, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {
  IChangeInHealth,
  selectCharacterHealthPotionsState,
  selectCharacterHealthState,
  selectCharacterNameState,
  selectCharacterStyleState,
  selectGameCompleted,
  selectInteractionsWhoseTurn,
  selectLastChangeInHealth,
} from '../state/game.selector';
import {map, Observable, of, switchMap, tap} from 'rxjs';
import {attackPlayer, heal, selectNewEnemy, takeDamageEnemy} from '../state/game.actions';
import {CharacterStyle, CharacterType} from '../../shared/types/characters';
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

  public readonly lastChangeInHealth$: Observable<IChangeInHealth> = this.store.select(selectLastChangeInHealth);
  public readonly gameWhoseTurn$: Observable<CharacterType> = this.store.select(selectInteractionsWhoseTurn);
  public readonly gameCompleted$: Observable<boolean> = this.store.select(selectGameCompleted);

  public characterName: string = '';
  public characterStyle: CharacterStyle = CharacterStyle.NONE;
  public characterHealth: number = 0;
  public characterHealthPotions: number= 0;
  public isAlive: boolean = true;
  public charactersTurn: boolean = false;
  public healthChangeType: HealthChangeTypes = HealthChangeTypes.DEFAULT;
  public healthChangeText: string = '';

  public readonly CharacterType = CharacterType;

  public ngOnInit(): void {
    this.store.select(selectCharacterNameState(this.characterType)).subscribe((state) => this.characterName = state);
    this.store.select(selectCharacterHealthState(this.characterType)).subscribe((state) => {
      this.characterHealth = state;
      this.isAlive = !!state;
    });
    this.store.select(selectCharacterHealthPotionsState(this.characterType)).subscribe((state) => this.characterHealthPotions = state);
    this.store.select(selectCharacterStyleState(this.characterType)).subscribe((state) => this.characterStyle = state);

    this.lastChangeInHealth$.subscribe((healthChangeDetails: IChangeInHealth) => {
      if (healthChangeDetails.whoseHealthChanged === this.characterType) {
        this.triggerHealthChangeAnimation(healthChangeDetails);
      }
    });

    this.gameWhoseTurn$.pipe(
      tap((whoseTurn) => this.charactersTurn = whoseTurn === this.characterType)
    ).subscribe((whoseTurn) => {
      if (!this.isAlive && this.characterType === CharacterType.ENEMY) {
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

  public healPlayer(): void  {
    this.store.dispatch(heal());
  }

  public attackEnemy(): void  {
    this.store.dispatch(takeDamageEnemy());
  }
}
