import React from 'react';
import { RoundRecord } from '../types';
import { Grid as GridIcon, Trash2, ArrowUpDown, Sparkles } from 'lucide-react';

interface SmartGridTabProps {
  rounds: RoundRecord[];
  onRemoveLastRound: () => void;
}

export const SmartGridTab: React.FC<SmartGridTabProps> = ({ rounds, onRemoveLastRound }) => {
  // Count statistics
  const total = rounds.length;
  const blueCount = rounds.filter(r => r.winner === 'blue').length;
  const redCount = rounds.filter(r => r.winner === 'red').length;
  const tieCount = rounds.filter(r => r.winner === 'tie').length;

  const bluePct = total > 0 ? (blueCount / total) * 100 : 0;
  const redPct = total > 0 ? (redCount / total) * 100 : 0;
  const tiePct = total > 0 ? (tieCount / total) * 100 : 0;

  return (
    <div className="space-y-4 pb-6">
      {/* Grid Header & Stats */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <GridIcon className="w-5 h-5 text-blue-400" />
            <h2 className="font-bold text-sm text-white">HISTÓRICO VISUAL INTELIGENTE (BEAD PLATE)</h2>
          </div>
          <button
            onClick={onRemoveLastRound}
            disabled={rounds.length === 0}
            className="bg-rose-600/20 hover:bg-rose-600/30 text-rose-400 border border-rose-500/30 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            <span>Remover Última</span>
          </button>
        </div>

        {/* Distribution Bar */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-blue-400">Azul: {blueCount} ({bluePct.toFixed(1)}%)</span>
            <span className="text-emerald-400">Empate: {tieCount} ({tiePct.toFixed(1)}%)</span>
            <span className="text-red-400">Vermelho: {redCount} ({redPct.toFixed(1)}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden flex">
            <div style={{ width: `${bluePct}%` }} className="bg-blue-500 h-full transition-all" />
            <div style={{ width: `${tiePct}%` }} className="bg-emerald-500 h-full transition-all" />
            <div style={{ width: `${redPct}%` }} className="bg-red-500 h-full transition-all" />
          </div>
        </div>

        {/* Visual Bead Plate Grid */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 overflow-x-auto min-h-[220px]">
          {rounds.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-500 text-xs">
              <Sparkles className="w-8 h-8 mb-2 opacity-40" />
              Nenhum resultado registado na grelha.
            </div>
          ) : (
            <div className="grid grid-cols-10 gap-2 min-w-[500px]">
              {rounds.map((r, idx) => {
                const isBlue = r.winner === 'blue';
                const isRed = r.winner === 'red';
                return (
                  <div
                    key={r.id || idx}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center font-bold text-xs shadow-md border transition-transform hover:scale-105 ${
                      isBlue
                        ? 'bg-blue-600/20 text-blue-300 border-blue-500/40 shadow-blue-500/10'
                        : isRed
                        ? 'bg-red-600/20 text-red-300 border-red-500/40 shadow-red-500/10'
                        : 'bg-emerald-600/20 text-emerald-300 border-emerald-500/40 shadow-emerald-500/10'
                    }`}
                  >
                    <span className="text-[10px] font-mono text-slate-400">#{idx + 1}</span>
                    <span className="text-sm font-extrabold font-mono">
                      {isBlue ? r.playerSum : isRed ? r.bankerSum : r.playerSum}
                    </span>
                    <span className="text-[9px] uppercase tracking-tighter opacity-80">
                      {isBlue ? 'Azul' : isRed ? 'Verm' : 'Emp'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Chronological List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <h3 className="font-bold text-xs text-white uppercase tracking-wider">Sequência Cronológica Detalhada</h3>
          <span className="text-[10px] text-slate-400 font-mono">Total: {rounds.length} jogadas</span>
        </div>

        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
          {rounds.slice().reverse().map((r, index) => {
            const roundNumber = rounds.length - index;
            return (
              <div
                key={r.id}
                className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-2.5 flex items-center justify-between text-xs"
              >
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-slate-400">#{roundNumber}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase ${
                      r.winner === 'blue'
                        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                        : r.winner === 'red'
                        ? 'bg-red-600/20 text-red-400 border border-red-500/30'
                        : 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    {r.winner}
                  </span>
                </div>
                <div className="text-slate-300 font-mono text-[11px]">
                  <span>Jogador: {r.playerSum}</span>
                  <span className="mx-2 text-slate-500">|</span>
                  <span>Banqueiro: {r.bankerSum}</span>
                  {r.isImported && (
                    <span className="ml-2 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded text-[9px]">
                      Importado
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
