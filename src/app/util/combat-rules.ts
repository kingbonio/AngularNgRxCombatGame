export const calculatePlayerDamage = (baseDamage: number): number => {
  const random = Math.random();
  const finalDamage = Math.floor(baseDamage * random);
  return finalDamage;
}

export const calculateEnemyDamage = (baseDamage: number): number => {
  const random = Math.random();
  const finalDamage = Math.floor(baseDamage * random);
  return finalDamage;
}
