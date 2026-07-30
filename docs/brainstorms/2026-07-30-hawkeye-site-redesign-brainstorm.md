---
date: 2026-07-30
topic: hawkeye-site-redesign
---

# Hawkeye Web Design Redesign

## What We're Building

A focused three-page marketing site for Hawkeye Web Design: Home, Services, and Contact. The site targets small businesses in the Cedar Rapids–Iowa City corridor that have no website or an ineffective one. It presents transparent website packages, David Cornish's ten years of experience, a one-to-two-week delivery target after content is received, and an email-first inquiry path.

The visual direction combines regional craft with modern utility using warm graphite, restrained brass-gold, cream text, a typographic wordmark, real imagery, and a strong practical grid. Astro remains the static-site generator; React hydration and unnecessary client JavaScript will be removed.

## Why This Approach

A single page would be simple but would mix detailed service intent, package comparisons, and the contact workflow into one long payload. The current five-page structure creates thin, placeholder-heavy About and Portfolio destinations. Three pages preserve separate service and conversion intent while folding the strongest founder, process, and future work content into Home.

## Key Decisions

- **Audience:** Small businesses around Cedar Rapids, Iowa City, Coralville, and North Liberty.
- **Positioning:** Affordable, fast, professional, and locally accountable.
- **Primary action:** Email about a project; respond within two business days.
- **Starter:** $250 setup for one page and one revision round; optional $97/month care.
- **Business:** $500 bundled setup for up to three pages and two revision rounds; $250 per additional page; optional $97/month care.
- **Custom:** Starting at $2,500; optional care starting around $250/month.
- **Ownership:** Clients receive and own completed site files after paying the setup/project fee.
- **Delivery:** Target one to two weeks after all client content is received.
- **Content:** Clients provide final copy, logo, and images. Light editing is allowed; copywriting and branding are separate.
- **Proof:** Lead with David's real experience. Do not publish placeholder case studies or testimonials.
- **Technology:** Static Astro output, HTML/CSS first, minimal JavaScript, no React for presentation.
- **Accessibility:** WCAG 2.2 AA.

## Open Questions

- Final founder biography, portrait, and personal-site details.
- Contact-form delivery provider or a separate Render-compatible server endpoint that preserves static Astro rendering.
- Exact care-plan request limits, reporting cadence, and higher-complexity pricing rules.
- Final service agreement, cancellation language, privacy policy, and terms.
- Authentic client work and testimonials to add later.
- Final hosting/domain handoff procedure for customer sites.

## Next Steps

Create a concrete implementation plan, then rebuild the shared layout and Home page first. Follow with Services, Contact/form delivery, legal pages, accessibility/performance validation, and Render deployment verification.
