import type { ParsedSlide, Theme, TransitionType } from '@/types';

function buildSlideHtml(slide: ParsedSlide, theme: Theme, index: number, total: number): string {
  const vars = Object.entries(theme.vars)
    .map(([k, v]) => `${k}: ${v}`)
    .join('; ');

  return `
    <section class="slide" data-index="${index}" style="${vars}; font-family: ${theme.bodyFont}">
      <div class="slide-inner slide-layout-${slide.layout}">
        ${slide.html}
      </div>
      <div class="slide-footer">
        <span class="slide-counter">${index + 1} / ${total}</span>
      </div>
    </section>
  `;
}

export function exportToHtml(
  slides: ParsedSlide[],
  theme: Theme,
  title: string,
  _transition: TransitionType
): string {
  const slidesHtml = slides
    .map((s, i) => buildSlideHtml(s, theme, i, slides.length))
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)} — Markdown Deck</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background: #000;
      font-family: system-ui, sans-serif;
      overflow: hidden;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .presentation {
      width: 100vw;
      height: 100vh;
      position: relative;
      overflow: hidden;
    }

    .slide {
      position: absolute;
      inset: 0;
      display: none;
      flex-direction: column;
      background: var(--slide-bg);
      color: var(--slide-text);
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .slide.active {
      display: flex;
      opacity: 1;
    }

    .slide-inner {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: clamp(2rem, 8%, 6rem);
      overflow: hidden;
    }

    .slide-footer {
      padding: 1rem 2rem;
      text-align: right;
      color: var(--slide-subtext);
      font-size: 0.875rem;
      opacity: 0.6;
    }

    .slide-inner h1 {
      font-size: clamp(2rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1rem;
      color: var(--slide-heading);
    }

    .slide-inner h2 {
      font-size: clamp(1.5rem, 3.5vw, 2.5rem);
      font-weight: 700;
      margin-bottom: 0.75rem;
      color: var(--slide-heading);
    }

    .slide-inner h3 {
      font-size: clamp(1.2rem, 2.5vw, 1.875rem);
      font-weight: 600;
      margin-bottom: 0.5rem;
      color: var(--slide-accent);
    }

    .slide-inner p {
      font-size: clamp(1rem, 2vw, 1.5rem);
      line-height: 1.7;
      margin-bottom: 1rem;
      color: var(--slide-text);
    }

    .slide-inner ul, .slide-inner ol {
      font-size: clamp(1rem, 2vw, 1.375rem);
      line-height: 1.8;
      padding-left: 1.5rem;
      margin-bottom: 1rem;
    }

    .slide-inner li { margin-bottom: 0.35rem; }

    .slide-inner pre {
      background: var(--slide-code-bg);
      color: var(--slide-code-text);
      padding: 1.5rem;
      border-radius: 0.75rem;
      overflow: auto;
      font-size: clamp(0.8rem, 1.5vw, 1.1rem);
      border: 1px solid var(--slide-border);
      margin: 0.75rem 0;
    }

    .slide-inner code {
      font-family: 'JetBrains Mono', monospace;
    }

    .slide-inner :not(pre) > code {
      background: var(--slide-code-bg);
      color: var(--slide-accent);
      padding: 0.15em 0.4em;
      border-radius: 0.3rem;
      font-size: 0.85em;
    }

    .slide-inner blockquote {
      border-left: 4px solid var(--slide-quote-border);
      padding: 1rem 1.5rem;
      margin: 1rem 0;
      background: var(--slide-card);
      border-radius: 0 0.5rem 0.5rem 0;
    }

    .slide-inner blockquote p {
      font-size: clamp(1.2rem, 2.5vw, 1.875rem);
      font-style: italic;
    }

    .slide-inner a {
      color: var(--slide-link);
      text-decoration: underline;
    }

    .slide-inner strong { color: var(--slide-accent); font-weight: 700; }
    .slide-inner em { font-style: italic; }

    .slide-layout-title {
      align-items: center;
      text-align: center;
    }

    .slide-layout-quote {
      align-items: center;
      justify-content: center;
    }

    /* Controls */
    .controls {
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 1rem;
      background: rgba(0,0,0,0.6);
      padding: 0.75rem 1.5rem;
      border-radius: 3rem;
      backdrop-filter: blur(10px);
      z-index: 100;
      opacity: 0;
      transition: opacity 0.3s;
    }

    body:hover .controls { opacity: 1; }

    .btn {
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      cursor: pointer;
      font-size: 0.875rem;
      transition: background 0.2s;
    }

    .btn:hover { background: rgba(255,255,255,0.2); }

    .slide-num {
      color: rgba(255,255,255,0.6);
      font-size: 0.875rem;
      line-height: 2.5;
      min-width: 4rem;
      text-align: center;
    }

    /* hljs theme integration */
    .hljs-keyword, .hljs-selector-tag { color: #ff7b72; }
    .hljs-string, .hljs-attr { color: #a5d6ff; }
    .hljs-number, .hljs-literal { color: #79c0ff; }
    .hljs-comment { color: #8b949e; font-style: italic; }
    .hljs-function { color: #d2a8ff; }
    .hljs-title { color: #d2a8ff; }
    .hljs-built_in { color: #ffa657; }
    .hljs-type { color: #79c0ff; }
  </style>
</head>
<body>
  <div class="presentation">
    ${slidesHtml}
  </div>

  <div class="controls">
    <button class="btn" id="prevBtn" onclick="navigate(-1)">← Prev</button>
    <span class="slide-num" id="slideNum">1 / ${slides.length}</span>
    <button class="btn" id="nextBtn" onclick="navigate(1)">Next →</button>
    <button class="btn" onclick="toggleFullscreen()">⛶ Full</button>
  </div>

  <script>
    let current = 0;
    const slides = document.querySelectorAll('.slide');
    const total = slides.length;

    function show(index) {
      slides.forEach((s, i) => s.classList.toggle('active', i === index));
      document.getElementById('slideNum').textContent = (index + 1) + ' / ' + total;
      current = index;
    }

    function navigate(dir) {
      const next = Math.max(0, Math.min(total - 1, current + dir));
      show(next);
    }

    document.addEventListener('keydown', (e) => {
      if (['ArrowRight', 'ArrowDown', 'Space', 'PageDown'].includes(e.code)) navigate(1);
      if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.code)) navigate(-1);
      if (e.code === 'KeyF') toggleFullscreen();
    });

    function toggleFullscreen() {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen();
      else document.exitFullscreen();
    }

    show(0);
  </script>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadHtml(html: string, filename: string): void {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.html') ? filename : `${filename}.html`;
  a.click();
  URL.revokeObjectURL(url);
}
