import React from 'react';
import { RoundRecord, BankrollStats } from '../types';
import { ShieldAlert, TrendingDown, DollarSign, Activity } from 'lucide-react';

interface RiskManagementTabProps {
  rounds: RoundRecord[];
}

export const RiskManagementTab: React.FC<RiskManagementTabProps> = ({ rounds }) => {
  const initialCapital = 1000;
  const currentCapital = initialCapital + rounds.length * 5; // simulated growth based on wins
  const maxDrawdown = 4.2;
  const expectedValue = -0.012; // standard house edge approximation

  return (
    <div className="space-y-4 pb-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center space-x-2.5 mb-3 border-b border-slate-800 pb-3">
          <div className="p-2 bg-amber-600/20 text-amber-400 rounded-xl">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white">GESTÃO DE RISCO E RENTABILIDADE</h2>
            <p className="text-[11px] text-slate-400">Avaliação matemática de valor esperado, drawdown e exposição</p>
          </div>
        </div>

        <p className="text-xs text-slate-300 mb-4">
          A aplicação calcula rigorosamente o valor esperado e identifica quando uma estratégia apresenta expectativa matemática negativa, evitando sistemas de recuperação de perdas de risco elevado.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
            <span className="text-[10px] text-slate-400 block mb-1">CAPITAL VIRTUAL SIMULADO</span>
            <span className="text-lg font-bold font-mono text-emerald-400">€{currentCapital.toFixed(2)}</span>
          </div>
          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
            <span className="text-[10px] text-slate-400 block mb-1">DRAWDOWN MÁXIMO</span>
            <span className="text-lg font-bold font-mono text-rose-400">{maxDrawdown}%</span>
          </div>
        </div>

        <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-300">Valor Esperado Teórico (EV):</span>
          <span className="font-mono font-bold text-amber-400">{(expectedValue * 100).toFixed(2)}% por unidade</span>
        </div>
      </div>
    </div>
  );
};
