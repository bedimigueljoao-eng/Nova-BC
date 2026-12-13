import { RoundRecord } from '../types';

export const INITIAL_ROUNDS: RoundRecord[] = [
  { id: 'r1', timestamp: Date.now() - 3600000 * 5, winner: 'blue', playerSum: 8, bankerSum: 5, playerDice: [4, 4], bankerDice: [2, 3], isImported: true },
  { id: 'r2', timestamp: Date.now() - 3600000 * 4.8, winner: 'red', playerSum: 6, bankerSum: 9, playerDice: [3, 3], bankerDice: [4, 5], isImported: true },
  { id: 'r3', timestamp: Date.now() - 3600000 * 4.5, winner: 'blue', playerSum: 11, bankerSum: 7, playerDice: [5, 6], bankerDice: [3, 4], isImported: true },
  { id: 'r4', timestamp: Date.now() - 3600000 * 4.2, winner: 'blue', playerSum: 9, bankerSum: 4, playerDice: [4, 5], bankerDice: [1, 3], isImported: true },
  { id: 'r5', timestamp: Date.now() - 3600000 * 3.9, winner: 'tie', playerSum: 7, bankerSum: 7, playerDice: [3, 4], bankerDice: [3, 4], isImported: true },
  { id: 'r6', timestamp: Date.now() - 3600000 * 3.5, winner: 'red', playerSum: 5, bankerSum: 10, playerDice: [2, 3], bankerDice: [4, 6], isImported: true },
  { id: 'r7', timestamp: Date.now() - 3600000 * 3.0, winner: 'red', playerSum: 6, bankerSum: 8, playerDice: [3, 3], bankerDice: [3, 5], isImported: true },
  { id: 'r8', timestamp: Date.now() - 3600000 * 2.5, winner: 'blue', playerSum: 10, bankerSum: 6, playerDice: [4, 6], bankerDice: [2, 4], isImported: true },
  { id: 'r9', timestamp: Date.now() - 3600000 * 2.0, winner: 'blue', playerSum: 7, bankerSum: 5, playerDice: [3, 4], bankerDice: [2, 3], isImported: true },
  { id: 'r10', timestamp: Date.now() - 3600000 * 1.5, winner: 'blue', playerSum: 8, bankerSum: 6, playerDice: [4, 4], bankerDice: [2, 4], isImported: true }
];
