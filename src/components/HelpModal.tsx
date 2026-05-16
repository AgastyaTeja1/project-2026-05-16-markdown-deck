'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from './Icons';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { key: '→ / Space', action: 'Next slide' },
  { key: '←', action: 'Previous slide' },
  { key: 'P', action: 'Presenter mode' },
  { key: '?', action: 'Toggle help' },
  { key: 'Esc', action: 'Exit presenter mode' },
  { key: 'T', action: 'Pause/resume timer (in presenter)' },
];

const SYNTAX = [
  { code: '# Title', desc: 'Large heading (slide title)' },
  { code: '## Subtitle', desc: 'Medium heading' },
  { code: '---', desc: 'New slide separator' },
  { code: '**bold** / *italic*', desc: 'Text formatting' },
  { code: '- item', desc: 'Bullet list' },
  { code: '1. item', desc: 'Numbered list' },
  { code: '> blockquote', desc: 'Quote block' },
  { code: '```lang\\ncode```', desc: 'Code block with syntax highlighting' },
  { code: '| col | col |', desc: 'Tables (GFM style)' },
  { code: '<!-- notes: text -->', desc: 'Speaker notes' },
];

export function HelpModal({ isOpen, onClose }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              className="glass-strong rounded-2xl border border-white/10 shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <h2 className="text-lg font-bold text-white">Markdown Deck — Help</h2>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  aria-label="Close help"
                >
                  <XIcon size={18} />
                </button>
              </div>

              <div className="p-6 grid md:grid-cols-2 gap-6">
                {/* Keyboard shortcuts */}
                <div>
                  <h3 className="text-sm font-semibold text-purple-400 mb-3 uppercase tracking-wider">
                    Keyboard Shortcuts
                  </h3>
                  <div className="space-y-2">
                    {SHORTCUTS.map(({ key, action }) => (
                      <div key={key} className="flex items-center justify-between gap-3">
                        <kbd className="px-2 py-0.5 rounded bg-white/10 border border-white/10 text-xs font-mono text-slate-300">
                          {key}
                        </kbd>
                        <span className="text-sm text-slate-400 text-right">{action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Markdown syntax */}
                <div>
                  <h3 className="text-sm font-semibold text-blue-400 mb-3 uppercase tracking-wider">
                    Markdown Syntax
                  </h3>
                  <div className="space-y-2">
                    {SYNTAX.map(({ code, desc }) => (
                      <div key={code} className="flex flex-col gap-0.5">
                        <code className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded">
                          {code}
                        </code>
                        <span className="text-xs text-slate-500 ml-1">{desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 border-t border-white/5 pt-4">
                <p className="text-xs text-slate-500 text-center">
                  Your work auto-saves locally. Use{' '}
                  <kbd className="px-1 rounded bg-white/10 text-slate-400">Save</kbd> to persist.
                  Export to share.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
