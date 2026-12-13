export type GameResult = 'blue' | 'red' | 'tie';

export interface RoundRecord {
  id: string;
  timestamp: number;
  winner: GameResult;
  playerSum: number; // 2 to 12
  bankerSum: number; // 2 to 12
  playerDice: [number, number];
  bankerDice: [number, number];
  isImported?: boolean;
}

export interface Prediction {
  roundIndex: number;
  regular: {
    prediction: GameResult;
    probability: number;
    strategyName: string;
    correct?: boolean;
  };
  master: {
    prediction: GameResult | null;
    probability: number;
    strategyName: string;
    triggered: boolean;
    correct?: boolean;
  };
  modelsUsed: {
    bayesianProb: number;
    markovProb: number;
    entropy: number;
    neuralScore: number;
  };
}

export interface StrategyMetric {
  id: string;
  name: string;
  category: 'consecutive' | 'break' | 'column' | 'alternating' | 'combined';
  totalUses: number;
  wins: number;
  losses: number;
  accuracy: number;
  calibrationQuality: number;
  status: 'active' | 'test' | 'observation' | 'suspended';
}

export interface BankrollStats {
  initialCapital: number;
  currentCapital: number;
  totalBets: number;
  totalWins: number;
  totalLosses: number;
  maxDrawdown: number;
  expectedValue: number;
  history: { round: number; capital: number }[];
}

export interface AppSettings {
  blueColorName: string; // e.g. "Azul (Jogador)"
  redColorName: string; // e.g. "Vermelho (Banqueiro)"
  tieColorName: string; // e.g. "Empate"
  defaultBetSize: number;
  mobileFrame: boolean;
  soundEnabled: boolean;
}
