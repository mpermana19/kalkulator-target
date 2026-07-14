"use client";

import { useState, useEffect } from "react";
import { Target, ArrowDown, ArrowUp, RefreshCw, Coins, Download } from "lucide-react";

type Mode = "targetToDaily" | "dailyToTarget";

export default function Home() {
  const [mode, setMode] = useState<Mode>("targetToDaily");
  const [amount, setAmount] = useState<string>("");
  const [years, setYears] = useState<number>(1);
  const [result, setResult] = useState<number | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstall, setShowInstall] = useState(false);

  useEffect(() => {
    // Listen untuk event sebelum install
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstall(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // Cek apakah udah terinstall
    const checkInstalled = () => {
      // @ts-ignore
      if (window.navigator?.standalone || window.matchMedia('(display-mode: standalone)').matches) {
        setShowInstall(false);
      }
    };

    checkInstalled();

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const result = await deferredPrompt.userChoice;
      if (result.outcome === "accepted") {
        setShowInstall(false);
      }
      setDeferredPrompt(null);
    }
  };

  const calculate = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert("Masukkan angka yang valid!");
      return;
    }

    const totalDays = years * 365;

    if (mode === "targetToDaily") {
      const perDay = numAmount / totalDays;
      setResult(perDay);
    } else {
      const total = numAmount * totalDays;
      setResult(total);
    }
  };

  const reset = () => {
    setAmount("");
    setResult(null);
  };

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col px-4 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20 mb-2.5">
          <Coins className="w-4 h-4 text-indigo-400" />
          <span className="text-indigo-300 text-xs font-medium">Kalkulator Target</span>
        </div>
        <h1 className="text-2xl font-bold text-white">Target Tabungan</h1>
        <p className="text-slate-400 text-sm mt-0.5">Hitung target nabung per hari</p>
      </div>

      {/* Tab Switch */}
      <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-1 border border-slate-700/50 mb-4">
        <div className="grid grid-cols-2 gap-1">
          <button
            onClick={() => { setMode("targetToDaily"); setResult(null); }}
            className={`py-2.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              mode === "targetToDaily"
                ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <ArrowDown className="w-3.5 h-3.5" />
            Target → Hari
          </button>
          <button
            onClick={() => { setMode("dailyToTarget"); setResult(null); }}
            className={`py-2.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              mode === "dailyToTarget"
                ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25"
                : "text-slate-400 hover:text-white hover:bg-slate-700/50"
            }`}
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Hari → Target
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
        <div className="space-y-4">
          {/* Input Amount */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1.5">
              {mode === "targetToDaily" ? "Total Target" : "Nabung Per Hari"}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">
                Rp
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full pl-9 pr-3 py-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white text-base placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all"
              />
            </div>
          </div>

          {/* Durasi */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-1.5">
              Durasi
            </label>
            <div className="flex gap-2">
              <select
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="flex-1 py-3 px-3 bg-slate-900/50 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all"
              >
                {[1, 2, 3, 4, 5].map((y) => (
                  <option key={y} value={y}>
                    {y} tahun
                  </option>
                ))}
              </select>
              <div className="flex items-center px-3 bg-slate-900/50 border border-slate-700 rounded-lg text-slate-400 text-xs whitespace-nowrap">
                {years * 365} hari
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-1">
            <button
              onClick={calculate}
              className="flex-1 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold rounded-lg transition-all shadow-lg shadow-indigo-500/25 active:scale-[0.97] flex items-center justify-center gap-2 text-sm"
            >
              <Target className="w-4 h-4" />
              Hitung
            </button>
            <button
              onClick={reset}
              className="py-3 px-4 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded-lg transition-all active:scale-[0.97]"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Result */}
      {result !== null && (
        <div className="mt-4 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-sm rounded-xl p-4 border border-indigo-500/30 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <p className="text-slate-300 text-sm text-center">
            {mode === "targetToDaily" ? "Kamu harus nabung per hari" : "Total terkumpul selama"}
          </p>
          <p className="text-slate-400 text-xs text-center">
            {years} tahun ({years * 365} hari)
          </p>
          <p className="text-2xl font-bold text-white text-center mt-2">
            {formatRupiah(result)}
          </p>
          <p className="text-slate-400 text-xs text-center mt-2 pt-2 border-t border-slate-700/50">
            {mode === "targetToDaily" 
              ? `Dari target ${formatRupiah(parseFloat(amount) || 0)}` 
              : `Nabung ${formatRupiah(parseFloat(amount) || 0)} / hari`}
          </p>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-6 pt-4 border-t border-slate-700/50 text-center">
        <p className="text-slate-500 text-[10px] tracking-wide">
          Dibuat oleh <span className="text-slate-400 font-medium">mpermana99</span>
        </p>
      </footer>

      {/* Floating Install Button */}
      {showInstall && (
        <button
          onClick={handleInstall}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-6 rounded-full shadow-2xl shadow-indigo-500/40 flex items-center gap-2 text-sm animate-bounce z-50 transition-all active:scale-[0.97]"
        >
          <Download className="w-4 h-4" />
          Install Aplikasi
        </button>
      )}
    </div>
  );
}