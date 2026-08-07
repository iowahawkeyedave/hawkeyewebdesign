# Hawkeye Web Design Redesign Plan

## Outcome

Replace the current five-page template-style site with a focused, accessible, static Astro website built around three primary routes: Home, Services, and Contact. The redesign will present transparent packages, David Cornish's experience, local Eastern Iowa positioning, and a fast email-first inquiry path.

Privacy, Terms, and a custom 404 page remain utility routes outside the primary navigation.

## Scope

### Primary routes

- `/`: Positioning, service-area context, package preview, process, founder credibility, monthly-service summary, and primary email CTA.
- `/services`: Full package comparison, ownership, revision limits, client responsibilities, add-ons, monthly service, process, and FAQs.
- `/contact`: Short project inquiry form, direct email address, two-business-day response expectation, and privacy reassurance.

### Utility routes

- `/privacy`: Plain-language form and analytics privacy information.
- `/terms`: Service-site terms and a clear note that final project terms live in each client's service agreement.
- `/404`: Helpful recovery links to Home, Services, and Contact.

### Retired routes

- `/about`: Redirect to the founder/process section on Home.
- `/portfolio`: Redirect to Home until authentic case studies exist.

## Information Architecture

### Home

1. Header with typographic wordmark, Services, Contact, and one email CTA.
2. Hero focused on local small businesses and the one-to-two-week delivery target.
3. Plain text proof rail with ten years of development experience, local service area, transparent ownership, and no long-term care commitment. It must not use centered metrics or four equal cards.
4. Package preview with visible setup and monthly prices and clear best-fit guidance.
5. Three-step process: send content, review the build, launch and own the files.
6. Founder section for David Cornish, initially text-led and ready for a future portrait and biography.
7. Monthly-service summary distinguishing website support from copywriting, branding, domain management, and content production.
8. Final email CTA and compact footer.

### Services

1. Short page introduction and package-selection guidance.
2. Structured package comparison:
   - Starter: $750 setup, one page, one revision round, $150/month service.
   - Business: $1,500 setup, up to three pages, two revision rounds, $250–$300 per additional page, $399/month service.
   - Custom: From $5,000 setup, proposal-defined revisions, $999/month service starting point; content production quoted separately.
3. Advanced features and add-ons quoted separately.
4. Client responsibilities: final copy, logo, images, timely approvals, and purchased stock licenses.
5. Ownership and cancellation: completed files transfer after setup/project payment; monthly service may be cancelled without a long-term commitment.
6. Monthly-service inclusions and exclusions.
7. Concise FAQ covering timing, edits, SEO scope, ownership, hosting, and next steps.
8. Email CTA.

### Contact

1. Short explanation of what information helps produce a useful reply.
2. Fields: name, email, business name, current website (optional), package interest, project summary, and desired timeline.
3. Accessible inline validation and a live status region.
4. Direct email fallback: `david@hawkeyewebdesign.dev`.
5. Response expectation: within two business days.
6. Privacy link and no unnecessary personal-data collection.

## Technical Architecture

### Rendering

- Keep Astro as a static-site generator.
- Use semantic Astro templates and plain CSS.
- Remove React, React DOM, the Astro React integration, Radix Slot, CVA, and presentational React components.
- Remove all `client:load` hydration.
- Evaluate removing Tailwind after the new plain-CSS pages are complete; do not retain it solely for unused legacy utilities.

### Shared structure

- `src/layouts/Layout.astro`: Metadata, canonical URL, social metadata, font loading, skip link, and global shell.
- `src/components/Header.astro`: Accessible desktop/mobile navigation with `aria-current`, `aria-expanded`, Escape support, and focus behavior.
- `src/components/Footer.astro`: Verified contact and utility links only.
- `src/components/PackageComparison.astro`: Static, semantic package comparison.
- `src/components/ContactForm.astro`: Accessible form structure with configurable submission endpoint.
- `src/data/packages.ts`: Single source of truth for prices, scope, revisions, ownership, and monthly service.
- `src/styles/globals.css`: Complete token-based visual system from `DESIGN.md`.

