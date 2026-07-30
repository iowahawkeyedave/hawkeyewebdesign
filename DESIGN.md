---
name: Hawkeye Web Design
description: A fast, practical Eastern Iowa web studio with regional craft and modern utility.
colors:
  workshop-black: "#121311"
  graphite-surface: "#1B1D19"
  raised-graphite: "#25271F"
  workshop-brass: "#E2B437"
  brass-hover: "#F1C64F"
  warm-cream: "#F3EEDC"
  fieldstone: "#B8B19C"
  brass-line: "#8E7737"
  status-error: "#F07A73"
  status-success: "#77C88A"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 8vw, 6.5rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, Verdana, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  title:
    fontFamily: "Barlow Semi Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(1.25rem, 3vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.15
  label:
    fontFamily: "Atkinson Hyperlegible Next, Verdana, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "clamp(72px, 10vw, 144px)"
components:
  button-primary:
    backgroundColor: "{colors.workshop-brass}"
    textColor: "{colors.workshop-black}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "14px 20px"
  button-secondary:
    backgroundColor: "{colors.workshop-black}"
    textColor: "{colors.warm-cream}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "13px 19px"
  field:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.warm-cream}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "14px 16px"
  panel:
    backgroundColor: "{colors.graphite-surface}"
    textColor: "{colors.warm-cream}"
    rounded: "{rounded.md}"
    padding: "24px"
  navigation:
    backgroundColor: "{colors.workshop-black}"
    textColor: "{colors.warm-cream}"
    typography: "{typography.label}"
    padding: "16px 0"
---

# Design System: Hawkeye Web Design

## Overview

**Creative North Star: "The Local Workshop"**

The system combines regional craft with modern utility. It should feel like walking into a well-run Eastern Iowa workshop: tools are organized, prices are visible, the owner is present, and the work speaks plainly. Strong typographic structure and warm materials create identity without borrowing from collegiate athletics.

The interface is dark because it supports the brass-and-graphite workshop scene, not because dark mode is fashionable. Layouts use a visible, practical grid with occasional asymmetry, decisive rules, and large project or founder imagery. Repeated card walls, decorative glass, and luxury-agency theatrics are prohibited.

**Key Characteristics:**

- Graphite fields with restrained brass accents and warm cream text.
- Condensed, workmanlike display typography paired with highly readable body copy.
- Flat, structured surfaces with thin rules instead of glows and floating glass.
- Direct local-business language and obvious next steps.
- Mobile layouts that recompose rather than merely shrink.

## Colors

The palette is a warm workshop neutral system with one deliberate brass accent.

### Primary

- **Workshop Brass:** Reserved for primary actions, short identifiers, focus accents, and a few decisive rules. It must not flood the interface.
- **Brass Hover:** A brighter state color used only when a brass action is hovered.

### Neutral

- **Workshop Black:** The primary page field, warmer than pure black.
- **Graphite Surface:** Structured sections, fields, and rare grouped containers.
- **Raised Graphite:** Hover and selected surfaces when a tonal step is needed.
- **Warm Cream:** Primary text and high-contrast content.
- **Fieldstone:** Secondary copy that remains readable on dark surfaces.
- **Brass Line:** Dividers and interactive borders with sufficient contrast on Workshop Black, never body text.
- **Status Error:** Error text, icons, and borders paired with explicit error copy.
- **Status Success:** Confirmation text and icons paired with explicit success copy.

**The Ten-Percent Brass Rule.** Brass is an accent, not wallpaper. On a typical viewport it occupies no more than roughly ten percent of the visible surface.

**The State Redundancy Rule.** Gold never communicates active, error, or selected state by itself; use shape, text, iconography, or weight as a second signal.

## Typography

**Display Font:** Barlow Semi Condensed (with Arial Narrow fallback)

**Body Font:** Atkinson Hyperlegible Next (with Verdana fallback)

**Character:** Display type feels built, direct, and space-efficient without resembling sports lettering. Body type prioritizes legibility for busy, nontechnical readers.

### Hierarchy

