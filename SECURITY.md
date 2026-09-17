# Security & Privacy Documentation

## Privacy Guarantee

**This application makes a technically enforceable privacy promise:**

> Your document never leaves your device. Conversion happens locally in your browser and no files are uploaded to our servers.

This is not marketing language — it's enforced by architecture.

## Technical Privacy Enforcement

### Network-Level Verification

Open DevTools → Network tab → Convert a document → **Zero requests** containing:
- Document file data
- Document text content
- ArrayBuffer/Blob data
- Base64 encoded content
- Generated PDF

The only network requests after initial load are:
- Static asset loading (JS, CSS, fonts) — cached after first visit
- Google Fonts (optional, can be self-hosted)

### Data Flow Guarantees

| Stage | Location | Network Access |
|-------|----------|----------------|
| File Read | Browser File API | None |
| DOCX Parse | mammoth.js (WASM) | None |
| HTML Transform | JavaScript | None |
| PDF Generate | html2pdf.js (canvas) | None |
| Download | Blob URL | None |

### Memory-Only Processing

```
File → ArrayBuffer (RAM) → HTML String (RAM) → Canvas (RAM) → PDF Blob (RAM) → Download
```

**No persistence at any stage:**
- No localStorage
- No IndexedDB
- No sessionStorage
- No cookies
- No Service Worker cache for documents
- Blob URLs revoked immediately after use

## Security Controls

### Input Validation

```typescript
// src/utils/fileValidation.ts
const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB
const SUPPORTED_MIME_TYPES = [
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
]
const SUPPORTED_EXTENSIONS = ['.docx']
```

- File size limit prevents DoS via memory exhaustion
- MIME type + extension validation
- Empty file rejection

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
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'none';
```

### Dependency Security

- All dependencies scanned via `npm audit`
- No runtime code evaluation (`eval`, `new Function`)
- No dynamic script loading
- WASM modules from trusted CDN (mammoth.js)

### XSS Prevention

- React's built-in JSX escaping
- No `dangerouslySetInnerHTML` with user content
- HTML from mammoth.js is sanitized by library
- PDF preview uses sandboxed iframe

## Threat Model

### Assets We Protect
1. **User Documents** — Confidential business/personal data
2. **User Privacy** — No tracking, no analytics on content
3. **Application Integrity** — No code injection, no supply chain attacks

### Threats We Mitigate

| Threat | Mitigation |
|--------|------------|
| Document upload to server | Architecture: no server endpoint exists |
| Document in analytics/logs | No analytics on document content |
| Document in browser history | Blob URLs are opaque, not logged |
| Memory dump exposes document | Documents in RAM only, cleared on unload |
| Malicious DOCX exploits parser | mammoth.js validates OOXML structure |
| Large file DoS | 50MB hard limit |
| XSS via file name | React escapes all user strings |
| Clickjacking | CSP frame-ancestors 'none' |
| Supply chain attack | Pinned dependencies, npm audit |

### Threats We Accept (with mitigations)

| Threat | Acceptance | Mitigation |
|--------|------------|------------|
| Malicious browser extension | User-controlled | Can't prevent, but no data to steal |
| Compromised CDN (fonts) | Low probability | Self-host fonts option |
| Zero-day in mammoth/html2pdf | Inherent risk | Libraries are mature, widely used |
| Side-channel attacks | Theoretical | No secret keys in memory |

## Verification Checklist

### Pre-Deployment Verification
- [ ] `npm audit` passes (no high/critical vulnerabilities)
- [ ] Build produces no console errors
- [ ] Network tab shows zero document-related requests
- [ ] Application works offline after first load
- [ ] Blob URLs revoked after download
- [ ] No document data in localStorage/IndexedDB

### Runtime Verification (User Can Verify)
1. Open DevTools → Network tab
2. Disable cache
3. Load page, wait for idle
4. Select .docx file
5. Click "Convert to PDF"
6. Verify: **No new network requests**
7. Click "Download PDF"
8. Verify: File downloads from `blob:` URL

### Penetration Testing Notes
- No authentication → no auth bypass
- No database → no SQL injection
- No API → no API abuse
- No user accounts → no account takeover
- Static hosting → no server-side vulnerabilities

## Compliance

### GDPR
- **No personal data processed** — documents never leave device
- **No cookies** — no consent banner needed
- **No analytics** — no data controller relationship
- **Data minimization** — zero data collection by design

### CCPA
- **No sale of personal information** — no data collected
- **No tracking** — no behavioral profiling
- **Right to deletion** — no data to delete

### SOC 2 / ISO 27001
- **Confidentiality** — enforced by client-side architecture
- **Availability** — static hosting, 99.9%+ uptime
- **Integrity** — immutable deployments, CSP, SRI

## Incident Response

Since no document data ever touches our infrastructure:
- **No data breach possible** — there's no data to breach
- **No notification required** — no personal data processed
- **No forensic analysis needed** — no server logs contain documents

## Security Contacts

- **Report vulnerabilities**: Security issues in dependencies → `npm audit`
- **Architecture questions**: See ARCHITECTURE.md
- **Privacy questions**: This document + README.md

## Third-Party Libraries Security

| Library | Purpose | Security Notes |
|---------|---------|----------------|
| mammoth.js | DOCX parsing | Mature, no known RCE, WASM sandboxed |
| html2pdf.js | PDF generation | Client-side only, no server component |
| html2canvas | Rasterization | Canvas API, no DOM injection |
| jsPDF | PDF creation | Pure JS, no binary parsing |
| Phosphor Icons | UI icons | Static SVG, no runtime code |

All libraries:
- MIT/BSD licensed
- No telemetry
- No phone-home
- Actively maintained