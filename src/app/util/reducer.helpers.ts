import { ICharacter } from "../state/game.selector";
import {HEALTH_POTION_EFFECTIVENESS, PLAYER_MAX_HEALTH} from "../data/constants";


export const getPlayerHealAmount = (playerState: ICharacter): number => {
  if (playerState.health + HEALTH_POTION_EFFECTIVENESS > PLAYER_MAX_HEALTH) {
    return PLAYER_MAX_HEALTH - playerState.health;
  } else {
    return HEALTH_POTION_EFFECTIVENESS;
  }
}

export const takeHealthPotion = (playerState: ICharacter, healAmount: number): ICharacter => {
  if (playerState.healthPotions > 0 && playerState.health < PLAYER_MAX_HEALTH) {
    return {
      ...playerState,
      healthPotions: playerState.healthPotions - 1,
      health: playerState.health + healAmount
    }
  } else {
    return playerState;
  }
}

export const getActionText = (recipient: string, damage: number, endGame: boolean) => {
  if (endGame) {
    return `${recipient} has been slain!`;
  }

  return `${recipient} has taken ${damage} damage`
}
