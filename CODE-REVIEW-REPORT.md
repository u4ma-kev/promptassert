# PROMPTASSERT WEBSITE — CODE REVIEW FINDINGS

**Date:** 2026-05-22  
**Reviewer:** NEXUS (main session)  
**Site:** promptassert.com  
**Codebase:** `/projects/promptassert/website/`  
**Stack:** Next.js 16.2.1, React 19.2.4, Tailwind 4, ESLint 9 (flat config)

---

## EXECUTIVE SUMMARY

PromptAssert is the strongest website in the ZentriTools portfolio. Clean Next.js 16 codebase with custom Python syntax highlighting, functional mobile nav, comprehensive docs page with a 5-step quickstart + assertion reference, and a polished dark theme. 4 pages with static export build confirmed. Key issues: all pricing CTAs link to `/docs` with no payment flow, GitHub links point to a personal profile (no repo), and standard SEO gaps. **13 findings: 1 SEV2, 7 SEV3, 5 SEV4.**

---

## FINDINGS TABLE

| F-ID | Severity | File | Category | Description |
|------|----------|------|----------|-------------|
| F-001 | SEV2 | pricing/page.tsx, page.tsx | ux / conversion | All pricing CTAs link to `/docs` — no signup, Stripe, or payment flow exists |
| F-002 | SEV3 | app/globals.css:1 | performance | Google Fonts loaded via blocking `@import` instead of `next/font` |
| F-003 | SEV3 | app/layout.tsx:13-20 | seo | Deprecated `keywords` meta tag — no SEO value, wasted bytes |
| F-004 | SEV3 | (missing) | seo | No `app/sitemap.ts` or `app/robots.ts` — search engines have no crawl guidance |
| F-005 | SEV3 | app/layout.tsx:21-26 | seo | OpenGraph metadata has no `images` array — social shares show no preview |
| F-006 | SEV3 | page.tsx, pricing/page.tsx | code | Pricing data duplicated in two files with divergent feature lists |
| F-007 | SEV3 | Footer.tsx, Navbar.tsx | content | All GitHub links point to `github.com/u4ma-kev` personal profile — no product repo |
| F-008 | SEV3 | Footer.tsx:55 | content | Email domain `promptassert.dev` mismatches live domain `promptassert.com` |
| F-009 | SEV4 | (missing) | ux | No `app/not-found.tsx` — 404s render Next.js default |
| F-010 | SEV4 | (missing) | ux | No `app/error.tsx` — runtime errors show default |
| F-011 | SEV4 | (missing) | ux | No privacy policy or terms of service pages |
| F-012 | SEV4 | README.md | docs | Default `create-next-app` boilerplate |
| F-013 | SEV4 | components/Navbar.tsx | code | Inline `onMouseEnter/onMouseLeave` hover handlers instead of CSS |

---

## DETAILED FINDINGS

