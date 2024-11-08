import { createReducer, on } from '@ngrx/store';
import { attackPlayer as attackPlayer, heal, takeDamageEnemy, resetGame } from './game.actions';
import { initialState, IPlayer } from './game.selector';
import { calculatePlayerDamage } from '../rules/combat-rules';

export const gameReducer = createReducer(
  initialState,
  on(resetGame, (state) => {
    return {
      ...initialState
    }
  }),
  on(heal, (state) => {
    return {
      game: {
        ...state.game,
        player: takeHealthPotion(state.game.player),
        interactions: {
          lastAction: "Player healed",
          whoseTurn: "Enemy"
        }
      }
    }
  }),
  on(attackPlayer, (state) => {
    const damageTaken = calculatePlayerDamage(30);
    return {
      game: {
        ...state.game,
        player: {
          ...state.game.player,
          health: (state.game.player.health - damageTaken < 0) ? 0 : state.game.player.health - damageTaken
        },
        interactions: {
          lastAction: `Player took ${damageTaken} damage`,
          whoseTurn: "Player"
        }
      }
    }
  }),
  on(takeDamageEnemy, (state) => {
    const damageTaken = calculatePlayerDamage(30);
    return {
      game: {
        ...state.game,
        enemy: {
          ...state.game.enemy,
          health: (state.game.enemy.health - damageTaken < 0) ? 0 : state.game.enemy.health - damageTaken
        },
        interactions: {
          lastAction: `Enemy took ${damageTaken} damage`,
          whoseTurn: "Enemy"
        }
      }
    }
  })
)

const takeHealthPotion = (playerState: IPlayer): IPlayer => {
  if (playerState.healthPotions > 0 && playerState.health < 100) {
    return {
      ...playerState,
      healthPotions: playerState.healthPotions - 1,
      health: (playerState.health + 50 > 100) ? 100 : playerState.health + 50
    }
  } else {
    return playerState;
  }
}

const getPlayerDamage = (baseDamage: number, currentHealth: number): number => {
  const calculatedDamage = calculatePlayerDamage(baseDamage);

  return (currentHealth - calculatedDamage < 0) ? 0 : currentHealth - calculatedDamage;
}
