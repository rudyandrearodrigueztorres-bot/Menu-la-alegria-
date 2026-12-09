---
name: "Cafetería La Alegría"
description: "Warm, artisanal neighborhood café design system crafted for one-handed NFC mobile menu browsing."
---

## Overview

Cafetería La Alegría blends the warmth of an artisanal neighborhood café with effortless, one-handed mobile usability. Opened instantaneously via a table NFC tag, the interface feels tactile, sunlit, and unhurried—inviting guests to browse breakfast combos, specialty coffees, Latin American homemade classics, and fresh tropical smoothies without visual clutter.

The design style combines **Warm Minimalism** with **Tactile Hospitality**: generous ivory-cream breathing room, crisp pure-white dish cards with subtle warm borders, and clear typographic contrast between editorial serif headings and highly legible geometric sans-serif prices and descriptions.

## Colors

The palette preserves Cafetería La Alegría's signature warm artisanal tones: a sunlit ivory-cream canvas (`#FAF6F0`), pure white dish cards (`#FFFFFF`), deep espresso ink (`#231F1E`), roasted coffee brown (`#6F4E37`) for primary actions, and warm amber (`#D97706`) for 3D/AR highlights and featured badges.

- **Primary (`#6F4E37`):** Roasted coffee brown used for active category tabs, primary CTAs, and brand accents.
- **Secondary (`#904D00` / `#D97706`):** Warm amber used for "Ver en 3D" badges, AR triggers, and active filter highlights.
- **Surface (`#FAF6F0` / `#FFFFFF`):** Warm ivory-cream page canvas paired with pure white elevated cards for effortless outdoor and indoor legibility.

```yaml
colors:
  ivory-cream: "#FAF6F0"
  pure-white: "#FFFFFF"
  espresso-ink: "#231F1E"
  roasted-coffee: "#6F4E37"
  warm-amber: "#D97706"
  light:
    primary: "#6F4E37"
    on-primary: "#FFFFFF"
    primary-container: "#FFEDE4"
    on-primary-container: "#2D1604"
    secondary: "#904D00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDCC3"
    on-secondary-container: "#4D2600"
    tertiary: "#24434B"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#C8E8F3"
    on-tertiary-container: "#001F27"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF6F0"
    on-background: "#231F1E"
    surface: "#FAF6F0"
    on-surface: "#231F1E"
    surface-variant: "#F1DFD6"
    on-surface-variant: "#50453E"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F0EA"
    surface-container: "#EBE8E2"
    surface-container-high: "#E6E2DC"
    outline: "#82746D"
    outline-variant: "#D4C3BA"
    inverse-surface: "#31302D"
    inverse-on-surface: "#F4F0EA"
  dark:
    primary: "#EABDA0"
    on-primary: "#452A16"
    primary-container: "#6F4E37"
    on-primary-container: "#FFEDE4"
    secondary: "#FFB77D"
    on-secondary: "#4D2600"
    secondary-container: "#904D00"
    on-secondary-container: "#FFDCC3"
    tertiary: "#ACCCD6"
    on-tertiary: "#15343D"
    tertiary-container: "#24434B"
    on-tertiary-container: "#C8E8F3"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141310"
    on-background: "#E6E2DC"
    surface: "#141310"
    on-surface: "#E6E2DC"
    surface-variant: "#50453E"
    on-surface-variant: "#D4C3BA"
    surface-container-lowest: "#0F0E0B"
    surface-container-low: "#1C1C18"
    surface-container: "#20201C"
    surface-container-high: "#2B2A26"
    outline: "#9C8E86"
    outline-variant: "#50453E"
    inverse-surface: "#E6E2DC"
    inverse-on-surface: "#31302D"
```

## Typography

A high-contrast editorial pairing: **Playfair** brings artisanal café character to brand titles and category headings, while **Poppins** provides crisp, open legibility for dish descriptions, allergen chips, and tabular prices (`tabular-nums`). **Source Code Pro** is reserved for NFC table codes or order reference IDs.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column fluid layout (`390px` base viewport, centered `max-w-md` on larger screens) built on a strict **4px / 8px** spacing grid. Horizontal page margins stay at `16px` (`page-margin`), card internal padding at `16px`, and vertical gaps between dish cards at `12px` so multiple dishes remain scannable within a single thumb-scroll viewport.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal layering** and **crisp warm outlines** (`outline-variant` `#D4C3BA`) rather than heavy drop shadows. Dish cards sit in pure white (`surface-container-lowest`) against the warm ivory-cream canvas (`surface`), with subtle 1px borders and gentle elevation only on sticky headers, floating order bars, and modal sheets.

## Shapes

Friendly, tactile rounded corners that echo ceramic cups and artisan menu cards: `16px` (`lg`) for dish cards, `24px` (`xl`) for bottom sheets and 3D modal viewports, and `9999px` (`full`) for category pills, language toggles, and allergen filter chips.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Responsive and grounded: category tab switches and chip toggles settle in `120ms`, while bottom sheets and the 3D dish modal enter smoothly in `240ms` with a decelerating curve. Honors `prefers-reduced-motion` and animates only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, welcoming, and clear—like a friendly barista explaining today's specials. Avoid stiff corporate phrasing or excessive punctuation.
- **Capitalisation:** Sentence case for dish descriptions, buttons, and filter chips; Title Case for category headings and dish names.
- **Numbers & prices:** Always format prices with a comma decimal and trailing euro symbol (`4,40 €`, `1,90 €`) using `tabular-nums` for vertical alignment.
- **Bilingual parity:** Every UI label, category, dish name, and description supports instant switching between Spanish (`ES`) and English (`EN`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
