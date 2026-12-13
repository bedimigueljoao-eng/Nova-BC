import React, { useState } from 'react';
import { RoundRecord } from '../types';
import { runBacktest } from '../utils/aiEngine';
import { BarChart3, Play, Sparkles, ShieldAlert, Award } from 'lucide-react';

interface BacktestingTabProps {
  rounds: RoundRecord[];
}

export const BacktestingTab: React.FC<BacktestingTabProps> = ({ rounds }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<ReturnType<typeof runBacktest> | null>(null);

  const handleRunBacktest = () => {
    setIsRunning(true);
    setTimeout(() => {
      const res = runBacktest(rounds);
      setResults(res);
      setIsRunning(false);
    }, 1000);
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center space-x-2.5 mb-3 border-b border-slate-800 pb-3">
          <div className="p-2 bg-purple-600/20 text-purple-400 rounded-xl">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white">LABORATÓRIO DE TESTES E SIMULAÇÕES (BACKTESTING)</h2>
            <p className="text-[11px] text-slate-400">Validação cronológica fora da amostra e simulações de Monte Carlo</p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-4">
          O backtesting avalia rigorosamente o desempenho passado das estratégias sem utilizar informações futuras, prevenindo o sobreajustamento (overfitting).
        </p>

        <button
          onClick={handleRunBacktest}
          disabled={isRunning || rounds.length < 5}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-purple-600/30 text-xs flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
        >
          {isRunning ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>A executar simulações estatísticas...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              <span>EXECUTAR BACKTESTING COMPLETO ({rounds.length} rondas)</span>
            </>
          )}
        </button>
      </div>

      {results && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="font-bold text-xs text-white uppercase tracking-wider border-b border-slate-800 pb-2">
            Relatório de Resultados do Backtesting
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 font-medium block mb-1">Aposta Regular (Out-of-Sample)</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-xs text-slate-300">Taxa de Acerto:</span>
                <span className="text-base font-bold font-mono text-emerald-400">
                  {(results.regularAccuracy * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xs text-slate-300">Acertos / Total:</span>
                <span className="text-xs font-mono text-slate-200">
                  {results.regularWins} / {results.totalRounds}
                </span>
              </div>
            </div>

            <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 font-medium block mb-1">Aposta Master (Critérios Rigorosos)</span>
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-xs text-slate-300">Taxa de Acerto:</span>
                <span className="text-base font-bold font-mono text-purple-400">
                  {(results.masterAccuracy * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xs text-slate-300">Sinais Válidos:</span>
                <span className="text-xs font-mono text-slate-200">{results.masterWins} acertos</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span className="text-slate-300 font-medium">Valor Esperado Estimado (EV):</span>
            </div>
            <span className={`font-mono font-bold ${results.evEstimate >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {(results.evEstimate * 100).toFixed(2)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
