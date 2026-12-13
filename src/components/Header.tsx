import React from 'react';
import { Smartphone, Monitor, Download, ShieldCheck, Cpu } from 'lucide-react';
import { AppSettings } from '../types';

interface HeaderProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  onOpenApkModal: () => void;
  totalRounds: number;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onUpdateSettings,
  onOpenApkModal,
  totalRounds
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-md">
      {/* Android Status Bar Simulation */}
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Cpu className="w-5 h-5 text-white animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-bold text-base tracking-wide bg-gradient-to-r from-blue-400 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
              BAC BO INTELLIGENCE AI
            </h1>
            <span className="text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded font-mono">
              v2.4 PRO
            </span>
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            Android ML Lab • {totalRounds} Rounds Recorded
          </p>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() =>
            onUpdateSettings({ ...settings, mobileFrame: !settings.mobileFrame })
          }
          className={`p-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
            settings.mobileFrame
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
          title="Toggle Android Device Frame"
        >
          {settings.mobileFrame ? (
            <>
              <Smartphone className="w-4 h-4" />
              <span className="hidden sm:inline">Phone Frame</span>
            </>
          ) : (
            <>
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">Expanded</span>
            </>
          )}
        </button>

        <button
          onClick={onOpenApkModal}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-emerald-600/20 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Build APK</span>
        </button>
      </div>
    </header>
  );
};
