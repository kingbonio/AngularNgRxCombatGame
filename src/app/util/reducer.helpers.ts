import { IPlayer } from "../state/game.selector";


export const takeHealthPotion = (playerState: IPlayer): IPlayer => {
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
