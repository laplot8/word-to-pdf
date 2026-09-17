# Deployment Guide

## Vercel Deployment (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier works)
- Repository pushed to GitHub

### Quick Deploy

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "feat: initial release"
   git push origin main
   ```

2. **Import in Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel auto-detects Vite + React
   - Click **Deploy**

3. **Configure (Auto-detected)**
   ```
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

### Custom Domain

1. In Vercel dashboard → Project → Settings → Domains
2. Add your domain
3. Configure DNS:
   - **A Record**: `@` → `76.76.21.21`
   - **CNAME**: `www` → `cname.vercel-dns.com`

### Environment Variables

No environment variables required for basic deployment.

Optional:
```bash
# Self-host Google Fonts (privacy)
VITE_SELF_HOST_FONTS=true
```

### Vercel Configuration

The `vercel.json` is included for optimal settings:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ],
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

## GitHub Pages Deployment

### Setup

1. **Install gh-pages**
   ```bash
   npm install -D gh-pages
   ```

2. **Add deploy script** to `package.json`:
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

3. **Configure Vite** for GitHub Pages base path:
   ```typescript
   // vite.config.ts
   export default defineConfig({
     base: '/word-to-pdf/', // your repo name
     // ...
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages** in repo Settings → Pages → Source: `gh-pages` branch

## Netlify Deployment

### Quick Deploy

1. **Connect Repository**
   - Go to [app.netlify.com/start](https://app.netlify.com/start)
   - Connect GitHub repo

2. **Build Settings** (auto-detected)
   ```
   Build command: npm run build
   Publish directory: dist
   ```

3. **Add `_headers` file** in `public/`:
   ```
   /*
     X-Frame-Options: DENY
     X-Content-Type-Options: nosniff
     Referrer-Policy: strict-origin-when-cross-origin
     Permissions-Policy: camera=(), microphone=(), geolocation=()

   /assets/*
     Cache-Control: public, max-age=31536000, immutable
   ```

## Docker Deployment

### Dockerfile

```dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Security headers
    add_header X-Frame-Options "DENY";
    add_header X-Content-Type-Options "nosniff";
    add_header Referrer-Policy "strict-origin-when-cross-origin";

    # Static assets caching
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript application/json;
}
```

### Build & Run

```bash
docker build -t word-to-pdf .
docker run -p 8080:80 word-to-pdf
```

## Cloudflare Pages

### Setup

1. **Connect Repository** in Cloudflare Pages dashboard
2. **Build Settings**
   ```
   Build command: npm run build
   Build output directory: dist
   ```
3. **Environment Variables** (none required)
4. **Deploy**

### Benefits
- Free tier generous
- Global CDN
- Built-in security headers
- Automatic HTTPS

## Static Hosting (Any Provider)

### Build
```bash
npm run build
# Output in ./dist
```

### Upload Contents of `dist/` to:
- AWS S3 + CloudFront
- Azure Static Web Apps
- Firebase Hosting
- Surge.sh
- Any static file host

### Required Headers
Ensure your host supports:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- SPA fallback (`/*` → `/index.html`)

## CI/CD Pipeline

### GitHub Actions (Included)

The `.github/workflows/ci-cd.yml` handles:
1. **CI**: Type-check, lint, build on every push/PR
2. **CD**: Deploy to Vercel on main branch

### Required Secrets (Vercel)

In GitHub repo → Settings → Secrets → Actions:
- `VERCEL_TOKEN` — From Vercel account settings
- `VERCEL_ORG_ID` — From Vercel project settings
- `VERCEL_PROJECT_ID` — From Vercel project settings

### Local CI Testing

```bash
# Run all checks locally
npm run typecheck && npm run lint && npm run build
```

## Performance Optimization

### Pre-deployment
```bash
# Analyze bundle
npm run build && npx vite-bundle-analyzer dist

# Check gzip sizes
gzip -c dist/assets/*.js | wc -c
```

### Recommended Settings
- Enable Brotli compression on host
- Set long-term caching for `/assets/*`
- Enable HTTP/2 or HTTP/3
- Use CDN (Vercel/Cloudflare/Netlify provide automatically)

## Monitoring

### Vercel Analytics (Optional)
```bash
npm install @vercel/analytics
```
Add to `main.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react'
// ...
<Analytics />
```
*Note: Only tracks page views, no document data.*

### Error Tracking (Optional)
```bash
npm install @sentry/react
```
Configure in `main.tsx` — **ensure no document data sent**

## Troubleshooting

### Build Fails
- Check Node version (18+)
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check TypeScript errors: `npm run typecheck`

### 404 on Refresh
- Ensure SPA fallback configured (rewrites/headers)
- Check `base` in `vite.config.ts` matches deployment path

### Fonts Not Loading
- Check CSP allows `fonts.googleapis.com` and `fonts.gstatic.com`
- Or self-host fonts (download and serve locally)

### Large Bundle Warning
- Code splitting configured in `vite.config.ts`
- Consider dynamic imports for conversion chunk

## Security Checklist Before Deploy

- [ ] `npm audit` — no high/critical vulnerabilities
- [ ] CSP headers configured
- [ ] No console.log with sensitive data
- [ ] Source maps disabled in production (default in Vite)
- [ ] HTTPS enforced (automatic on Vercel/Netlify/Cloudflare)
- [ ] Privacy claim verified: Network tab shows zero document requests