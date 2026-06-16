# Design System - ABK Redesign

This document captures the visual language, design tokens, and components structure for the new ABK website redesign.

## Theme & Mood

Sleek, dark, premium creative agency. Tinted dark backgrounds with high-contrast vibrant branding red and warm gold accents. The mood should feel expert, sophisticated, and clean.

## Color Palette

All colors are specified using OKLCH to ensure uniform lightness-chroma relationships and vibrant color blending.

| Color Name | Token | OKLCH Value | CSS Hex equivalent (approx) | Role |
|---|---|---|---|---|
| Neutral Deep | `--color-bg` | `oklch(14% 0.01 25)` | `#191818` | Main page background (tinted neutral) |
| Neutral Card | `--color-card` | `oklch(18% 0.015 25)` | `#222020` | Cards, header, elements background |
| Neutral Light | `--color-text` | `oklch(95% 0.01 25)` | `#f5f4f4` | Primary body text, headings |
| Neutral Muted | `--color-muted` | `oklch(70% 0.01 25)` | `#b2afaf` | Secondary/muted copy |
| Brand Accent | `--color-accent` | `oklch(62% 0.25 25)` | `#d91f04` | Branding red (logo color) for key highlights |
| Sub-Accent | `--color-highlight`| `oklch(78% 0.18 55)` | `#f98644` | Creative warm-gold for hover and micro-actions |
| Border Slate | `--color-border` | `oklch(26% 0.015 25)` | `#393636` | Structural borders, grid dividers |

## Typography

We use Google Fonts loaded in the header:
- **Headings (Display)**: `Outfit`, sans-serif (Geometric, bold, professional)
- **Body Text**: `Inter`, sans-serif (Neutral, highly legible)

### Scale & Hierarchy

- **Line Height**: Display headings `1.15`, body text `1.6`.
- **Casing**: Uppercase for small tag labels/overlays; standard title/sentence case for headers.

| Class | Font Size | Line Height | Weight | Usage |
|---|---|---|---|---|
| Display H1 | `4.5rem` / `72px` | `1.1` | `700` (Bold) | Hero main heading |
| Title H2 | `2.5rem` / `40px` | `1.2` | `600` (Semi-Bold) | Section headings |
| Subtitle H3| `1.75rem` / `28px`| `1.3` | `600` (Semi-Bold) | Grid items, card headings |
| Lead Body | `1.25rem` / `20px`| `1.5` | `400` (Regular) | Intro text, hero description |
| Body Text | `1rem` / `16px` | `1.6` | `400` (Regular) | Paragraphs, lists, standard copy |
| Caption/Label| `0.85rem` / `13.6px`| `1.4` | `600` (Semi-Bold) | Tags, testimonials dates, categories |

## Spacing & Layout

- **Base Unit**: `8px`
- **Spacing Scale**:
  - `3xs`: `4px`
  - `2xs`: `8px`
  - `xs`: `12px`
  - `sm`: `16px`
  - `md`: `24px`
  - `lg`: `32px`
  - `xl`: `48px`
  - `2xl`: `64px`
  - `3xl`: `96px`
  - `4xl`: `128px`
- **Capped Line Width**: Capped at `70ch` for standard text bodies.
- **Section Padding**: Spacing alternating between `3xl` (`96px`) and `4xl` (`128px`) to prevent visual fatigue.

## Micro-Interactions & Motion

- **Easing**: Exponential ease-out transitions for smooth user feel.
  - Transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1)` (easeOutQuart).
- **Scale Hover**: Cards lift and expand slightly (`transform: translateY(-4px) scale(1.01)`).
- **Fade-in-up**: On-scroll reveal animation for all main sections.
