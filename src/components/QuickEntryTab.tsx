import React, { useState } from 'react';
import { RoundRecord, GameResult } from '../types';
import { PlusCircle, Dices, Shield, Check, Sparkles, RefreshCw } from 'lucide-react';

interface QuickEntryTabProps {
  onAddRound: (round: Omit<RoundRecord, 'id' | 'timestamp'>) => void;
  lastRound: RoundRecord | null;
}

export const QuickEntryTab: React.FC<QuickEntryTabProps> = ({ onAddRound, lastRound }) => {
  const [entryMode, setEntryMode] = useState<'quick' | 'complete'>('quick');

  // Quick mode state
  const [selectedColor, setSelectedColor] = useState<GameResult>('blue');
  const [selectedSum, setSelectedSum] = useState<number>(7);

  // Complete mode state
  const [playerDice1, setPlayerDice1] = useState<number>(3);
  const [playerDice2, setPlayerDice2] = useState<number>(4);
  const [bankerDice1, setBankerDice1] = useState<number>(2);
  const [bankerDice2, setBankerDice2] = useState<number>(5);

  const sums = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In quick mode, estimate dice
    const d1 = Math.floor(selectedSum / 2);
    const d2 = selectedSum - d1;
    const oppSum = Math.max(2, Math.min(12, selectedSum + (selectedColor === 'blue' ? -1 : 1)));
    const oppD1 = Math.floor(oppSum / 2);
    const oppD2 = oppSum - oppD1;

    const playerSum = selectedColor === 'blue' ? selectedSum : oppSum;
    const bankerSum = selectedColor === 'red' ? selectedSum : oppSum;

    onAddRound({
      winner: selectedColor,
      playerSum,
      bankerSum,
      playerDice: [d1, d2],
      bankerDice: [oppD1, oppD2],
      isImported: false
    });
  };

  const handleCompleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const playerSum = playerDice1 + playerDice2;
    const bankerSum = bankerDice1 + bankerDice2;

    let winner: GameResult = 'tie';
    if (playerSum > bankerSum) winner = 'blue';
    else if (bankerSum > playerSum) winner = 'red';
    else winner = 'tie';

    onAddRound({
      winner,
      playerSum,
      bankerSum,
      playerDice: [playerDice1, playerDice2],
      bankerDice: [bankerDice1, bankerDice2],
      isImported: false
    });
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <PlusCircle className="w-5 h-5 text-blue-400" />
            <h2 className="font-bold text-sm text-white">INTRODUÇÃO MANUAL DE RESULTADOS</h2>
          </div>
          {/* Mode switch */}
          <div className="flex bg-slate-800 p-1 rounded-xl border border-slate-700">
            <button
              type="button"
              onClick={() => setEntryMode('quick')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                entryMode === 'quick' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Modo Rápido
            </button>
            <button
              type="button"
              onClick={() => setEntryMode('complete')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                entryMode === 'complete' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Modo Completo
            </button>
          </div>
        </div>

        {entryMode === 'quick' ? (
          <form onSubmit={handleQuickSubmit} className="space-y-5">
            {/* Color Selector */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                1. Seleccionar a Cor Vencedora (ou Empate)
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedColor('blue')}
                  className={`py-3 px-4 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all border ${
                    selectedColor === 'blue'
                      ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-600/30 scale-105'
                      : 'bg-slate-800/80 text-blue-400 border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-blue-400 inline-block mb-0.5" />
                  AZUL (JOGADOR)
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedColor('red')}
                  className={`py-3 px-4 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all border ${
                    selectedColor === 'red'
                      ? 'bg-red-600 text-white border-red-400 shadow-lg shadow-red-600/30 scale-105'
                      : 'bg-slate-800/80 text-red-400 border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-red-400 inline-block mb-0.5" />
                  VERMELHO (BANQUEIRO)
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedColor('tie')}
                  className={`py-3 px-4 rounded-xl font-bold text-xs flex flex-col items-center justify-center gap-1 transition-all border ${
                    selectedColor === 'tie'
                      ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg shadow-emerald-600/30 scale-105'
                      : 'bg-slate-800/80 text-emerald-400 border-slate-700 hover:bg-slate-800'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block mb-0.5" />
                  EMPATE
                </button>
              </div>
            </div>

            {/* Sum Numeric Bar (2 to 12) */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-2">
                2. Seleccionar a Soma dos Dados (2 a 12)
              </label>
              <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5">
                {sums.map(sum => (
                  <button
                    key={sum}
                    type="button"
                    onClick={() => setSelectedSum(sum)}
                    className={`py-3 rounded-xl font-bold font-mono text-sm transition-all border ${
                      selectedSum === sum
                        ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white border-blue-400 shadow-lg shadow-blue-500/30 scale-105'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {sum}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Sparkles className="w-4 h-4" />
              CONFIRMAR E REGISTAR RESULTADO
            </button>
          </form>
        ) : (
          <form onSubmit={handleCompleteSubmit} className="space-y-4">
            <p className="text-xs text-slate-400 mb-2">
              Modo Completo: Introduza os valores dos dados de cada lado para cálculo automático da soma e vencedor.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                <span className="text-xs font-bold text-blue-400 block mb-2">Lado Jogador (Azul)</span>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Dado 1 (1-6)</label>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      value={playerDice1}
                      onChange={e => setPlayerDice1(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono text-center text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Dado 2 (1-6)</label>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      value={playerDice2}
                      onChange={e => setPlayerDice2(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono text-center text-sm"
                    />
                  </div>
                </div>
                <div className="text-xs text-slate-300 mt-2 text-right">
                  Soma: <strong className="text-blue-400 font-mono text-sm">{playerDice1 + playerDice2}</strong>
                </div>
              </div>

              <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
                <span className="text-xs font-bold text-red-400 block mb-2">Lado Banqueiro (Vermelho)</span>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Dado 1 (1-6)</label>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      value={bankerDice1}
                      onChange={e => setBankerDice1(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono text-center text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Dado 2 (1-6)</label>
                    <input
                      type="number"
                      min="1"
                      max="6"
                      value={bankerDice2}
                      onChange={e => setBankerDice2(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-mono text-center text-sm"
                    />
                  </div>
                </div>
                <div className="text-xs text-slate-300 mt-2 text-right">
                  Soma: <strong className="text-red-400 font-mono text-sm">{bankerDice1 + bankerDice2}</strong>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 text-sm mt-4"
            >
              <Sparkles className="w-4 h-4" />
              CALCULAR E REGISTAR JOGADA
            </button>
          </form>
        )}
      </div>

      {/* Last Registered Feedback */}
      {lastRound && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <h3 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Último Registo Efectuado</h3>
          <div className="flex items-center justify-between bg-slate-800/60 p-3 rounded-xl border border-slate-700">
            <div className="flex items-center space-x-3">
              <span className={`w-4 h-4 rounded-full ${lastRound.winner === 'blue' ? 'bg-blue-500' : lastRound.winner === 'red' ? 'bg-red-500' : 'bg-emerald-500'}`} />
              <div>
                <span className="text-xs font-bold text-white uppercase">{lastRound.winner}</span>
                <span className="text-[11px] text-slate-400 ml-2">Jogador: {lastRound.playerSum} | Banqueiro: {lastRound.bankerSum}</span>
              </div>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 font-semibold flex items-center gap-1">
              <Check className="w-3 h-3" /> Registado
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
