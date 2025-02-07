import { CharacterType } from '../../shared/types/characters';
import { DEFAULT_MAX_ENEMY_DAMAGE, DEFAULT_MAX_PLAYER_DAMAGE } from '../data/constants';
import { calculatePlayerDamage } from '../util/combat-rules';
import { getActionText, takeHealthPotion } from '../util/reducer.helpers';
import { enemyInitialState, IGame, IGameState, initialState, IPlayer } from './game.selector';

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
    return {
      game: {
        ...state.game,
        player: takeHealthPotion(state.game.player),
        interactions: {
          lastAction: 'Player healed',
          whoseTurn: CharacterType.ENEMY,
        },
      },
    };
  }

  public static attackPlayer(state: IGameState): IGameState {
    console.log("Reducer - attacking player");
    const damageTaken = calculatePlayerDamage(DEFAULT_MAX_ENEMY_DAMAGE);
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
          lastAction: getActionText('Player', damageTaken, playerHealth <= 0),
          whoseTurn: CharacterType.PLAYER,
        },
        complete: playerHealth <= 0,
      },
    };
  }

  public static takeDamageEnemy(state: IGameState): IGameState {
    const damageTaken = calculatePlayerDamage(DEFAULT_MAX_PLAYER_DAMAGE);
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
          lastAction: `Enemy took ${damageTaken} damage`,
          whoseTurn: CharacterType.ENEMY,
        },
        complete: false,
      },
    };
  }

  public static selectNewEnemy(state: IGameState): IGameState {
    console.log("Reducer - selecting new enemy");
    const newEnemiesVanquished = state.game.enemiesVanquished + 1;
    return {
      game: {
        ...state.game,
        enemy: enemyInitialState,
        interactions: {
          lastAction: `You encounter an Evil Spirit`,
          whoseTurn: CharacterType.PLAYER,
        },
        complete: false,
        enemiesVanquished: newEnemiesVanquished,
        highScore: newEnemiesVanquished > state.game.highScore ? newEnemiesVanquished : state.game.highScore,
      },
    };
  }
}
