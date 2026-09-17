# Word to PDF Converter

A privacy-focused, browser-based Word (.docx) to PDF converter. Your documents never leave your device — all conversion happens locally in your browser using JavaScript and WebAssembly.

## ✨ Features

- **100% Client-Side**: No server uploads, no APIs, no cloud processing
- **Privacy First**: Files never leave your device — verified via browser DevTools Network tab
- **Drag & Drop**: Simple file upload with drag-and-drop support
- **Format Preservation**: Maintains text, headings, lists, tables, images, and basic formatting
- **PDF Preview**: View generated PDF before downloading
- **Accessible**: WCAG 2.1 AA compliant, keyboard navigable, screen reader friendly
- **Responsive**: Works on desktop and mobile browsers
- **Lightweight**: ~200KB gzipped, loads instantly

## 🔒 Privacy Guarantee

This application makes a strong privacy claim that is technically enforced:

- **No network requests** containing document data
- **No server-side processing** — conversion runs entirely in your browser
- **No analytics** on document content
- **No temporary storage** — files exist only in memory during conversion
- **Works offline** after initial load (service worker caches assets)

Verify yourself: Open DevTools → Network tab → Convert a document → Observe zero requests with file data.

## 📦 Supported Formats

| Format | Support | Notes |
|--------|---------|-------|
| `.docx` | ✅ Full | Primary format, best fidelity |
| `.doc` | ❌ Not supported | Legacy binary format requires server-side conversion |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone and install
git clone <repository-url>
cd word-to-pdf
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

### Development Commands

```bash
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Type-check and build for production
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check
```

## 🏗 Architecture

### Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (utility-first, no runtime)
- **DOCX Parsing**: [mammoth.js](https://github.com/mwilliamson/mammoth.js) — converts .docx to HTML
- **PDF Generation**: [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) — HTML to PDF via html2canvas + jsPDF
- **Icons**: [Phosphor Icons](https://phosphoricons.com/) — accessible SVG icons

### Conversion Pipeline

```
User selects .docx file
        │
        ▼
File API → ArrayBuffer (in-memory only)
        │
        ▼
mammoth.js → Parses DOCX XML → Semantic HTML
        │
        ▼
Enhanced HTML + Print CSS → Styled for PDF layout
        │
        ▼
html2pdf.js → html2canvas (rasterize) → jsPDF (generate)
        │
        ▼
Blob URL → Download / Preview
```

All steps execute in the main thread (Web Worker support planned for large documents).

### Project Structure

```
word-to-pdf/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── Icons.tsx          # Phosphor icon wrappers
│   │   ├── FileUpload.tsx         # Drag-drop + file selection
│   │   ├── ConversionProgress.tsx # Progress indicator
│   │   ├── ResultActions.tsx      # Download/Preview/Convert another
│   │   └── PDFPreview.tsx         # Modal PDF viewer
│   ├── hooks/
│   │   ├── useFileUpload.ts       # File handling state
│   │   └── useConversion.ts       # Conversion state machine
│   ├── utils/
│   │   ├── fileValidation.ts      # MIME, extension, size checks
│   │   └── conversion.ts          # mammoth + html2pdf pipeline
│   ├── App.tsx                    # Main application
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Tailwind + custom styles
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── .gitignore
```

## 🎨 Design System

### Colors (Light Theme)

| Token | Hex | Usage |
|-------|-----|-------|
| `primary-600` | `#486581` | Primary actions, borders |
| `accent-600` | `#16a34a` | CTAs, success states |
| `surface-50` | `#fafafa` | Page background |
| `surface-100` | `#f5f5f5` | Card backgrounds |
| `surface-900` | `#171717` | Primary text |

### Typography

- **Display**: Inter (300-700) — headlines, hero text
- **Body**: Inter (400-600) — UI text, descriptions
- **Mono**: JetBrains Mono — file names, sizes, progress

### Spacing Scale

Base unit: 4px (0.25rem)
- `space-1` = 4px, `space-2` = 8px, `space-4` = 16px, `space-6` = 24px, `space-8` = 32px

### Components

All components follow the design token system — no hardcoded colors or spacing.

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support (Tab, Enter, Escape, arrows)
- **Focus Management**: Visible focus rings, logical tab order
- **Screen Readers**: ARIA labels, live regions for progress, semantic HTML
- **Color Contrast**: 4.5:1 minimum for text (WCAG AA)
- **Reduced Motion**: Respects `prefers-reduced-motion`
- **Touch Targets**: Minimum 44×44px for mobile

## 🔧 Configuration

### File Size Limit

Default: 50MB. Modify in `src/utils/fileValidation.ts`:

```typescript
export const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB
```

### PDF Output Settings

Adjust in `src/utils/conversion.ts`:

```typescript
const opt = {
  margin: [25.4, 25.4, 25.4, 25.4], // 1 inch margins
  image: { type: 'jpeg', quality: 0.95 },
  html2canvas: { scale: 2 },
  jsPDF: { format: 'a4', orientation: 'portrait' },
}
```

## 🧪 Testing

### Manual Test Cases

1. **Basic text** — paragraphs, line breaks
2. **Headings** — H1 through H6
3. **Formatting** — bold, italic, underline, strikethrough
4. **Lists** — ordered, unordered, nested
5. **Tables** — borders, headers, merged cells
6. **Images** — inline, floating, various formats
7. **Page breaks** — explicit breaks, multi-page
8. **Long documents** — 50+ pages
9. **Edge cases** — empty doc, corrupted file, password-protected (will fail gracefully)

### Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Safari | 15+ | ✅ Full |
| Mobile Chrome | 90+ | ✅ Full |
| Mobile Safari | 15+ | ✅ Full |

Requires: `FileReader`, `Blob`, `URL.createObjectURL`, `ArrayBuffer`, `Promise`, `fetch` (for fonts)

## ⚠️ Known Limitations

| Limitation | Impact | Workaround |
|------------|--------|------------|
| Complex layouts (columns, text boxes) | May not render identically | Simplify source document |
| Advanced table features (merged cells, nested tables) | Partial support | Flatten tables |
| Headers/footers | Not preserved in PDF | Add manually after conversion |
| Footnotes/endnotes | Converted to inline text | Review output |
| Fonts | Substituted with system fonts | Embed fonts in DOCX |
| Track changes/comments | Ignored | Accept changes before conversion |
| `.doc` (legacy) | Not supported | Convert to .docx first |

## 📝 License

MIT License — see [LICENSE](LICENSE) for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint && npm run typecheck`
5. Submit a pull request

## 📚 Resources

- [mammoth.js Documentation](https://github.com/mwilliamson/mammoth.js)
- [html2pdf.js Documentation](https://github.com/eKoopmans/html2pdf.js)
- [Tailwind CSS](https://tailwindcss.com)
- [Phosphor Icons](https://phosphoricons.com)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)