- **Display** (700, fluid 2.5rem–6.5rem, 0.96): Hero statements and one major statement per page.
- **Headline** (700, fluid 2rem–4rem, 1): Major section headings.
- **Title** (700, 1.25rem–1.75rem, 1.15): Package names, process steps, and grouped content.
- **Body** (400, 1rem–1.125rem, 1.65): Explanations and supporting content, capped at 70 characters per line.
- **Label** (700, 0.875rem, 0.02em): Buttons, pricing details, navigation, and short metadata. Sentence case is the default.

**The Plainspoken Type Rule.** Hierarchy comes from scale, weight, and space. Gradient fills, gratuitous italics, and repeated uppercase tracking are forbidden.

## Elevation

The system is flat by default. Depth comes from tonal layering, borders, overlap, and spacing. Shadows are limited to a subtle state response on the primary action or mobile navigation; large ambient glows and persistent drop shadows are prohibited.

**The Bench-Top Rule.** Surfaces sit firmly in the layout. If a panel appears to float like glass, the elevation is too strong.

## Components

Components are compact, tactile, and confident. Corners are gently squared rather than pill-shaped.

### Buttons

- **Shape:** Slightly softened rectangle (4px radius), minimum 44px height.
- **Primary:** Workshop Brass on Workshop Black with compact, bold label type.
- **Hover / Focus:** Use Brass Hover for the hover state. Use a 3px Warm Cream outline on brass controls and a 3px Workshop Brass outline on dark controls, always with adequate offset. Never scale the button.
- **Secondary:** Transparent or Workshop Black with a one-pixel Brass Line border and Warm Cream text.

### Cards / Containers

- **Corner Style:** Restrained rounding (8px radius).
- **Background:** Graphite Surface or no container at all.
- **Shadow Strategy:** Flat at rest.
- **Border:** One-pixel Brass Line only when grouping needs clarification.
- **Internal Padding:** 24px–32px, varied by content density.

Cards are not the default layout. Pricing packages may use one structured comparison region; services and process steps should usually use grid lines, numbering, and whitespace.

### Inputs / Fields

- **Style:** Graphite Surface, Warm Cream text, visible labels, and a one-pixel Fieldstone-derived border.
- **Focus:** Three-pixel brass outline with adequate offset plus a border change.
- **Error / Disabled:** Errors use Status Error plus explicit text and an icon; success uses Status Success plus explicit text and an icon. Disabled controls remain readable.

### Navigation

The wordmark is typographic and left aligned. Desktop navigation is compact, with a single primary email CTA. The current page uses `aria-current`, weight, and a short underline. Mobile navigation opens as a solid graphite region, exposes its expanded state, traps no focus, and closes on Escape.

### Package Comparison

Packages use a structured vertical or column comparison with price, best-fit customer, inclusions, ownership, revision count, and next step visible. Avoid three interchangeable floating cards; the differences must be scannable without hovering.

## Do's and Don'ts

### Do:

- **Do** use Workshop Black, Warm Cream, and Fieldstone for the majority of every page.
- **Do** reserve Workshop Brass for primary actions, focus, and a few meaningful rules.
- **Do** feature David Cornish, ten years of experience, the Eastern Iowa service area, and real working-process details.
- **Do** use real client work only when permission, imagery, and claims are verifiable.
- **Do** maintain WCAG 2.2 AA contrast, keyboard support, visible focus, reduced motion, and 44px touch targets.
- **Do** use responsive images with dimensions and modern formats when photography is introduced.

### Don't:

- **Don't** reproduce generic AI-generated agency templates with centered hero metrics, repeated equal card grids, glowing backgrounds, glass panels, gradient text, emoji icons, or fabricated social proof.
- **Don't** use luxury-agency posturing that conflicts with the practical, affordable offer.
- **Don't** use overt sports branding or any University of Iowa logo, mascot, phrase, uniform motif, or visual treatment that could imply affiliation.
- **Don't** position AI as the product or use faceless outsourcing language.
- **Don't** publish fake projects, testimonials, statistics, addresses, phone numbers, team members, or performance claims.
- **Don't** use pure black, pure white, pill buttons, bounce motion, hover-only actions, or gray text on a gold background.
