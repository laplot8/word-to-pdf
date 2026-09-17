# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Custom 404 page with friendly error messaging
- Global Error Boundary for crash recovery
- Comprehensive error handling utilities
- ARCHITECTURE.md technical documentation
- SECURITY.md privacy and security documentation
- CONTRIBUTING.md contribution guidelines
- DEPLOYMENT.md Vercel deployment guide
- CI/CD pipeline with GitHub Actions

### Changed
- Wrapped App with ErrorBoundary in main.tsx
- Added global error handlers for unhandled rejections
- Improved TypeScript strictness across codebase

## [1.0.0] - 2026-09-17

### Added
- Initial release of Word to PDF Converter
- Privacy-focused client-side DOCX to PDF conversion
- Drag-and-drop file upload with validation
- Real-time conversion progress with stages
- PDF preview modal with download/print options
- Responsive, accessible UI with Tailwind CSS
- Keyboard navigation and screen reader support
- Reduced motion support
- 50MB file size limit
- .docx format support (primary)

### Security
- Zero network requests with document data
- No server-side processing
- No analytics or tracking
- Blob URL auto-cleanup
- Content Security Policy headers
- Input validation and sanitization

### Technical
- React 18 + TypeScript + Vite
- mammoth.js for DOCX parsing
- html2pdf.js for PDF generation
- Phosphor Icons for accessible iconography
- Inter + JetBrains Mono typography
- GitHub Actions CI/CD pipeline

---

## Version History Format

```
## [VERSION] - YYYY-MM-DD

### Added
- New features

### Changed
- Changes in existing functionality

### Deprecated
- Soon-to-be removed features

### Removed
- Removed features

### Fixed
- Bug fixes

### Security
- Security improvements
```