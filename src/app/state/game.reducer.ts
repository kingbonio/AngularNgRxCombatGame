import { createReducer, on } from '@ngrx/store';
import { takeDamage, heal, takeDamageEnemy, resetGame } from './game.actions';
import { initialState, IPlayer } from './game.selector';

export const gameReducer = createReducer(
  initialState,
  on(resetGame, (state) => {
    return {
      ...initialState
    }
  }),
  on(takeDamage, (state) => {
    return {
      game: {
        ...state.game,
        player: {
          ...state.game.player,
          health: (state.game.player.health - 10 < 0) ? 0 : state.game.player.health - 10
        },
        interactions: {
          lastAction: "Player took 10 damage"
        }
      }
    }
  }),
  on(heal, (state) => {
    return {
      game: {
        ...state.game,
        player: takeHealthPotion(state.game.player),
        interactions: {
          lastAction: "Player healed"
        }
      }
    }
  }),
  on(takeDamageEnemy, (state) => {
    return {
      game: {
        ...state.game,
        enemy: {
          ...state.game.enemy,
          health: (state.game.enemy.health - 10 < 0) ? 0 : state.game.enemy.health - 10
        },
        interactions: {
          lastAction: "Enemy took 10 damage"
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
