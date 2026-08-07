# Hawkeye Web Design

The marketing website for Hawkeye Web Design, an Eastern Iowa web design studio serving small businesses in the Cedar Rapids and Iowa City corridor.

## Stack

- Astro 7 static site generation
- TypeScript
- Plain, mobile-first CSS
- Self-hosted Barlow Semi Condensed and Atkinson Hyperlegible Next fonts
- Astro sitemap generation

There are no React components, client-side framework islands, or Tailwind build dependencies.

## Local development

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

The local site is available at `http://localhost:4321`.

```bash
npm run build
npm run preview
```

Production output is written to `dist/`.

## Contact form delivery

Without additional configuration, the inquiry form validates the project details and opens a populated email draft addressed to `david@hawkeyewebdesign.dev`. A real form-delivery endpoint can be enabled with all three variables below:

```dotenv
PUBLIC_CONTACT_FORM_ENDPOINT=https://example-form-provider.test/your-endpoint
PUBLIC_CONTACT_FORM_PROVIDER_NAME=Example Form Provider
PUBLIC_CONTACT_FORM_PROVIDER_PRIVACY_URL=https://example-form-provider.test/privacy
```

The build intentionally fails if an endpoint is set without the provider name and privacy-policy URL. This keeps the public privacy disclosure in sync with the configured data processor.

## Deployment

The site is deployed as a static site on Render.

- Build command: `npm run build`
- Publish directory: `dist`
- Production domain: `https://hawkeyewebdesign.dev`

The legacy `/about` and `/portfolio` routes currently emit static fallback redirects and are excluded from the sitemap. Configure permanent Render redirect rules from `/about` to `/#studio` and `/portfolio` to `/#process` before removing the fallback pages.

## Content and pricing

Package details and shared service policies live in `src/data/packages.ts`. Update that file first when pricing, included revisions, monthly-service terms, or ownership language changes.

## License

Proprietary software for Hawkeye Web Design.
