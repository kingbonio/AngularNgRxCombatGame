import { CharacterType } from "../../shared/types/characters";
import { calculatePlayerDamage } from "../util/combat-rules";
import { getActionText, takeHealthPotion } from "../util/reducer.helpers";
import { IGame, IGameState, initialState, IPlayer } from "./game.selector"

export class GameReducerHandlers {
  public static getInitialState(): IGameState {
    return {
      ...initialState
    }
  }

  public static playerHeal(state: IGameState): IGameState {
    return {
      game: {
        ...state.game,
        player: takeHealthPotion(state.game.player),
        interactions: {
          lastAction: "Player healed",
          whoseTurn: CharacterType.ENEMY
        }
      }
    }
  }

  public static attackPlayer(state: IGameState): IGameState {
    const damageTaken = calculatePlayerDamage(30);
    const playerHealth = (state.game.player.health - damageTaken < 0) ? 0 : state.game.player.health - damageTaken;
    return {
      game: {
        ...state.game,
        player: {
          ...state.game.player,
          health: playerHealth
        },
        interactions: {
          lastAction: getActionText('Player', damageTaken, playerHealth <= 0),
          whoseTurn: CharacterType.PLAYER
        },
        complete: playerHealth <= 0
      }
    }
  }

  public static takeDamageEnemy(state: IGameState): IGameState {
    const damageTaken = calculatePlayerDamage(30);
    const enemyHealth = (state.game.enemy.health - damageTaken < 0) ? 0 : state.game.enemy.health - damageTaken;
    return {
      game: {
        ...state.game,
        enemy: {
          ...state.game.enemy,
          health: enemyHealth
        },
        interactions: {
          lastAction: `Enemy took ${damageTaken} damage`,
          whoseTurn: CharacterType.ENEMY
        },
        complete: enemyHealth <= 0
      },
    }
  }
}
