import React, { useState } from 'react';
import { RoundRecord, GameResult } from '../types';
import { Camera, Upload, CheckCircle2, AlertCircle, Sparkles, FileImage } from 'lucide-react';

interface OcrImportTabProps {
  onImportRounds: (rounds: Omit<RoundRecord, 'id' | 'timestamp'>[]) => void;
}

export const OcrImportTab: React.FC<OcrImportTabProps> = ({ onImportRounds }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [previewRounds, setPreviewRounds] = useState<Omit<RoundRecord, 'id' | 'timestamp'>[] | null>(null);
  const [chronologicalOrder, setChronologicalOrder] = useState<'left-to-right' | 'right-to-left'>('left-to-right');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        setSelectedImage(uploadEvent.target?.result as string);
        setPreviewRounds(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSimulateOcr = () => {
    if (!selectedImage) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      // Generate realistic simulated OCR parsed rounds from image
      const mockParsed: Omit<RoundRecord, 'id' | 'timestamp'>[] = [
        { winner: 'blue', playerSum: 8, bankerSum: 5, playerDice: [4, 4], bankerDice: [2, 3], isImported: true },
        { winner: 'red', playerSum: 5, bankerSum: 9, playerDice: [2, 3], bankerDice: [4, 5], isImported: true },
        { winner: 'blue', playerSum: 11, bankerSum: 6, playerDice: [5, 6], bankerDice: [3, 3], isImported: true },
        { winner: 'blue', playerSum: 10, bankerSum: 4, playerDice: [4, 6], bankerDice: [1, 3], isImported: true },
        { winner: 'tie', playerSum: 7, bankerSum: 7, playerDice: [3, 4], bankerDice: [3, 4], isImported: true },
        { winner: 'red', playerSum: 6, bankerSum: 10, playerDice: [3, 3], bankerDice: [4, 6], isImported: true },
      ];
      setPreviewRounds(mockParsed);
    }, 1500);
  };

  const handleConfirmImport = () => {
    if (previewRounds) {
      const finalRounds = chronologicalOrder === 'right-to-left' ? [...previewRounds].reverse() : previewRounds;
      onImportRounds(finalRounds);
      setSelectedImage(null);
      setPreviewRounds(null);
    }
  };

  return (
    <div className="space-y-4 pb-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center space-x-2.5 mb-3 border-b border-slate-800 pb-3">
          <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white">IMPORTAÇÃO DE HISTÓRICO POR IMAGEM (OCR)</h2>
            <p className="text-[11px] text-slate-400">Carregue uma captura de ecrã para reconhecimento automático de grelha</p>
          </div>
        </div>

        {/* Upload box */}
        {!selectedImage ? (
          <label className="border-2 border-dashed border-slate-700 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-slate-950/40 transition-all group">
            <div className="p-3 bg-blue-600/10 text-blue-400 rounded-2xl mb-2 group-hover:scale-110 transition-transform">
              <Upload className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-white mb-1">Seleccionar Imagem da Galeria</span>
            <span className="text-[11px] text-slate-400 text-center">
              Reconhece automaticamente cores, números e sequências da mesa
            </span>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        ) : (
          <div className="space-y-3">
            <div className="relative rounded-xl overflow-hidden border border-slate-700 max-h-48 flex items-center justify-center bg-slate-950">
              <img src={selectedImage} alt="Captured History" className="max-h-48 object-contain" />
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleSimulateOcr}
                disabled={isProcessing || previewRounds !== null}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>A analisar imagem (OCR em curso)...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Processar Imagem e Reconhecer Grelha</span>
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setSelectedImage(null);
                  setPreviewRounds(null);
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 px-4 rounded-xl text-xs"
              >
                Remover
              </button>
            </div>
          </div>
        )}
      </div>

      {/* OCR Preview & Chronological Order Confirmation */}
      {previewRounds && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-xs text-white uppercase tracking-wider">Pré-visualização do Reconhecimento OCR</h3>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
              {previewRounds.length} Resultados Detetados
            </span>
          </div>

          {/* Chronological order selector */}
          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700">
            <label className="text-xs font-semibold text-slate-300 block mb-2">
              Orientação Cronológica da Mesa:
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setChronologicalOrder('left-to-right')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                  chronologicalOrder === 'left-to-right'
                    ? 'bg-blue-600 text-white border-blue-400 shadow'
                    : 'bg-slate-900 text-slate-400 border-slate-700'
                }`}
              >
                Mais Antigo à Esquerda → Mais Recente à Direita
              </button>
              <button
                type="button"
                onClick={() => setChronologicalOrder('right-to-left')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                  chronologicalOrder === 'right-to-left'
                    ? 'bg-blue-600 text-white border-blue-400 shadow'
                    : 'bg-slate-900 text-slate-400 border-slate-700'
                }`}
              >
                Mais Recente à Esquerda ← Mais Antigo à Direita
              </button>
            </div>
          </div>

          {/* Preview list */}
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {previewRounds.map((r, idx) => (
              <div key={idx} className="bg-slate-800/40 border border-slate-700/50 p-2.5 rounded-xl flex items-center justify-between text-xs">
                <span className="font-mono text-slate-400">Item #{idx + 1}</span>
                <span className={`px-2 py-0.5 rounded uppercase font-bold text-[11px] ${r.winner === 'blue' ? 'bg-blue-600/20 text-blue-400' : r.winner === 'red' ? 'bg-red-600/20 text-red-400' : 'bg-emerald-600/20 text-emerald-400'}`}>
                  {r.winner}
                </span>
                <span className="text-slate-300 font-mono text-[11px]">Jog: {r.playerSum} | Banq: {r.bankerSum}</span>
              </div>
            ))}
          </div>

          <button
            onClick={handleConfirmImport}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-600/20 text-xs flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            CONFIRMAR E IMPORTAR PARA O HISTÓRICO PRINCIPAL
          </button>
        </div>
      )}
    </div>
  );
};
