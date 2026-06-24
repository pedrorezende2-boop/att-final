import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Image as ImageIcon, Smile, BarChart2, Globe, Sparkles, Wand2 } from 'lucide-react';
import { UserProfile } from '../types';
import { refineText, AI_PERSONAS, AIPersona } from '../utils/aiRefiner';
import { playGlitchSound, playTick, playPublishSound } from '../utils/audio';

interface ComposePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onPublishPost: (content: string, image?: string) => void;
}

const ATTACHMENT_PRESETS = [
  {
    id: 'none',
    name: 'No Image',
    url: ''
  },
  {
    id: 'fluid',
    name: 'Liquid Holographic',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'paris',
    name: 'Paris Dusk',
    url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'tokyo',
    name: 'Tokyo Neon',
    url: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'terminal',
    name: 'Cyber terminal',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  }
];

export default function ComposePostModal({
  isOpen,
  onClose,
  userProfile,
  onPublishPost,
}: ComposePostModalProps) {
  const [content, setContent] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);
  const [showAiDrawer, setShowAiDrawer] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [aiError, setAiError] = useState('');

  if (!isOpen) return null;

  const MAX_CHARACTERS = 280;

  const handlePublish = () => {
    if (!content.trim()) return;
    onPublishPost(content, selectedImage || undefined);
    setContent('');
    setSelectedImage('');
    onClose();
  };

  const insertEmoji = (emoji: string) => {
    setContent(prev => prev + emoji);
    setShowEmojis(false);
  };

  const handleRefineStyle = (persona: AIPersona) => {
    if (!content.trim()) {
      setAiError('Please draft some basic ideas above first!');
      return;
    }
    setAiError('');
    setIsRefining(true);
    playGlitchSound();
    setTimeout(() => {
      const refined = refineText(content, persona);
      setContent(refined);
      setIsRefining(false);
      setShowAiDrawer(false);
    }, 650);
  };

  const emojis = ['⚡', '📐', '🏙️', '✨', '💻', '🔥', '🤖', '👾', '🌈', '🎨'];

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-start justify-center p-4 pt-16 md:pt-28" id="compose-modal-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        id="compose-modal-container"
        className="bg-frenchy-surface border border-frenchy-border-subtle w-full max-w-lg rounded-xl overflow-hidden shadow-2xl flex flex-col"
      >
        {/* Modal Top Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-frenchy-border-subtle">
          <button
            onClick={onClose}
            className="text-frenchy-muted hover:text-white p-1.5 hover:bg-frenchy-surface-elevated rounded-full transition-colors cursor-pointer"
            id="close-compose-btn"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-1.5 text-xs text-frenchy-primary font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Crafting Draft
          </div>
        </div>

        {/* Edit Form Area */}
        <div className="p-4 flex gap-3">
          {/* Avatar column */}
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-frenchy-border-subtle flex-shrink-0"
          />

          <div className="flex-1 min-w-0 flex flex-col">
            {/* Audience indicator */}
            <div className="flex items-center gap-1 text-[11px] font-bold text-frenchy-primary bg-[#2f2fe4]/10 rounded-full w-fit px-2.5 py-1 leading-none mb-3">
              <Globe className="w-3 h-3" />
              Everyone can reply
            </div>

            {/* Content Input Textarea */}
            <textarea
              id="compose-textarea"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value.substring(0, MAX_CHARACTERS))}
              placeholder="What is buzzing in design?"
              className="bg-transparent text-white placeholder-frenchy-muted border-none outline-none resize-none text-[16px] leading-relaxed w-full focus:ring-0 focus:outline-none"
            />

            {/* Selected Image Preview segment */}
            {selectedImage && (
              <div className="mt-3 relative rounded-lg overflow-hidden border border-frenchy-border-subtle max-h-48 group">
                <img
                  src={selectedImage}
                  alt="Draft attachment"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedImage('')}
                  className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 text-white rounded-full p-1.5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Quick Image Presets Drawer */}
            <div className="mt-4 flex flex-col gap-1.5 border-t border-frenchy-border-subtle/40 pt-3">
              <span className="text-[11px] font-mono font-bold text-frenchy-muted uppercase tracking-wider">
                Attach Creative Visual Asset:
              </span>
              <div className="flex flex-wrap gap-2 py-0.5">
                {ATTACHMENT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => setSelectedImage(preset.url)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      (selectedImage === preset.url || (!selectedImage && preset.id === 'none'))
                        ? 'bg-frenchy-primary text-white font-bold'
                        : 'bg-frenchy-surface-elevated text-frenchy-muted hover:text-white'
                    }`}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            {/* AI Persona Drawer Option Panel */}
            {showAiDrawer && (
              <div className="mt-3.5 bg-frenchy-surface-elevated/40 border border-frenchy-border-subtle rounded-xl p-3.5 space-y-3" id="ai-persona-selection-panel">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-display font-extrabold text-[#c0c1ff] uppercase tracking-wide text-xs">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    Frenchy AI style polishers
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowAiDrawer(false)} 
                    className="text-frenchy-muted hover:text-white text-xs cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>

                {aiError && (
                  <div className="text-xs text-red-400 font-mono font-medium">{aiError}</div>
                )}

                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(AI_PERSONAS) as AIPersona[]).map((persona) => {
                    const info = AI_PERSONAS[persona];
                    return (
                      <button
                        key={persona}
                        type="button"
                        id={`ai-persona-${persona}`}
                        disabled={isRefining}
                        onClick={() => handleRefineStyle(persona)}
                        className="p-2.5 rounded-lg bg-frenchy-surface hover:bg-frenchy-primary/20 border border-frenchy-border-subtle/30 hover:border-frenchy-primary text-left transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer flex flex-col gap-1"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-white text-xs">
                          <span>{info.emoji}</span>
                          <span>{info.name}</span>
                        </div>
                        <span className="text-[10px] text-frenchy-muted leading-tight">{info.desc}</span>
                      </button>
                    );
                  })}
                </div>

                {isRefining && (
                  <div className="flex items-center gap-2 text-xs font-mono text-frenchy-primary-dim py-1">
                    <div className="w-3.5 h-3.5 border-2 border-frenchy-primary border-t-transparent rounded-full animate-spin" />
                    <span>Synchronizing neural design tokens...</span>
                  </div>
                )}
              </div>
            )}

            {/* Footer controllers */}
            <div className="flex justify-between items-center mt-5 pt-3 border-t border-frenchy-border-subtle/40">
              <div className="flex items-center gap-1.5 relative">
                {/* Emoji popover toggler */}
                <button
                  type="button"
                  id="compose-emoji-btn"
                  onClick={() => setShowEmojis(!showEmojis)}
                  className="p-2 text-frenchy-primary-dim hover:text-white hover:bg-frenchy-surface-elevated rounded-full transition-colors cursor-pointer"
                  title="Insert snappy emojis"
                >
                  <Smile className="w-5 h-5" />
                </button>

                {/* AI Refine button */}
                <button
                  type="button"
                  id="toggle-ai-refiner-btn"
                  onClick={() => {
                    playTick();
                    setShowAiDrawer(!showAiDrawer);
                    setShowEmojis(false);
                  }}
                  className={`p-2 rounded-full transition-all cursor-pointer flex items-center justify-center ${
                    showAiDrawer 
                      ? 'bg-frenchy-primary text-white scale-110 shadow-md shadow-frenchy-primary/30' 
                      : 'text-frenchy-primary-dim hover:text-white hover:bg-frenchy-surface-elevated'
                  }`}
                  title="Refine style with AI assist"
                >
                  <Wand2 className="w-5 h-5" />
                </button>

                {/* Snappy Emojis Overlay */}
                {showEmojis && (
                  <div className="absolute bottom-12 left-0 bg-frenchy-surface-container border border-frenchy-border-subtle rounded-lg p-2 flex gap-1.5 shadow-xl z-20">
                    {emojis.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => insertEmoji(em)}
                        className="text-base hover:scale-125 transition-transform p-1 cursor-pointer"
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Character counting & Post submit */}
              <div className="flex items-center gap-4">
                <span className={`text-xs font-mono font-medium ${
                  content.length > MAX_CHARACTERS - 20 ? 'text-red-400 font-bold' : 'text-frenchy-muted'
                }`}>
                  {content.length}/{MAX_CHARACTERS}
                </span>

                <button
                  id="submit-post-btn"
                  onClick={handlePublish}
                  disabled={!content.trim()}
                  className={`px-5 py-2 rounded-full font-bold text-sm tracking-wide transition-all ${
                    content.trim()
                      ? 'bg-frenchy-primary text-white hover:bg-frenchy-primary-hover shadow-md cursor-pointer'
                      : 'bg-frenchy-surface-elevated text-frenchy-muted cursor-not-allowed border border-frenchy-border-subtle/35'
                  }`}
                >
                  Post
                </button>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
