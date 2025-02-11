import {CharacterType} from '../../shared/types/characters';
import {BOSS_FREQUENCY, FREE_POTIONS_AFTER_BOSS, MAX_ENEMY_DAMAGE, MAX_PLAYER_DAMAGE} from '../data/constants';
import {calculatePlayerDamage} from '../util/combat-rules';
import {getActionText, getPlayerHealAmount, takeHealthPotion} from '../util/reducer.helpers';
import {bossEnemyInitialState, IGameState, initialState, normalEnemyInitialState} from './game.selector';

export class GameReducerHandlers {
  public static getInitialState(state: IGameState): IGameState {
    return {
      ...initialState,
      game: {
        ...initialState.game,
        highScore: state.game.highScore,
      }
    };
  }

  public static playerHeal(state: IGameState): IGameState {
    console.log("Reducer -player healing");
    const healAmount: number = getPlayerHealAmount(state.game.player);
    return {
      game: {
        ...state.game,
        player: takeHealthPotion(state.game.player, healAmount),
        interactions: {
          damageTaken: null,
          healthApplied: healAmount,
          lastAction: 'Player healed',
          whoseHealthChanged: CharacterType.PLAYER,
          whoseTurn: CharacterType.ENEMY,
        },
      },
    };
  }

  public static attackPlayer(state: IGameState): IGameState {
    console.log("Reducer - attacking player");
    const damageTaken = calculatePlayerDamage(MAX_ENEMY_DAMAGE);
    const playerHealth =
      state.game.player.health - damageTaken < 0
        ? 0
        : state.game.player.health - damageTaken;
    return {
      game: {
        ...state.game,
        player: {
          ...state.game.player,
          health: playerHealth,
        },
        interactions: {
          damageTaken: damageTaken,
          healthApplied: null,
          lastAction: getActionText('Player', damageTaken, playerHealth <= 0),
          whoseHealthChanged: CharacterType.PLAYER,
          whoseTurn: CharacterType.PLAYER,
        },
        complete: playerHealth <= 0,
      },
    };
  }

  public static takeDamageEnemy(state: IGameState): IGameState {
    const damageTaken = calculatePlayerDamage(MAX_PLAYER_DAMAGE);
    const enemyHealth =
    state.game.enemy.health - damageTaken < 0
    ? 0
    : state.game.enemy.health - damageTaken;
    console.log("Reducer - enemy taking damage", damageTaken, enemyHealth);
    return {
      game: {
        ...state.game,
        enemy: {
          ...state.game.enemy,
          health: enemyHealth,
        },
        interactions: {
          damageTaken: damageTaken,
          healthApplied: null,
          lastAction: `Enemy took ${damageTaken} damage`,
          whoseHealthChanged: CharacterType.ENEMY,
          whoseTurn: CharacterType.ENEMY,
        },
        complete: false,
      },
    };
  }

  public static selectNewEnemy(state: IGameState): IGameState {
    console.log("Reducer - selecting new enemy");
    const newEnemiesVanquished = state.game.enemiesVanquished + 1;
    const bossRound = newEnemiesVanquished % BOSS_FREQUENCY === 0;
    const bossRoundCompleted = state.game.enemiesVanquished % BOSS_FREQUENCY === 0 && state.game.enemiesVanquished !== 0;
    const newEnemy = bossRound ? bossEnemyInitialState : normalEnemyInitialState;
    return {
      game: {
        ...state.game,
        player: {
          ...state.game.player,
          healthPotions: bossRoundCompleted ? state.game.player.healthPotions + FREE_POTIONS_AFTER_BOSS : state.game.player.healthPotions,
        },
        enemy: newEnemy,
        interactions: {
          ...state.game.interactions,
          damageTaken: null,
          healthApplied: null,
          lastAction: `You encounter an ${newEnemy.name}`,
          whoseTurn: CharacterType.PLAYER,
        },
        complete: false,
        enemiesVanquished: newEnemiesVanquished,
        highScore: newEnemiesVanquished > state.game.highScore ? newEnemiesVanquished : state.game.highScore,
      },
    };
  }
}
