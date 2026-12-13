import React from 'react';
import { LayoutDashboard, PlusCircle, Grid, Cpu, Camera, BarChart3, ShieldAlert, Settings } from 'lucide-react';

export type TabType = 'dashboard' | 'input' | 'grid' | 'ml' | 'ocr' | 'backtest' | 'risk' | 'settings';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'dashboard' as TabType, label: 'Main', icon: LayoutDashboard },
    { id: 'input' as TabType, label: 'Register', icon: PlusCircle },
    { id: 'grid' as TabType, label: 'Grid', icon: Grid },
    { id: 'ml' as TabType, label: 'AI Lab', icon: Cpu },
    { id: 'ocr' as TabType, label: 'OCR Import', icon: Camera },
    { id: 'backtest' as TabType, label: 'Tests', icon: BarChart3 },
    { id: 'risk' as TabType, label: 'Risk', icon: ShieldAlert },
    { id: 'settings' as TabType, label: 'Config', icon: Settings },
  ];

  return (
    <nav className="bg-slate-900 border-t border-slate-800 py-2 px-1 flex items-center justify-around sticky bottom-0 z-30 shadow-2xl overflow-x-auto">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all min-w-[56px] ${
              isActive
                ? 'text-blue-400 bg-blue-500/10 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-blue-400 scale-110' : 'text-slate-400'}`} />
            <span className="text-[10px] tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
