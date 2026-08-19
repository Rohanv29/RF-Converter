import React, { useState } from 'react';
import { Radio, Server, Settings, Check, RotateCcw, X } from 'lucide-react';

export function Navbar({ hardwareMode, onToggleMode, connected, backendUrl, onUpdateBackendUrl }) {
  const [showModal, setShowModal] = useState(false);
  const [urlInput, setUrlInput] = useState(backendUrl || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleOpenModal = () => {
    setUrlInput(backendUrl || '');
    setSavedSuccess(false);
    setShowModal(true);
  };

  const handleSaveUrl = (e) => {
    e.preventDefault();
    if (onUpdateBackendUrl) onUpdateBackendUrl(urlInput);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setShowModal(false);
    }, 1200);
  };

  const handleResetUrl = () => {
    if (onUpdateBackendUrl) onUpdateBackendUrl('');
    setUrlInput('');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setShowModal(false);
    }, 1200);
  };

  return (
    <header className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-md sticky top-0 z-50 px-4 lg:px-8 py-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

        {/* Branding & Subtitle */}
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              AI-Assisted Adaptive RF Converter
            </h1>
            <p className="text-xs text-slate-400 font-medium flex items-center gap-2 mt-0.5">
              <span>SDR</span> • <span>DSP</span> • <span>AI</span> • <span>Real-Time Monitoring</span>
            </p>
          </div>
        </div>

        {/* Right Action Bar */}
        <div className="flex items-center space-x-3">

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-medium">
            <button
              onClick={() => onToggleMode('SIMULATION')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                !hardwareMode
                  ? 'bg-emerald-500 text-slate-950 font-semibold shadow-sm shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              SIMULATION MODE
            </button>
            <button
              onClick={() => onToggleMode('HARDWARE')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                hardwareMode
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm shadow-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              HARDWARE MODE (SDR)
            </button>
          </div>

          {/* Connection & Backend Config Button */}
          <button
            onClick={handleOpenModal}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
              connected
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/60'
                : 'bg-amber-950/60 border-amber-500/40 text-amber-300 hover:bg-amber-900/60'
            }`}
            title="Configure Render/Vercel Backend URL"
          >
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${connected ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${connected ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
            </span>
            <span>{connected ? 'WEBSOCKET ACTIVE' : 'REST POLLING'}</span>
            <Settings className="w-3.5 h-3.5 ml-1 text-slate-400 hover:text-white" />
          </button>
        </div>

      </div>

      {/* Backend Config Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Server className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Backend Connection Settings</h3>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-300 space-y-2">
              <p>
                Configure the backend server URL (e.g. your Render deployment URL).
              </p>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-200 block mb-0.5">Current Target URL:</span>
                <code className="text-emerald-400 font-mono break-all">{backendUrl || 'Default'}</code>
              </div>
            </div>

            <form onSubmit={handleSaveUrl} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Render Backend URL
                </label>
                <input
                  type="url"
                  placeholder="https://rf-converter-backend.onrender.com"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>

              {savedSuccess && (
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold">
                  <Check className="w-4 h-4" />
                  <span>Backend URL updated! Reconnecting...</span>
                </div>
              )}

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={handleResetUrl}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold flex items-center space-x-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET DEFAULT</span>
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition-all shadow-md shadow-emerald-500/20"
                >
                  SAVE & CONNECT
                </button>
              </div>
            </form>

            <div className="border-t border-slate-800 pt-3 text-[11px] text-slate-400 leading-relaxed">
              <span className="font-semibold text-slate-300">Vercel Environment Variable Setup:</span>
              <br />
              In your Vercel Project Settings → Environment Variables, add:
              <br />
              <code className="text-cyan-400">VITE_API_URL = https://your-backend-name.onrender.com</code>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
