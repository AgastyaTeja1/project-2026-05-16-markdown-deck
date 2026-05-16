export const DEFAULT_MARKDOWN = `# Welcome to Markdown Deck ✨

The fastest way to create beautiful presentations
from plain Markdown

<!-- notes: Welcome everyone! This is the intro slide. Remember to greet the audience. -->

---

## What is Markdown Deck?

Write slides in Markdown — get beautiful presentations

- ✍️ **Live editor** — see changes instantly as you type
- 🎨 **6 stunning themes** — Midnight, Sunrise, Ocean, Forest, Neon, Minimal
- ⚡ **4 transitions** — Fade, Slide, Zoom, Flip
- 🎤 **Presenter mode** — timer, speaker notes, upcoming slide preview
- 📤 **Export to HTML** — self-contained, works offline

<!-- notes: Briefly walk through each bullet. Demo the theme switcher live! -->

---

## How to Navigate

### Keyboard shortcuts

| Key | Action |
|-----|--------|
| \`→\` / \`Space\` | Next slide |
| \`←\` | Previous slide |
| \`P\` | Presenter mode |
| \`?\` | Help |

Click **▶ Present** to enter fullscreen presentation mode

<!-- notes: Show the keyboard shortcuts live. -->

---

## Beautiful Code Blocks

\`\`\`typescript
interface Slide {
  title: string;
  content: string;
  notes?: string;
}

function createPresentation(slides: Slide[]): void {
  console.log(\`🎨 Building \${slides.length} slides...\`);
  slides.forEach((slide, i) => {
    console.log(\`  Slide \${i + 1}: \${slide.title}\`);
  });
}
\`\`\`

Syntax highlighting for **30+ languages** built in

<!-- notes: Point out the syntax highlighting. Support for TypeScript, Python, Rust, Go, and more. -->

---

## Separate Slides with \`---\`

\`\`\`markdown
# Slide One

Your content here

---

# Slide Two

More content here

---

# Slide Three

Even more content!
\`\`\`

> **Tip:** Add \`<!-- notes: your notes here -->\` anywhere in a slide for speaker notes

---

## Writing Tips

### Make your slides pop

1. **One idea per slide** — don't overcrowd
2. Use **big, bold headings** for main points
3. Let whitespace breathe
4. Code blocks auto-highlight — specify the language
5. Blockquotes make great pull quotes

> "The best slide deck is the one that amplifies your words, not replaces them."

---

# Start Building Now 🚀

Delete all this content and write your own presentation.

**Press \`---\` between slides**

Choose your theme → Click **Present** → Share the URL

*Made with ❤️ using Markdown Deck*

<!-- notes: Thank the audience. Share the GitHub repo URL. Open for Q&A. -->
`;
