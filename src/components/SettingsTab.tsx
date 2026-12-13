import React, { useState } from 'react';
import { AppSettings, RoundRecord } from '../types';
import { Settings, Download, RefreshCw, Github, ShieldCheck, HardDrive, Check } from 'lucide-react';

interface SettingsTabProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  rounds: RoundRecord[];
  onResetData: () => void;
  onOpenApkModal: () => void;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  settings,
  onUpdateSettings,
  rounds,
  onResetData,
  onOpenApkModal
}) => {
  const [copied, setCopied] = useState(false);

  const workflowYaml = `name: Build Android APK (Bac Bo Intelligence AI)

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        distribution: 'temurin'
        java-version: '17'
    - name: Build APK with Gradle
      run: ./gradlew assembleRelease
    - name: Upload APK Artifact
      uses: actions/upload-artifact@v3
      with:
        name: app-release.apk
        path: app/build/outputs/apk/release/app-release.apk`;

  const handleCopyYaml = () => {
    navigator.clipboard.writeText(workflowYaml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(rounds, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `bac_bo_intelligence_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center space-x-2.5 mb-3 border-b border-slate-800 pb-3">
          <div className="p-2 bg-slate-800 text-slate-300 rounded-xl">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white">CONFIGURAÇÕES E GERADOR DE APK</h2>
            <p className="text-[11px] text-slate-400">Compilação automática via GitHub Actions e gestão de dados</p>
          </div>
        </div>

        {/* APK Generation Button */}
        <div className="bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30 rounded-xl p-4 mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-xs text-white mb-1">Gerar APK Android Instalável</h3>
            <p className="text-[11px] text-slate-300">Compilar pacote nativo para instalação em dispositivos Android.</p>
          </div>
          <button
            onClick={onOpenApkModal}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30"
          >
            <Download className="w-4 h-4" />
            <span>Gerar APK</span>
          </button>
        </div>

        {/* GitHub Actions Workflow Section */}
        <div className="bg-slate-800/60 p-3.5 rounded-xl border border-slate-700 mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Github className="w-4 h-4 text-white" />
              <span className="font-bold text-xs text-white">Configuração GitHub Actions (YAML)</span>
            </div>
            <button
              onClick={handleCopyYaml}
              className="bg-slate-700 hover:bg-slate-600 text-slate-200 px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : null}
              <span>{copied ? 'Copiado!' : 'Copiar YAML'}</span>
            </button>
          </div>
          <pre className="bg-slate-950 text-[10px] text-slate-300 p-2.5 rounded-lg overflow-x-auto font-mono">
            {workflowYaml}
          </pre>
        </div>

        {/* Backup & Export */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={handleExportJson}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-slate-700"
          >
            <HardDrive className="w-4 h-4 text-blue-400" />
            <span>Exportar JSON</span>
          </button>
          <button
            onClick={onResetData}
            className="bg-rose-950/40 hover:bg-rose-900/40 text-rose-300 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-rose-500/30"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reiniciar Dados</span>
          </button>
        </div>
      </div>
    </div>
  );
};
