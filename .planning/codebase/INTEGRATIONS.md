# Integrations & External Services

**Project:** Jaithra Addepalli Portfolio  
**Mapped At:** 2026-11-14

---

## 1. Overview
The portfolio connects with several external cloud APIs, analytics pipelines, CDNs, and submission gateways to deliver live developer statistics, inquiry handling, video streaming, and traffic measurement.

---

## 2. API Integrations

### 2.1 Web3Forms (Contact Form Submission)
- **Endpoint:** `POST https://api.web3forms.com/submit`
- **Component:** `src/components/sections/Contact.jsx`
- **Authentication:** Bearer/Access Key configured via `VITE_WEB3FORMS_KEY`.
- **Payload:**
  ```json
  {
    "access_key": "<VITE_WEB3FORMS_KEY>",
    "name": "string",
    "email": "string",
    "subject": "string",
    "message": "string"
  }
  ```
- **Fallback Behavior:** If `VITE_WEB3FORMS_KEY` is not present in the runtime environment, the component executes a simulated delay (1500ms) and sets a simulated `success` state for local testing.
- **Headers:** Content-Type: `application/json`, Accept: `application/json`.

### 2.2 Alfa LeetCode API (Real-Time Developer Metrics)
- **Endpoints:**
  - Solved Count: `GET https://alfa-leetcode-api.onrender.com/jaithra2106/solved`
  - Activity Calendar: `GET https://alfa-leetcode-api.onrender.com/jaithra2106/calendar`
  - Language Distribution: `GET https://alfa-leetcode-api.onrender.com/jaithra2106/language`
- **Component:** `src/components/sections/LearningInPublic.jsx`
- **Data Retrieved:**
  - `solvedProblem`, `easySolved`, `mediumSolved`, `hardSolved`
  - `totalActiveDays`, `submissionCalendar`
  - `languageProblemCount` (Python, C++, Java, JavaScript, etc.)
- **Resilience:** Static baseline fallbacks (91 solved, 42 easy, 37 medium, 12 hard; streak: 43) are coded in initial state in case the free Render instance experiences cold-boot delays.

---

## 3. Analytics & Telemetry

### 3.1 Google Tag Manager & Google Analytics 4
- **Measurement ID:** `G-PQ2WYP13W9`
- **Injection Point:** `index.html` (lines 70–77)
- **Script URL:** `https://www.googletagmanager.com/gtag/js?id=G-PQ2WYP13W9`
- **CSP Allowance:** Explicitly allowed in `vercel.json` under `script-src` and `connect-src`.

---

## 4. Media & Asset Delivery Networks

### 4.1 Cloudinary Video Delivery
- **Domain:** `https://res.cloudinary.com/dm5bqzas3/video/upload/...`
- **Assets Streamed:**
  - `Friday` voice assistant demo (`Screen_Recording_2026-06-14_232741_1_uvgvcb.mp4`)
  - `Taskora` productivity platform demo (`Screen_Recording_2026-06-14_194205_vawdii.mp4`)
  - `Smart Rank` college predictor demo (`Screen_Recording_2026-06-14_195905_zafjep.mp4`)
- **CSP Rule:** `media-src 'self' https://res.cloudinary.com;`

### 4.2 Unsplash Image CDN
- **Domain:** `https://images.unsplash.com`
- **Purpose:** High-resolution preview cover photographs for projects.
- **DNS Prefetch:** Configured in `index.html` header.

### 4.3 Google Fonts
- **Domains:** `https://fonts.googleapis.com` (CSS), `https://fonts.gstatic.com` (WOFF2 font binaries).
- **Fonts Loaded:** `Inter`, `Space Grotesk`, `JetBrains Mono`.

---

## 5. Deployment & Edge Configuration (`vercel.json`)

### Security Headers
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy`:
  - `default-src 'self'`
  - `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com`
  - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`
  - `font-src 'self' https://fonts.gstatic.com`
  - `img-src 'self' data: https: blob:`
  - `media-src 'self' https://res.cloudinary.com`
  - `connect-src 'self' https://api.web3forms.com https://*.google-analytics.com`
  - `frame-ancestors 'none'`

### Static Caching & Routing
- `/assets/(.*)`: `Cache-Control: public, max-age=31536000, immutable`
- Image/Icon assets: `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400`
- Sitemap / Robots: `Cache-Control: public, max-age=0, must-revalidate`
- SPA Rewrite: Routes non-asset requests to `/index.html` for client-side resolution.

---

## 6. Environment Variables

| Variable | Required | Description | Example Location |
| :--- | :--- | :--- | :--- |
| `VITE_WEB3FORMS_KEY` | Optional (Prod Recommended) | Access key for Web3Forms contact inbox | `.env` |
