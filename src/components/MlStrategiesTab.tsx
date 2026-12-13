import React from 'react';
import { StrategyMetric, Prediction } from '../types';
import { Cpu, Brain, Activity, ShieldCheck, Zap, GitCommit, Layers } from 'lucide-react';

interface MlStrategiesTabProps {
  strategies: StrategyMetric[];
  currentPrediction: Prediction | null;
}

export const MlStrategiesTab: React.FC<MlStrategiesTabProps> = ({ strategies, currentPrediction }) => {
  return (
    <div className="space-y-4 pb-6">
      {/* ML Architecture Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center space-x-2.5 mb-2">
          <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl">
            <Brain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white">ARQUITETURA DE MACHINE LEARNING & IA</h2>
            <p className="text-[11px] text-slate-400">Modelos Bayesianos, Cadeias de Markov e Redes Neuronais</p>
          </div>
        </div>
        <p className="text-xs text-slate-300 mt-2">
          A aplicação utiliza múltiplos algoritmos em paralelo para calcular probabilidades, analisar entropia e atualizar dinamicamente o desempenho das estratégias.
        </p>
      </div>

      {/* Live Model Weights & Metrics */}
      {currentPrediction && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] text-slate-400 block mb-1">PROBABILIDADE BAYESIANA</span>
            <span className="text-base font-bold font-mono text-blue-400">
              {(currentPrediction.modelsUsed.bayesianProb * 100).toFixed(1)}%
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] text-slate-400 block mb-1">CADEIA DE MARKOV (2ª ORDEM)</span>
            <span className="text-base font-bold font-mono text-indigo-400">
              {(currentPrediction.modelsUsed.markovProb * 100).toFixed(1)}%
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] text-slate-400 block mb-1">ENTROPIA DE SHANNON</span>
            <span className="text-base font-bold font-mono text-cyan-400">
              {currentPrediction.modelsUsed.entropy}
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            <span className="text-[10px] text-slate-400 block mb-1">CLASSIFICADOR NEURONAL</span>
            <span className="text-base font-bold font-mono text-emerald-400">
              {(currentPrediction.modelsUsed.neuralScore * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      )}

      {/* Strategy Laboratory */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <h3 className="font-bold text-xs text-white uppercase tracking-wider">Laboratório de Estratégias e Padrões</h3>
          </div>
          <span className="text-[10px] text-slate-400">Avaliação Contínua</span>
        </div>

        <div className="space-y-3">
          {strategies.map(strat => (
            <div key={strat.id} className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-xs text-white">{strat.name}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-mono uppercase ${
                    strat.status === 'active'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : strat.status === 'test'
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  {strat.status}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs text-slate-300">
                <div>
                  <span className="text-[10px] text-slate-400 block">Categoria</span>
                  <span className="font-semibold uppercase text-[11px] text-indigo-300">{strat.category}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Taxa Acerto</span>
                  <span className="font-bold font-mono text-emerald-400">{(strat.accuracy * 100).toFixed(1)}%</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Calibração</span>
                  <span className="font-bold font-mono text-cyan-400">{(strat.calibrationQuality * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
