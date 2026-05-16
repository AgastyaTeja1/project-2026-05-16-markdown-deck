import type { LayoutType, ParsedSlide } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let markedInstance: any | null = null;
let initialized = false;

async function getMarked() {
  if (initialized && markedInstance) return markedInstance;
  const { marked } = await import('marked');
  const { markedHighlight } = await import('marked-highlight');
  const hljs = (await import('highlight.js')).default;

  marked.use(
    markedHighlight({
      langPrefix: 'hljs language-',
      highlight(code, lang) {
        const language = hljs.getLanguage(lang) ? lang : 'plaintext';
        return hljs.highlight(code, { language }).value;
      },
    })
  );

  marked.setOptions({ gfm: true, breaks: false });
  markedInstance = marked;
  initialized = true;
  return marked;
}

function detectLayout(raw: string): LayoutType {
  const lines = raw.trim().split('\n');
  const firstLine = lines[0] ?? '';
  const hasH1 = firstLine.startsWith('# ');
  const hasCode = raw.includes('```');
  const hasQuote = raw.includes('\n> ') || raw.startsWith('> ');
  const contentLines = lines.filter((l) => l.trim() && !l.startsWith('#')).length;

  if (hasCode) return 'code';
  if (hasQuote && contentLines <= 5) return 'quote';
  if (hasH1 && contentLines <= 3) return 'title';
  return 'default';
}

function extractNotes(raw: string): { content: string; notes: string } {
  const notesPattern = /<!--\s*notes?:\s*([\s\S]*?)\s*-->/gi;
  const notes: string[] = [];
  const content = raw.replace(notesPattern, (_, note: string) => {
    notes.push(note.trim());
    return '';
  });
  return { content: content.trim(), notes: notes.join('\n').trim() };
}

function extractTitle(raw: string): string {
  const match = raw.match(/^#+\s+(.+)/m);
  return match ? match[1].replace(/\*\*/g, '').trim() : 'Untitled Slide';
}

export async function parseMarkdown(markdown: string): Promise<ParsedSlide[]> {
  const marked = await getMarked();
  const rawSlides = markdown
    .split(/\n---\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return Promise.all(
    rawSlides.map(async (raw, index) => {
      const { content, notes } = extractNotes(raw);
      const title = extractTitle(content);
      const layout = detectLayout(content);
      const html = await marked(content);

      return {
        id: `slide-${index}-${Date.now()}`,
        index,
        raw: content,
        html: String(html),
        title,
        notes,
        layout,
      };
    })
  );
}

export function parseMarkdownSync(markdown: string): ParsedSlide[] {
  const rawSlides = markdown
    .split(/\n---\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  return rawSlides.map((raw, index) => {
    const { content, notes } = extractNotes(raw);
    const title = extractTitle(content);
    const layout = detectLayout(content);

    return {
      id: `slide-${index}`,
      index,
      raw: content,
      html: '',
      title,
      notes,
      layout,
    };
  });
}

export { detectLayout, extractNotes, extractTitle };
