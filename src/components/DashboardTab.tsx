import React from 'react';
import { RoundRecord, Prediction } from '../types';
import { Award, TrendingUp, AlertCircle, CheckCircle2, XCircle, Zap, Shield, Activity, BarChart2 } from 'lucide-react';

interface DashboardTabProps {
  rounds: RoundRecord[];
  currentPrediction: Prediction | null;
  predictionsHistory: Prediction[];
}

export const DashboardTab: React.FC<DashboardTabProps> = ({
  rounds,
  currentPrediction,
  predictionsHistory
}) => {
  // Calculate total wins/losses from history vs predictions
  let totalPredictions = 0;
  let correctRegular = 0;
  let masterPredictions = 0;
  let correctMaster = 0;

  predictionsHistory.forEach((pred, idx) => {
    if (idx < rounds.length) {
      const actualWinner = rounds[idx].winner;
      totalPredictions++;
      if (pred.regular.prediction === actualWinner) correctRegular++;
      if (pred.master.triggered && pred.master.prediction) {
        masterPredictions++;
        if (pred.master.prediction === actualWinner) correctMaster++;
      }
    }
  });

  const regAccuracy = totalPredictions > 0 ? (correctRegular / totalPredictions) * 100 : 50.0;
  const masterAccuracy = masterPredictions > 0 ? (correctMaster / masterPredictions) * 100 : 0.0;

  const last5 = predictionsHistory.slice(-5).reverse();

  // Color badge helper
  const getColorBadge = (winner: string) => {
    switch (winner) {
      case 'blue':
        return <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-2.5 py-1 rounded-lg font-bold text-xs">AZUL (JOGADOR)</span>;
      case 'red':
        return <span className="bg-red-600/20 text-red-400 border border-red-500/30 px-2.5 py-1 rounded-lg font-bold text-xs">VERMELHO (BANQUEIRO)</span>;
      default:
        return <span className="bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-lg font-bold text-xs">EMPATE</span>;
    }
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Top Banner / Status */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-slate-900 border border-blue-500/20 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-yellow-400 animate-bounce" />
            <h2 className="font-bold text-sm text-white tracking-wide">MOTOR DE PREVISÃO EM TEMPO REAL</h2>
          </div>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
            MODELO ATIVO
          </span>
        </div>
        <p className="text-xs text-slate-300">
          A cada resultado introduzido, o laboratório recalcula Bayesianas, Cadeias de Markov e Entropia instantaneamente.
        </p>
      </div>

      {/* APOSTA REGULAR: MAIN ENGINE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-blue-600/20 rounded-xl text-blue-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">APOSTA REGULAR (MOTOR PRINCIPAL)</h3>
              <p className="text-[11px] text-slate-400">Previsão obrigatória em cada jogada</p>
            </div>
          </div>
          <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded-lg border border-blue-500/20">
            {regAccuracy.toFixed(1)}% Acertos
          </span>
        </div>

        {currentPrediction ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] text-slate-400 font-medium">PRÓXIMA PREVISÃO</span>
              <div className="my-2">
                {getColorBadge(currentPrediction.regular.prediction)}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300 mt-1">
                <span>Probabilidade Estimada:</span>
                <span className="font-bold text-blue-400 font-mono text-sm">
                  {(currentPrediction.regular.probability * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[11px] text-slate-400 font-medium">ESTRATÉGIA UTILIZADA</span>
              <div className="my-2">
                <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/20 px-2 py-1 rounded border border-indigo-500/30">
                  {currentPrediction.regular.strategyName}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300 mt-1">
                <span>Total de Amostras:</span>
                <span className="font-bold font-mono text-slate-200">{rounds.length} jogadas</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs">
            Introduz resultados para activar o motor de previsão.
          </div>
        )}
      </div>

      {/* APOSTA MASTER: SECONDARY ENGINE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-purple-600/20 rounded-xl text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">APOSTA MASTER (MOTOR SECUNDÁRIO)</h3>
              <p className="text-[11px] text-slate-400">Critérios estatísticos rigorosos e independentes</p>
            </div>
          </div>
          <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2 py-1 rounded-lg border border-purple-500/20">
            {masterAccuracy.toFixed(1)}% Acertos ({masterPredictions} sinais)
          </span>
        </div>

        {currentPrediction && currentPrediction.master.triggered && currentPrediction.master.prediction ? (
          <div className="bg-purple-950/20 border border-purple-500/30 rounded-xl p-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-purple-300 uppercase tracking-wider font-semibold">Sinal Master Confirmado</span>
              <div className="mt-1">
                {getColorBadge(currentPrediction.master.prediction)}
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Confiança:</span>
              <span className="text-sm font-bold text-purple-400 font-mono">
                {(currentPrediction.master.probability * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        ) : (
          <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-3 text-center">
            <p className="text-xs text-amber-400/90 font-medium flex items-center justify-center gap-1.5">
              <AlertCircle className="w-4 h-4" />
              SEM VANTAGEM ESTATÍSTICA IDENTIFICADA (Critérios Master não satisfeitos)
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              O motor Master aguarda confluência de alta probabilidade e baixa entropia para disparar.
            </p>
          </div>
        )}
      </div>

      {/* LAST 5 PREDICTIONS LIVE TRACKER */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="font-bold text-xs text-white">ANÁLISE DAS ÚLTIMAS 5 PREVISÕES</h3>
          </div>
          <span className="text-[10px] text-slate-400">Ciclo de Aprendizagem</span>
        </div>

        {last5.length > 0 ? (
          <div className="space-y-2">
            {last5.map((p, idx) => {
              const actual = rounds[p.roundIndex]?.winner;
              const isCorrect = actual ? p.regular.prediction === actual : null;
              return (
                <div key={idx} className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-2.5 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-slate-400">#{p.roundIndex + 1}</span>
                    <span className="text-slate-300">Previsto: <strong className="uppercase">{p.regular.prediction}</strong></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-slate-400">Real: <strong className="uppercase">{actual || '...'}</strong></span>
                    {isCorrect !== null && (
                      isCorrect ? (
                        <span className="flex items-center gap-1 text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                          <CheckCircle2 className="w-3.5 h-3.5" /> ACERTO
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-400 font-semibold bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                          <XCircle className="w-3.5 h-3.5" /> ERRO
                        </span>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-4 text-slate-500 text-xs">
            Ainda não há histórico suficiente para as últimas 5 previsões.
          </div>
        )}
      </div>

      {/* QUICK STATS CARDS */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <span className="text-[10px] text-slate-400 block mb-1">TOTAL PREVISÕES</span>
          <span className="text-lg font-bold font-mono text-white">{totalPredictions}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <span className="text-[10px] text-slate-400 block mb-1">TAXA ACERTO REGULAR</span>
          <span className="text-lg font-bold font-mono text-emerald-400">{regAccuracy.toFixed(1)}%</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
          <span className="text-[10px] text-slate-400 block mb-1">ENTROPIA RECENTE</span>
          <span className="text-lg font-bold font-mono text-cyan-400">
            {currentPrediction ? currentPrediction.modelsUsed.entropy : '0.00'}
          </span>
        </div>
      </div>
    </div>
  );
};
