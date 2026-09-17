# Contributing Guide

Thank you for contributing to Word to PDF Converter! This document outlines the process for contributing to this privacy-focused project.

## Code of Conduct

By participating, you agree to uphold our commitment to:
- **Privacy First**: No changes that compromise client-side-only processing
- **Security**: No telemetry, no tracking, no data collection
- **Quality**: Clean, tested, accessible code
- **Respect**: Constructive feedback, inclusive collaboration

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Git

### Development Setup

```bash
# Fork and clone
git clone https://github.com/YOUR_USERNAME/word-to-pdf.git
cd word-to-pdf

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev        # Development server (http://localhost:3000)
npm run build      # Production build (type-check + bundle)
npm run preview    # Preview production build
npm run lint       # ESLint with auto-fix
npm run typecheck  # TypeScript compilation check
```

## Development Workflow

### Branch Naming
- `feature/description` — New features
- `fix/description` — Bug fixes
- `docs/description` — Documentation updates
- `refactor/description` — Code improvements
- `security/description` — Security improvements

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `security`

Examples:
```
feat(conversion): add support for nested tables
fix(upload): handle empty file edge case
docs(readme): update browser compatibility table
security(deps): update mammoth.js to 1.8.0
```

### Pull Request Process

1. **Create feature branch** from `main`
2. **Make changes** with tests if applicable
3. **Run quality checks**:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```
4. **Update documentation** if needed
5. **Open PR** with clear description
6. **Address review feedback**
7. **Squash and merge** after approval

### Quality Gates

All PRs must pass:
- [ ] TypeScript compilation (`npm run typecheck`)
- [ ] ESLint (`npm run lint`)
- [ ] Production build (`npm run build`)
- [ ] Manual testing of affected features
- [ ] No privacy regressions (verify Network tab)

## Code Standards

### TypeScript
- Strict mode enabled
- No `any` types without justification
- Prefer `interface` over `type` for objects
- Use `const` assertions for literal types

### React
- Functional components with hooks
- Custom hooks for reusable logic
- Props interfaces with JSDoc
- Error Boundaries for crash isolation

### Styling (Tailwind CSS)
- Utility-first, no custom CSS unless necessary
- Use design tokens from `tailwind.config.ts`
- Mobile-first responsive design
- Dark mode support (future)

### Accessibility
- Semantic HTML
- ARIA labels where needed
- Focus visible states
- Keyboard navigation
- Color contrast 4.5:1 minimum
- `prefers-reduced-motion` respected

### Privacy Rules (Non-Negotiable)

**Any PR violating these will be rejected:**

1. ❌ No network requests with document data
2. ❌ No server-side processing endpoints
3. ❌ No analytics on document content
4. ❌ No localStorage/IndexedDB for documents
5. ❌ No third-party scripts that could access documents
6. ❌ No `eval`, `new Function`, or dynamic code execution
7. ✅ All processing in browser memory only
8. ✅ Blob URLs revoked after use
9. ✅ File size limits enforced
10. ✅ Input validation on all user data

## Testing

### Manual Testing Checklist

Before submitting PR, test:

- [ ] Drag & drop .docx file
- [ ] Click "Choose File" → select .docx
- [ ] Invalid file type rejected (.pdf, .txt, .doc)
- [ ] Empty file rejected
- [ ] File > 50MB rejected
- [ ] Conversion shows progress stages
- [ ] PDF downloads correctly
- [ ] PDF preview opens correctly
- [ ] "Convert Another" resets state
- [ ] Keyboard navigation works
- [ ] Screen reader announcements work
- [ ] Reduced motion respected
- [ ] Mobile responsive layout
- [ ] Offline: reload page, convert without network

### Automated Testing (Future)

```bash
# Unit tests
npm run test:unit

# E2E tests
npm run test:e2e

# Visual regression
npm run test:visual
```

## Documentation

Update relevant docs with changes:
- `README.md` — User-facing features
- `ARCHITECTURE.md` — Technical changes
- `SECURITY.md` — Security/privacy changes
- `CHANGELOG.md` — Version history
- Code comments for complex logic

## Dependency Management

### Adding Dependencies

```bash
# Production
npm install package-name

# Development
npm install -D package-name
```

Requirements:
- Must not compromise privacy (no analytics, no phone-home)
- Must be actively maintained
- Prefer smaller, focused packages
- Check `npm audit` after adding

### Updating Dependencies

```bash
# Check outdated
npm outdated

# Update (patch/minor)
npm update

# Major versions — manual review required
npm install package@latest
```

## Release Process

### Versioning

[Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes, privacy model changes
- **MINOR**: New features, backward compatible
- **PATCH**: Bug fixes, security patches

### Release Checklist

1. Update `CHANGELOG.md`
2. Update `package.json` version
3. Create git tag: `git tag v1.2.3`
4. Push tag: `git push origin v1.2.3`
5. GitHub Actions builds and deploys
6. Verify production deployment

## Questions?

- **Architecture**: See `ARCHITECTURE.md`
- **Security/Privacy**: See `SECURITY.md`
- **Bug Reports**: GitHub Issues with reproduction steps
- **Feature Requests**: GitHub Issues with use case

## License

By contributing, you agree your contributions will be licensed under the MIT License.