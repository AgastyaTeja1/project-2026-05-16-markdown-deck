'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeckStore } from '@/store/deck';
import { getTheme } from '@/lib/themes';
import { exportToHtml, downloadHtml } from '@/lib/exportHtml';
import { encodeShareUrl } from '@/lib/utils';
import { DownloadIcon, CheckIcon, LinkIcon } from './Icons';
import { cn } from '@/lib/utils';

export function ExportMenu() {
  const { slides, themeId, transitionType, title, markdown } = useDeckStore();
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleExportHtml() {
    const theme = getTheme(themeId);
    const html = exportToHtml(slides, theme, title, transitionType);
    downloadHtml(html, title || 'presentation');
    setIsOpen(false);
  }

  async function handleCopyLink() {
    const url = encodeShareUrl(markdown, themeId, title);
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200',
          'glass border border-white/10 hover:border-purple-500/30 active:scale-95 text-slate-300'
        )}
        aria-label="Export options"
        aria-expanded={isOpen}
      >
        <DownloadIcon size={14} />
        <span className="hidden sm:inline">Export</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 mt-2 z-50 w-52"
          >
            <div className="glass-strong rounded-xl border border-white/10 shadow-2xl p-1.5">
              <p className="text-[10px] font-medium text-slate-500 px-2 py-1 uppercase tracking-wider">
                Export Options
              </p>

              <button
                onClick={handleExportHtml}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <DownloadIcon size={14} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-slate-200 font-medium">Download HTML</p>
                  <p className="text-[11px] text-slate-500">Self-contained, works offline</p>
                </div>
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all text-left"
              >
                <div
                  className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all',
                    copied ? 'bg-green-500/20' : 'bg-blue-500/20'
                  )}
                >
                  {copied ? (
                    <CheckIcon size={14} className="text-green-400" />
                  ) : (
                    <LinkIcon size={14} className="text-blue-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-slate-200 font-medium">
                    {copied ? 'Link Copied!' : 'Copy Share Link'}
                  </p>
                  <p className="text-[11px] text-slate-500">Encoded in URL</p>
                </div>
              </button>

              <div className="border-t border-white/5 mt-1 pt-1 px-3 py-1">
                <p className="text-[10px] text-slate-600">
                  {slides.length} slides · {themeId} theme
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
