export const calculateDamage = (baseDamage: number): number => {
  const random = Math.random();
  return Math.floor(baseDamage * random);
}