### F-001: All Pricing CTAs Link to /docs — No Payment Flow Exists (SEV2)
- **Files:** `app/page.tsx:99` (homepage pricing cards), `app/pricing/page.tsx:55-57` (pricing page cards)
- **Category:** ux / conversion
- **Evidence:** Every CTA button across all three tiers (Free, Pro $19/mo, Team $49/mo) links to `/docs`. The pricing page includes a full comparison table, FAQ with questions about billing ("How many assertions?", "Can I switch plans?", "Do I pay per API call?"), and a polished UI that implies a functioning SaaS — but there is no Stripe integration, no `/api/checkout` route, no signup form, no auth layer. The `/docs` page has no "Buy Now" or upgrade path either.
- **Impact:** Zero conversion path. Users who want to pay cannot pay. The site presents itself as a real product but acts as a brochure.
- **Fix:** Add Stripe checkout (modeled after MCP Scout's `/api/checkout`) or at minimum add a "Coming Soon" badge on paid tiers. Update CTA links to appropriate destinations (Free → docs is fine, Pro/Team need a payment flow or email signup).

### F-002: Google Fonts Loaded via Blocking @import (SEV3)
- **File:** `app/globals.css:1`
- **Category:** performance
- **Evidence:** `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap')` — CSS `@import` triggers a render-blocking waterfall request chain.
- **Impact:** Slower initial page load. JetBrains Mono is used extensively throughout the site (font-mono classes everywhere).
- **Fix:** Replace with `next/font/google`: `import { JetBrains_Mono } from "next/font/google"`. Next.js will self-host and optimize.

### F-003: Deprecated keywords Meta Tag (SEV3)
- **File:** `app/layout.tsx:13-20`
- **Category:** seo
- **Evidence:** `keywords: ["prompt testing", "LLM testing", "AI regression testing", "prompt assertions", "GPT testing", "Claude testing", "AI QA"]` — Google hasn't used keywords since 2009.
- **Impact:** No SEO benefit. Wasted bytes. Potential negative signal to Bing.
- **Fix:** Remove the `keywords` field.

### F-004: Missing sitemap.ts and robots.ts (SEV3)
- **File:** (missing from `app/`)
- **Category:** seo
- **Evidence:** No sitemap or robots file despite `output: "export"` for static deployment.
- **Impact:** Search engines have no structured crawl guidance. 4 valuable pages (home, pricing, docs, 404) not indexed optimally.
- **Fix:** Add `app/sitemap.ts` and `app/robots.ts`. The site has static export — sitemap URLs should use the canonical domain.

### F-005: No OG Image for Social Sharing (SEV3)
- **File:** `app/layout.tsx:21-26`
- **Category:** seo
- **Evidence:** `openGraph` metadata has `title`, `description`, and `type` but no `images` array. Twitter card is not configured at all.
- **Impact:** Social media shares show no preview image. Significant missed engagement.
- **Fix:** Add `openGraph.images` and a `twitter` card with image. Generate an OG image matching the green-on-dark brand.

### F-006: Pricing Data Duplicated With Divergent Feature Lists (SEV3)
- **Files:** `app/page.tsx:71-125` (homepage pricing array) and `app/pricing/page.tsx:13-66` (pricing page array)
- **Category:** code architecture
- **Evidence:** Both files define their own `pricing` array with separate feature lists. The homepage shows 8 features per plan; the pricing page shows 11 features per plan with additional items ("Snapshot testing", "Model comparison reports", "Audit logs"). These could drift further over time.
- **Impact:** Content drift risk. Maintaining two feature lists is a bug magnet. Features could be advertised on one page but missing from another.
- **Fix:** Extract pricing data to `lib/pricing.ts` and import in both places. Single source of truth.

### F-007: GitHub Links Point to Personal Profile, Not Product Repo (SEV3)
- **Files:** `components/Navbar.tsx:31`, `Footer.tsx:31,43,53`, `app/page.tsx:57`
- **Category:** content / trust
- **Evidence:** All "GitHub" and "View on GitHub" links point to `https://github.com/u4ma-kev` — a personal GitHub profile, not a product repository.
- **Impact:** Users clicking "View on GitHub" expecting source code land on a personal profile. No PromptAssert repo exists at the linked URL. Erodes credibility — the site pitches open-source transparency but has no open repo.
- **Fix:** Create a `promptassert` GitHub repo or change CTAs to "Coming Soon" / mailing list signup.

### F-008: Email Domain Mismatch (SEV3)
- **File:** `components/Footer.tsx:55`
- **Category:** content
- **Evidence:** Contact email is `hello@promptassert.dev` but the ZentriTools product registry lists the site as `promptassert.com`. These are different domains, and `promptassert.dev` may not have MX records configured.
- **Impact:** Contact emails may bounce. Inconsistent branding.
- **Fix:** Verify MX records for promptassert.dev, or switch to hello@promptassert.com. Align with whatever domain has email configured.

### F-009: Missing not-found.tsx (SEV4)
- **File:** (missing)
- **Category:** ux
- **Evidence:** No custom 404 page. The `out/404.html` exists from the static export but uses Next.js default styling.
- **Impact:** Unbranded 404 experience.
- **Fix:** Add `app/not-found.tsx` with themed design matching the dark/green brand.

### F-010: Missing error.tsx (SEV4)
- **File:** (missing)
- **Category:** ux
- **Evidence:** No error boundary. Runtime errors show Next.js default.
- **Impact:** Unbranded error experience.
- **Fix:** Add `app/error.tsx`.

### F-011: Missing Privacy Policy and Terms Pages (SEV4)
- **File:** (missing)
- **Category:** ux / legal
- **Evidence:** No `app/privacy/page.tsx` or `app/terms/page.tsx`. The site collects no user data (no signup, no analytics), but it presents as a SaaS and links to email contact — a privacy policy is standard practice.
- **Impact:** Missing legal pages could deter potential users comparing products. Not legally required without data collection but expected for SaaS positioning.
- **Fix:** Add basic privacy and terms pages (modeled after MCP Scout's versions).

### F-012: Boilerplate README (SEV4)
- **File:** `README.md`
- **Category:** docs
- **Evidence:** Standard `create-next-app` boilerplate — mentions `bun dev`, Geist font, Vercel deployment. Nothing about PromptAssert.
- **Fix:** Replace with project-specific README.

### F-013: Inline Hover Handlers Instead of CSS (SEV4)
- **File:** `components/Navbar.tsx:26-33`
- **Category:** code quality
- **Evidence:** Nav links use `onMouseEnter`/`onMouseLeave` to manually set `style.color` for hover states instead of CSS `:hover` selectors or Tailwind `hover:` modifiers. Each link has: `onMouseEnter={e => (e.currentTarget.style.color = "#ededed")}` `onMouseLeave={e => (e.currentTarget.style.color = "#9ca3af")}`.
- **Impact:** Unnecessary JavaScript for a CSS-only concern. If JavaScript is disabled, hover states don't work. Adds bytes to each re-render.
- **Fix:** Replace with `hover:text-white transition-colors` or CSS `:hover` rule.

---

## BUILD CHECK

| Item | Status | Detail |
|------|--------|--------|
| Next.js version | ✅ | 16.2.1 — latest stable 16.x |
| React version | ✅ | 19.2.4 — latest |
| TypeScript strict | ✅ | `strict: true` |
| ESLint config | ✅ | v9 flat config with `next/core-web-vitals` + `next/typescript` |
| Static export | ✅ | `output: "export"` + `trailingSlash: true` |
| Build output | ✅ | `out/` directory exists with `index.html`, `pricing/`, `docs/`, `404.html` |
| .gitignore | ✅ | Excellent coverage: node_modules, .next, out, .env, .vercel, tsbuildinfo |
| Tailwind config | ✅ | Custom color system, JetBrains Mono font family |
| Font loading | ❌ | `@import` in CSS instead of `next/font` (F-002) |
| `next-env.d.ts` | ✅ | Exists |
| `tsconfig.tsbuildinfo` | ⚠️ | Committed to working tree — should be in `.gitignore` or cleaned |

---

## CONTENT AUDIT

| Check | Result |
|-------|--------|
| Hero messaging | ✅ Excellent — "assert(prompt_output == expected)" is clever and clear |
| Code snippet demo | ✅ Custom Python syntax highlighter with tokenizer — impressive |
| Features section | ✅ 6 clear features with icons |
| How it works | ✅ 3-step numbered flow |
| Pricing page | ✅ Full comparison table + 6 FAQ items |
| Docs page | ✅ Comprehensive: install → config → first test → run → CI → assertions reference |
| Code blocks | ✅ Custom `CodeBlock` component with macOS-style traffic lights + syntax highlighting |
| Mobile nav | ✅ Hamburger menu with all links |
| Footer | ✅ 4-column grid with product/docs/support links |
| Brand voice | ✅ Developer-focused, monospaced aesthetic, consistent green-on-dark |
| External links | ✅ `target="_blank" rel="noopener noreferrer"` |
| SEO metadata | ⚠️ Has title/description/OG but no image or sitemap |
| Payment flow | ❌ None — all CTAs link to /docs (F-001) |
| GitHub repo | ❌ Links to personal profile, not product repo (F-007) |
| Privacy/Terms | ❌ Missing (F-011) |
| Social proof | ❌ None (no testimonials, no stars, no install counts) |

---

## RECOMMENDED FIXES (Prioritized)

### Phase 1 — Conversion Path
1. **F-001 — Add payment flow or "Coming Soon" badges** — Pro and Team tiers need a real conversion path
2. **F-007 — Fix GitHub links** — point to actual PromptAssert repo or remove "View on GitHub" CTAs
3. **F-008 — Fix email domain** — align with promptassert.com or verify .dev MX records

### Phase 2 — SEO & Performance
4. **F-002 — Migrate JetBrains Mono to next/font** — self-host for performance
5. **F-003 — Remove deprecated keywords meta tag**
6. **F-004 — Add sitemap.ts and robots.ts**
7. **F-005 — Add OG image**

### Phase 3 — Code Quality
8. **F-006 — Extract pricing data to shared lib/pricing.ts**
9. **F-013 — Replace inline hover handlers with CSS**

### Phase 4 — Polish
10. **F-009 — Add not-found.tsx**
11. **F-010 — Add error.tsx**
12. **F-011 — Add privacy and terms pages**
13. **F-012 — Replace README.md**

---

## PASS ITEMS

- ✅ **Best-in-portfolio code quality** — custom Python tokenizer (`CodeBlock`), proper component composition, well-structured
- ✅ **Outstanding docs page** — 5-step quickstart with install/config/test/CI/assertions-reference, sidebar nav, code snippets everywhere
- ✅ **Clean dark theme** — green accent (#22c55e), consistent use of monospaced typography, developer aesthetic
- ✅ **Functional mobile nav** — hamburger toggle with all links
- ✅ **Static export confirmed** — `out/` directory with all pages built
- ✅ **Tailwind CSS 4** — using `@import "tailwindcss"` (v4 syntax) with custom theme extension in `tailwind.config.ts`
- ✅ **ESLint flat config (v9)** — using proper `defineConfig` and `globalIgnores`
- ✅ **TypeScript strict mode** throughout
- ✅ **No hardcoded secrets** — no `.env.local` found
- ✅ **Custom scrollbar styling** — consistent with dark theme
- ✅ **All links use proper security attributes**
- ✅ **PricingCard component is feature-rich** — highlight state, badges, feature lists, responsive
- ✅ **AGENTS.md / CLAUDE.md** present for AI agent guidance
- ✅ **Pricing comparison table** is detailed and well-styled
- ✅ **FAQ is genuine** — answers real questions (assertion counting, open-source discounts, provider support)
