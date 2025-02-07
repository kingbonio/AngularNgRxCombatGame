import { IPlayer } from "../state/game.selector";
import {HEALTH_POTION_EFFECTIVENESS, PLAYER_MAX_HEALTH} from "../data/constants";


export const takeHealthPotion = (playerState: IPlayer): IPlayer => {
  if (playerState.healthPotions > 0 && playerState.health < PLAYER_MAX_HEALTH) {
    return {
      ...playerState,
      healthPotions: playerState.healthPotions - 1,
      health: (playerState.health + HEALTH_POTION_EFFECTIVENESS > PLAYER_MAX_HEALTH) ? PLAYER_MAX_HEALTH : playerState.health + HEALTH_POTION_EFFECTIVENESS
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

// const getPlayerDamage = (baseDamage: number, currentHealth: number): number => {
//   const calculatedDamage = calculatePlayerDamage(baseDamage);

//   return (currentHealth - calculatedDamage < 0) ? 0 : currentHealth - calculatedDamage;
// }
