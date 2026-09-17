# Architecture Documentation

## Overview

Word to PDF Converter is a privacy-focused, client-side document conversion application built with React, TypeScript, and Vite. All document processing occurs entirely in the user's browser — no server-side processing, no uploads, no external APIs.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser Environment                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │   File API   │───▶│  mammoth.js  │───▶│  html2pdf.js │      │
│  │  (ArrayBuffer)│    │ (DOCX→HTML)  │    │ (HTML→PDF)   │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│         │                   │                   │                │
│         ▼                   ▼                   ▼                │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              In-Memory Processing                     │       │
│  │  • No disk writes  • No network requests             │       │
│  │  • Blob URLs for download  • Auto-cleanup            │       │
│  └──────────────────────────────────────────────────────┘       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Core Components

### 1. File Handling (`src/hooks/useFileUpload.ts`)
- Drag-and-drop + file input support
- MIME type validation (.docx only)
- File size limit (50MB default)
- Object URL management with cleanup

### 2. DOCX Parsing (`src/utils/conversion.ts` - mammoth.js)
- Converts DOCX (OOXML) to semantic HTML
- Preserves: headings, paragraphs, lists, tables, basic formatting
- Extracts images as base64 data URLs
- Reports conversion warnings

### 3. PDF Generation (`src/utils/conversion.ts` - html2pdf.js)
- Uses html2canvas for rasterization
- Uses jsPDF for PDF document creation
- Configurable margins, page size (A4), scale
- CSS print styles for layout fidelity

### 4. State Management
- React hooks for local state
- Error Boundary for crash recovery
- No external state management library needed

## Data Flow

```
User selects .docx file
        │
        ▼
File API → ArrayBuffer (in memory)
        │
        ▼
mammoth.convertToHtml({ arrayBuffer })
        │
        ▼
HTML string + warnings
        │
        ▼
Enhance HTML with print CSS styles
        │
        ▼
Create hidden DOM container with styled HTML
        │
        ▼
html2pdf().set(options).from(element).save()
        │
        ▼
html2canvas rasterizes → jsPDF generates
        │
        ▼
Blob → Object URL → Download/Preview
        │
        ▼
Cleanup: revokeObjectURL, remove DOM container
```

## Security Model

### Threat Model
- **Assets served**: Static files only (HTML, JS, CSS, fonts)
- **Document data**: Never leaves browser memory
- **Network**: Zero requests containing document content
- **Storage**: No localStorage, IndexedDB, or cookies for documents

### Privacy Guarantees
1. **No Upload**: File API reads locally only
2. **No Processing Server**: mammoth.js runs in browser (WASM)
3. **No Analytics on Content**: Zero telemetry on document data
4. **No Persistence**: Blob URLs revoked after use
5. **Offline Capable**: Works after initial load (service worker)

### Content Security Policy
```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'wasm-unsafe-eval';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data: blob:;
  connect-src 'none';
  worker-src 'self' blob:;
```

## Performance Considerations

### Bundle Size Optimization
- Code splitting: vendor, conversion chunks
- Dynamic imports for heavy libraries
- Tree-shaking via ES modules

### Memory Management
- ArrayBuffer released after parsing
- HTML container removed after PDF generation
- Blob URLs revoked on cleanup/unmount
- No document references retained in state

### Large Document Handling
- 50MB file size limit
- html2canvas scale: 2x (configurable)
- Consider Web Workers for >100 pages (future)

## Browser Compatibility

| Feature | Minimum Version |
|---------|----------------|
| File API | Chrome 13, Firefox 7, Safari 6, Edge 12 |
| ArrayBuffer | Chrome 7, Firefox 4, Safari 5.1, Edge 12 |
| Blob/URL | Chrome 20, Firefox 13, Safari 6, Edge 12 |
| Promise | Chrome 32, Firefox 29, Safari 8, Edge 12 |
| WebAssembly | Chrome 57, Firefox 52, Safari 11, Edge 16 |

## Deployment Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   GitHub    │────▶│   CI/CD     │────▶│   Vercel    │
│  (Source)   │     │  (GitHub    │     │  (Edge      │
│             │     │   Actions)  │     │   Network)  │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                    ┌──────┴──────┐
                    ▼             ▼
              ┌─────────┐   ┌─────────┐
              │  Build  │   │ Deploy  │
              │  TypeScript    │  Preview│
              │  Lint         │  Production
              │  Test         │
              └─────────┘   └─────────┘
```

## Extensibility Points

1. **Additional Formats**: Add parsers for .doc, .odt, .rtf
2. **Output Formats**: Add .png, .jpg, .txt export options
3. **Batch Processing**: Queue multiple files
4. **Cloud Sync**: Optional user-controlled cloud storage
5. **Plugins**: Custom CSS/style injection for PDF output

## Testing Strategy

- Unit tests: file validation, utility functions
- Integration tests: conversion pipeline
- E2E tests: file upload → download flow
- Visual regression: PDF output comparison
- Performance benchmarks: conversion time vs file size