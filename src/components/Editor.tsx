'use client';

import { useRef, useCallback, useEffect } from 'react';
import { useDeckStore } from '@/store/deck';
import { cn } from '@/lib/utils';

function getLineNumbers(value: string): number[] {
  const count = value.split('\n').length;
  return Array.from({ length: count }, (_, i) => i + 1);
}

interface Props {
  className?: string;
}

export function Editor({ className }: Props) {
  const { markdown, setMarkdown, setEditorFocused } = useDeckStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumRef = useRef<HTMLDivElement>(null);

  const syncScroll = useCallback(() => {
    if (!textareaRef.current || !lineNumRef.current) return;
    lineNumRef.current.scrollTop = textareaRef.current.scrollTop;
  }, []);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.addEventListener('scroll', syncScroll);
    return () => ta.removeEventListener('scroll', syncScroll);
  }, [syncScroll]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget;

    if (e.key === 'Tab') {
      e.preventDefault();
      const { selectionStart, selectionEnd, value } = ta;
      const newValue = value.slice(0, selectionStart) + '  ' + value.slice(selectionEnd);
      setMarkdown(newValue);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = selectionStart + 2;
      });
    }

    if (e.key === 'Enter') {
      const { selectionStart, value } = ta;
      const lineStart = value.lastIndexOf('\n', selectionStart - 1) + 1;
      const currentLine = value.slice(lineStart, selectionStart);
      const listMatch = currentLine.match(/^(\s*)([-*+]|\d+\.)\s/);

      if (listMatch) {
        e.preventDefault();
        const indent = listMatch[1];
        const bullet = listMatch[2];
        const nextBullet = /\d+/.test(bullet) ? `${parseInt(bullet) + 1}.` : bullet;
        const insertion = `\n${indent}${nextBullet} `;
        const newValue = value.slice(0, selectionStart) + insertion + value.slice(selectionStart);
        setMarkdown(newValue);
        requestAnimationFrame(() => {
          ta.selectionStart = ta.selectionEnd = selectionStart + insertion.length;
        });
      }
    }
  }, [setMarkdown]);

  const lineNumbers = getLineNumbers(markdown);

  return (
    <div className={cn('flex flex-col h-full', className)}>
      {/* Editor header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-xs text-slate-500 ml-1 font-mono">slides.md</span>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-600">
          <span>{lineNumbers.length} lines</span>
          <span>{markdown.length} chars</span>
        </div>
      </div>

      {/* Editor body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Line numbers */}
        <div
          ref={lineNumRef}
          className="select-none overflow-hidden flex-shrink-0"
          style={{
            width: '3rem',
            paddingTop: '0.75rem',
            paddingRight: '0.5rem',
            background: 'rgba(0,0,0,0.2)',
            borderRight: '1px solid rgba(255,255,255,0.04)',
          }}
          aria-hidden="true"
        >
          {lineNumbers.map((n) => (
            <div
              key={n}
              className="text-right font-mono text-slate-600 leading-[1.7]"
              style={{ fontSize: 13 }}
            >
              {n}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <div className="flex-1 relative overflow-hidden">
          <textarea
            ref={textareaRef}
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            onFocus={() => setEditorFocused(true)}
            onBlur={() => setEditorFocused(false)}
            onKeyDown={handleKeyDown}
            className="editor-textarea p-3"
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            placeholder="# Your Presentation Title&#10;&#10;Write your first slide here...&#10;&#10;---&#10;&#10;## Second Slide&#10;&#10;Add more content!"
            aria-label="Markdown editor"
          />
        </div>
      </div>

      {/* Editor footer — syntax hints */}
      <div className="px-4 py-1.5 border-t border-white/5 flex-shrink-0">
        <div className="flex flex-wrap gap-3 text-[10px] text-slate-600">
          <span>
            <code className="text-slate-500"># H1</code> heading
          </span>
          <span>
            <code className="text-slate-500">---</code> new slide
          </span>
          <span>
            <code className="text-slate-500">**bold**</code>
          </span>
          <span>
            <code className="text-slate-500">```lang</code> code
          </span>
          <span>
            <code className="text-slate-500">&gt; quote</code>
          </span>
          <span>
            <code className="text-slate-500">&lt;!-- notes: ... --&gt;</code> notes
          </span>
        </div>
      </div>
    </div>
  );
}
