import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Copy, Check, RotateCcw, Award, Info, Settings, Moon, Globe, Volume2, VolumeX } from 'lucide-react';
import { setMutedState, getMutedState, playTick } from '../utils/audio';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onResetData: () => void;
}

const DESIGN_SYSTEM_TOKENS = [
  { group: 'Primary', list: [{ name: 'primary', hex: '#2F2FE4', desc: 'Active actions, badges & links' }, { name: 'primary-fixed', hex: '#E1E0FF', desc: 'Vibrant highlight accents' }] },
  { group: 'Neutral Base', list: [{ name: 'background', hex: '#080616', desc: 'Canvas backdrop base' }, { name: 'surface', hex: '#141122', desc: 'Feed & core card layouts' }, { name: 'surface-elevated', hex: '#1A1953', desc: 'Floating modules & overlays' }] },
  { group: 'Secondary & Accents', list: [{ name: 'secondary', hex: '#162E93', desc: 'Secondary triggers and buttons' }, { name: 'border-subtle', hex: '#2F2FE433', desc: 'Delicate glowing 1px lines' }] }
];

export default function SettingsModal({
  isOpen,
  onClose,
  onResetData,
}: SettingsModalProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [isMuted, setIsMuted] = useState(getMutedState());

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setMutedState(nextMuted);
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setTimeout(() => playTick(), 50);
    }
  };

  if (!isOpen) return null;

  const handleCopyCode = (hex: string, name: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedToken(name);
    setTimeout(() => setCopiedToken(null), 1800);
  };

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto" id="settings-modal-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-frenchy-surface border border-frenchy-border-subtle w-full max-w-lg rounded-xl overflow-hidden shadow-2xl flex flex-col my-8"
        id="settings-modal-container"
      >
        {/* Core Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-frenchy-border-subtle bg-frenchy-surface-container/60">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-frenchy-primary animate-spin-slow" />
            <h2 className="text-white font-display font-extrabold text-lg tracking-tight">
              Frenchy Studio & Design Tokens
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-frenchy-muted hover:text-white p-1.5 hover:bg-frenchy-surface-elevated rounded-full transition-all cursor-pointer"
            id="close-settings-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content body wrapper */}
        <div className="p-5 overflow-y-auto max-h-[70vh] space-y-6 flex flex-col text-sm leading-relaxed">
          
          {/* Design System Statement */}
          <div className="bg-frenchy-primary/10 border border-frenchy-border-subtle rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-white font-bold text-[15px]">
              <Award className="w-4.5 h-4.5 text-frenchy-primary-dim" fill="currentColor" />
              Minimalist High-Contrast Microblogging Spec
            </div>
            <p className="text-frenchy-muted text-xs leading-relaxed">
              This application has been meticulously handcoded from the ground up to follow the 
              <strong> Frenchy Design System Tokens</strong>. It is fully responsive, 
              lightweight, and uses custom Inter & JetBrains Mono typography pairings.
            </p>
          </div>

          {/* Color Tokens Inspect Grid */}
          <div className="space-y-3.5">
            <h3 className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5 border-b border-frenchy-border-subtle/50 pb-1.5">
              <Info className="w-4 h-4 text-frenchy-primary-dim" />
              Aesthetic Color Code Tokens
            </h3>

            {DESIGN_SYSTEM_TOKENS.map((group, gIdx) => (
              <div key={gIdx} className="space-y-2">
                <span className="text-[11px] font-mono font-bold text-frenchy-muted uppercase tracking-widest block mt-3">
                  {group.group}
                </span>

                <div className="grid grid-cols-1 gap-2.5">
                  {group.list.map((token) => (
                    <div
                      key={token.name}
                      onClick={() => handleCopyCode(token.hex, token.name)}
                      className="group border border-frenchy-border-subtle/40 rounded p-2.5 flex items-center justify-between hover:bg-frenchy-surface-elevated/40 hover:border-frenchy-primary/30 transition-all cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded border border-white/10 flex-shrink-0 shadow-inner"
                          style={{ backgroundColor: token.hex }}
                        />
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-xs text-white font-bold">{token.name}</span>
                            <span className="font-mono text-[11px] text-frenchy-primary-dim font-medium bg-frenchy-primary/15 px-1.5 py-0.5 rounded">
                              {token.hex}
                            </span>
                          </div>
                          <span className="text-frenchy-muted text-xs">{token.desc}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="text-frenchy-muted group-hover:text-white transition-colors"
                        id={`copy-btn-${token.name}`}
                      >
                        {copiedToken === token.name ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sounds system setting */}
          <div className="border-t border-frenchy-border-subtle pt-5 space-y-3" id="sounds-settings-section">
            <h3 className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5">
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-400 animate-pulse" />
              ) : (
                <Volume2 className="w-4 h-4 text-frenchy-primary-dim" />
              )}
              Tactile Sound Synthesizer
            </h3>
            <p className="text-frenchy-muted text-xs leading-relaxed">
              Synthesizes real-time sound frequencies for tab changes, posting, replying, and liking states. On by default.
            </p>
            <button
              onClick={handleToggleMute}
              className={`px-4 py-2.5 rounded-full font-bold text-xs flex items-center gap-2 border transition-all cursor-pointer outline-none focus:outline-none ${
                isMuted
                  ? 'bg-rose-500/10 hover:bg-rose-500/15 text-rose-400 border-rose-500/20'
                  : 'bg-frenchy-primary/10 hover:bg-frenchy-primary/20 text-[#c0c1ff] border-frenchy-border-subtle'
              }`}
              id="toggle-sounds-mute-btn"
            >
              {isMuted ? 'Unmute design gestures sound' : 'Mute design gestures sound'}
            </button>
          </div>

          {/* System Control Actions */}
          <div className="border-t border-frenchy-border-subtle pt-5 space-y-4">
            <h3 className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5">
              <RotateCcw className="w-4 h-4 text-frenchy-primary-dim" />
              Workspace Reset & Backups
            </h3>
            
            <p className="text-frenchy-muted text-xs">
              If you wish to purge customized posts or profile metrics and restore clean initial state settings, click below:
            </p>

            {showConfirmReset ? (
              <div className="p-3.5 rounded border border-amber-500/25 bg-amber-500/5 flex flex-col gap-3">
                <span className="text-amber-300 text-xs font-bold font-mono">Are you absolutely sure you want to clear stored state?</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      onResetData();
                      setShowConfirmReset(false);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded text-xs transition-colors cursor-pointer"
                    id="confirm-reset-btn"
                  >
                    Yes, reset state
                  </button>
                  <button
                    onClick={() => setShowConfirmReset(false)}
                    className="px-3 py-1.5 bg-frenchy-surface-elevated text-white font-bold rounded text-xs transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirmReset(true)}
                className="px-4 py-2 bg-frenchy-surface-elevated hover:bg-rose-500/10 hover:text-rose-400 text-white font-bold rounded text-xs flex items-center gap-2 border border-frenchy-border-subtle transition-all cursor-pointer outline-none focus:outline-none"
                id="reset-state-drawer-btn"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restore Pristine Mock Data
              </button>
            )}
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 border-t border-frenchy-border-subtle bg-frenchy-surface-container/30 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-1.5 bg-frenchy-primary text-white font-bold text-xs rounded-full hover:bg-frenchy-primary-hover shadow transition-colors cursor-pointer"
          >
            Acknowledge Spec
          </button>
        </div>
      </motion.div>
    </div>
  );
}
