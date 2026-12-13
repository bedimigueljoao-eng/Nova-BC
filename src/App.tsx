import React, { useState, useEffect } from 'react';
import { RoundRecord, Prediction, StrategyMetric, AppSettings } from './types';
import { INITIAL_ROUNDS } from './utils/initialData';
import { INITIAL_STRATEGIES, generatePrediction } from './utils/aiEngine';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { DashboardTab } from './components/DashboardTab';
import { QuickEntryTab } from './components/QuickEntryTab';
import { SmartGridTab } from './components/SmartGridTab';
import { MlStrategiesTab } from './components/MlStrategiesTab';
import { OcrImportTab } from './components/OcrImportTab';
import { BacktestingTab } from './components/BacktestingTab';
import { RiskManagementTab } from './components/RiskManagementTab';
import { SettingsTab } from './components/SettingsTab';
import { ApkModal } from './components/ApkModal';
import { Cpu, Wifi, Battery } from 'lucide-react';

export default function App() {
  const [rounds, setRounds] = useState<RoundRecord[]>(() => {
    const saved = localStorage.getItem('bac_bo_rounds');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_ROUNDS;
  });

  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [strategies, setStrategies] = useState<StrategyMetric[]>(INITIAL_STRATEGIES);
  const [settings, setSettings] = useState<AppSettings>({
    blueColorName: 'Azul (Jogador)',
    redColorName: 'Vermelho (Banqueiro)',
    tieColorName: 'Empate',
    defaultBetSize: 10,
    mobileFrame: true,
    soundEnabled: true
  });
  const [isApkModalOpen, setIsApkModalOpen] = useState(false);

  // Save rounds to localStorage
  useEffect(() => {
    localStorage.setItem('bac_bo_rounds', JSON.stringify(rounds));
  }, [rounds]);

  // Compute predictions history for all rounds
  const predictionsHistory: Prediction[] = rounds.map((_, idx) => {
    const subHistory = rounds.slice(0, idx);
    return generatePrediction(subHistory, idx);
  });

  const currentPrediction = rounds.length > 0 ? generatePrediction(rounds, rounds.length) : null;

  const handleAddRound = (newRoundData: Omit<RoundRecord, 'id' | 'timestamp'>) => {
    const newRecord: RoundRecord = {
      ...newRoundData,
      id: `r_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: Date.now()
    };
    setRounds(prev => [...prev, newRecord]);
    setActiveTab('dashboard'); // Return to main dashboard after registering
  };

  const handleImportRounds = (imported: Omit<RoundRecord, 'id' | 'timestamp'>[]) => {
    const newRecords: RoundRecord[] = imported.map((r, idx) => ({
      ...r,
      id: `import_${Date.now()}_${idx}`,
      timestamp: Date.now() - (imported.length - idx) * 60000
    }));
    setRounds(prev => [...prev, ...newRecords]);
    setActiveTab('dashboard');
  };

  const handleRemoveLastRound = () => {
    setRounds(prev => prev.slice(0, -1));
  };

  const handleResetData = () => {
    if (window.confirm('Tem certeza que deseja reiniciar todos os dados e histórico?')) {
      setRounds([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-0 sm:p-4 font-sans select-none overflow-x-hidden">
      {settings.mobileFrame ? (
        /* Android Phone Frame Wrapper */
        <div className="w-full max-w-md bg-slate-900 sm:rounded-[40px] sm:border-[8px] sm:border-slate-800 shadow-2xl sm:shadow-blue-500/10 flex flex-col h-[100vh] sm:h-[880px] overflow-hidden relative">
          
          {/* Android Top Notch / Status Bar */}
          <div className="bg-slate-900 text-slate-400 text-[10px] px-6 py-2 flex items-center justify-between border-b border-slate-800/60 z-40 select-none">
            <span className="font-mono">04:31</span>
            <div className="w-24 h-4 bg-slate-950 rounded-full mx-auto absolute left-1/2 -translate-x-1/2 top-1.5 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-900 mr-2" />
              <div className="w-3 h-1 rounded-full bg-slate-800" />
            </div>
            <div className="flex items-center space-x-2 font-mono">
              <Wifi className="w-3 h-3" />
              <Battery className="w-3 h-3" />
            </div>
          </div>

          <Header
            settings={settings}
            onUpdateSettings={setSettings}
            onOpenApkModal={() => setIsApkModalOpen(true)}
            totalRounds={rounds.length}
          />

          {/* Main Scrollable Content */}
          <main className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'dashboard' && (
              <DashboardTab
                rounds={rounds}
                currentPrediction={currentPrediction}
                predictionsHistory={predictionsHistory}
              />
            )}
            {activeTab === 'input' && (
              <QuickEntryTab
                onAddRound={handleAddRound}
                lastRound={rounds[rounds.length - 1] || null}
              />
            )}
            {activeTab === 'grid' && (
              <SmartGridTab
                rounds={rounds}
                onRemoveLastRound={handleRemoveLastRound}
              />
            )}
            {activeTab === 'ml' && (
              <MlStrategiesTab
                strategies={strategies}
                currentPrediction={currentPrediction}
              />
            )}
            {activeTab === 'ocr' && (
              <OcrImportTab onImportRounds={handleImportRounds} />
            )}
            {activeTab === 'backtest' && (
              <BacktestingTab rounds={rounds} />
            )}
            {activeTab === 'risk' && (
              <RiskManagementTab rounds={rounds} />
            )}
            {activeTab === 'settings' && (
              <SettingsTab
                settings={settings}
                onUpdateSettings={setSettings}
                rounds={rounds}
                onResetData={handleResetData}
                onOpenApkModal={() => setIsApkModalOpen(true)}
              />
            )}
          </main>

          <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      ) : (
        /* Expanded Dashboard Layout */
        <div className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col h-[90vh] overflow-hidden">
          <Header
            settings={settings}
            onUpdateSettings={setSettings}
            onOpenApkModal={() => setIsApkModalOpen(true)}
            totalRounds={rounds.length}
          />
          <div className="flex flex-1 overflow-hidden">
            <div className="w-64 border-r border-slate-800 bg-slate-950/40 p-3 flex flex-col justify-between">
              <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
            </div>
            <main className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeTab === 'dashboard' && (
                <DashboardTab
                  rounds={rounds}
                  currentPrediction={currentPrediction}
                  predictionsHistory={predictionsHistory}
                />
              )}
              {activeTab === 'input' && (
                <QuickEntryTab
                  onAddRound={handleAddRound}
                  lastRound={rounds[rounds.length - 1] || null}
                />
              )}
              {activeTab === 'grid' && (
                <SmartGridTab
                  rounds={rounds}
                  onRemoveLastRound={handleRemoveLastRound}
                />
              )}
              {activeTab === 'ml' && (
                <MlStrategiesTab
                  strategies={strategies}
                  currentPrediction={currentPrediction}
                />
              )}
              {activeTab === 'ocr' && (
                <OcrImportTab onImportRounds={handleImportRounds} />
              )}
              {activeTab === 'backtest' && (
                <BacktestingTab rounds={rounds} />
              )}
              {activeTab === 'risk' && (
                <RiskManagementTab rounds={rounds} />
              )}
              {activeTab === 'settings' && (
                <SettingsTab
                  settings={settings}
                  onUpdateSettings={setSettings}
                  rounds={rounds}
                  onResetData={handleResetData}
                  onOpenApkModal={() => setIsApkModalOpen(true)}
                />
              )}
            </main>
          </div>
        </div>
      )}

      <ApkModal isOpen={isApkModalOpen} onClose={() => setIsApkModalOpen(false)} />
    </div>
  );
}