### Contact delivery

Before launch, select one delivery method:

1. A reputable hosted form endpoint configured to email `david@hawkeyewebdesign.dev`.
2. A separate Render-compatible server endpoint with server-side validation, spam controls, and an email provider. The Astro marketing site remains statically rendered.

The endpoint must not be hard-coded until the provider is selected and verified. The form must retain a direct email fallback.

### SEO and local discovery

- Unique title, description, and canonical URL per primary route, plus one verified default social-sharing image that may be overridden later when route-specific imagery exists.
- `ProfessionalService` or appropriate local-business structured data using the real business name, email, URL, founder, and service area without inventing an address.
- Clear service-area language for Cedar Rapids, Iowa City, Coralville, and North Liberty.
- Updated sitemap and robots output.
- Redirect retired routes at the hosting layer or through appropriate static redirect configuration.

### Performance and security

- Upgrade Astro and direct integrations to currently supported, audited versions before launch.
- Self-host and subset Barlow Semi Condensed and Atkinson Hyperlegible Next when licensing and files are confirmed.
- Ship no client framework bundle.
- Optimize future photography through Astro image components with dimensions and modern formats.
- Add a strict content security policy compatible with the selected form and analytics providers.
- Do not add analytics until the provider and privacy disclosure are selected.

## Implementation Phases

### Phase 1: Foundation

- Update dependencies and confirm a clean production build.
- Implement global tokens, typography, spacing, focus, reduced motion, and layout primitives.
- Rebuild Layout, Header, and Footer.
- Add metadata, canonical URLs, skip link, and structured data foundation.

### Phase 2: Core pages

- Build Home from the approved information architecture.
- Build Services from centralized package data.
- Build Contact and its accessible form states.
- Add Privacy, Terms, and 404 utility routes.
- Add redirects for About and Portfolio.

### Phase 3: Integration and hardening

- Select and connect the contact-form delivery provider.
- Add spam mitigation and server/provider error handling.
- Remove React and unused legacy dependencies.
- Remove obsolete pages, components, styles, and placeholder content.
- Verify ownership, package, and legal language against the final service agreement.

### Phase 4: Quality assurance

- Build and type-check successfully.
- Test keyboard navigation, mobile menu, form validation, and form success/failure states.
- Test at 320px, 375px, 768px, 1024px, and a wide desktop viewport.
- Verify WCAG 2.2 AA contrast and reduced-motion behavior.
- Confirm there is no horizontal overflow or layout breakage at 200% text zoom.
- Confirm no browser console errors.
- Run a production dependency audit and document any accepted residual risk.
- Verify Render preview and production deployment, redirects, sitemap, metadata, and form delivery.

## Acceptance Criteria

- Primary navigation contains only Home, Services, Contact, and one email action.
- A first-time visitor can identify the audience, service area, starting prices, ownership terms, and next step from Home.
- Every package has a best-fit customer, scope, setup price, monthly service price, revision limit, and ownership rule.
- No fabricated client, project, testimonial, metric, address, phone number, or business claim remains.
- Contact inquiries reach `david@hawkeyewebdesign.dev` and expose accessible success and failure feedback.
- The site meets the `PRODUCT.md` and `DESIGN.md` rules.
- The production build contains no hydrated React islands or unnecessary React runtime.
- Core interactions are fully keyboard accessible and honor reduced motion.
- Primary body copy and controls meet WCAG 2.2 AA contrast.
- Render deploys the production build successfully with working redirects and utility routes.

## Inputs Needed Before Launch

- David Cornish biography and optional portrait.
- Confirmed contact-form provider and any required credentials.
- Final service agreement, privacy language, and terms review.
- Final monthly-service request limits and reporting cadence.
- Social-sharing image or permission to create one.
- Any authentic client work, testimonials, or results approved for later publication.
