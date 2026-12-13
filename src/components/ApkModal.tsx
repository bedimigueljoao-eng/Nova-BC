import React, { useState, useEffect } from 'react';
import { Download, CheckCircle2, Sparkles, X, Smartphone, ShieldCheck } from 'lucide-react';

interface ApkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApkModal: React.FC<ApkModalProps> = ({ isOpen, onClose }) => {
  const [buildStep, setBuildStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setBuildStep(0);
      setIsCompleted(false);
      const timer1 = setTimeout(() => setBuildStep(1), 1000);
      const timer2 = setTimeout(() => setBuildStep(2), 2500);
      const timer3 = setTimeout(() => {
        setBuildStep(3);
        setIsCompleted(true);
      }, 4000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDownloadApk = () => {
    // Simulate APK download
    const blob = new Blob(["Simulated Android APK binary for Bac Bo Intelligence AI v2.4"], { type: "application/vnd.android.package-archive" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "BacBoIntelligenceAI_v2.4.apk";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-2xl">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-base text-white">Compilação APK Android</h2>
            <p className="text-xs text-slate-400">Bac Bo Intelligence AI v2.4 PRO</p>
          </div>
        </div>

        <div className="space-y-3 mb-6 bg-slate-950/80 p-4 rounded-xl border border-slate-800 font-mono text-xs">
          <div className={`flex items-center space-x-2 ${buildStep >= 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
            <CheckCircle2 className={`w-4 h-4 ${buildStep >= 0 ? 'opacity-100' : 'opacity-0'}`} />
            <span>Inicializar Gradle & Kotlin Coroutines...</span>
          </div>
          <div className={`flex items-center space-x-2 ${buildStep >= 1 ? 'text-emerald-400' : 'text-slate-500'}`}>
            <CheckCircle2 className={`w-4 h-4 ${buildStep >= 1 ? 'opacity-100' : 'opacity-0'}`} />
            <span>Compilar Motores Bayesianos e Machine Learning...</span>
          </div>
          <div className={`flex items-center space-x-2 ${buildStep >= 2 ? 'text-emerald-400' : 'text-slate-500'}`}>
            <CheckCircle2 className={`w-4 h-4 ${buildStep >= 2 ? 'opacity-100' : 'opacity-0'}`} />
            <span>Empacotar Room Database & Interface Jetpack Compose...</span>
          </div>
          <div className={`flex items-center space-x-2 ${buildStep >= 3 ? 'text-emerald-400' : 'text-slate-500'}`}>
            <CheckCircle2 className={`w-4 h-4 ${buildStep >= 3 ? 'opacity-100' : 'opacity-0'}`} />
            <span>Assinatura Digital APK Release Concluída com Sucesso!</span>
          </div>
        </div>

        {isCompleted ? (
          <button
            onClick={handleDownloadApk}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-600/30 text-xs flex items-center justify-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" />
            DESCARREGAR APK INSTÁVEL (.APK)
          </button>
        ) : (
          <div className="text-center py-3 text-slate-400 text-xs flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 animate-spin text-emerald-400" />
            <span>A compilar pacote nativo Android...</span>
          </div>
        )}
      </div>
    </div>
  );
};
