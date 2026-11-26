---
name: Palamedi Automotores
description: Dark-bay nocturnal showroom catalog and mobile-first stock manager in charcoal-anthracite and vermilion-orange for Av. Luján 3822, Santo Tomé.
colors:
  vermilion: "#d43a16"
  vermilion-hover: "#bc3211"
  vermilion-vivid: "#f04e23"
  vermilion-text: "#ff825c"
  amber: "#eab308"
  amber-ink: "#120d02"
  asphalt: "#0d0f12"
  bay: "#15181e"
  steel: "#1e222a"
  steel-hover: "#272d38"
  sold-surface: "#1b1f27"
  border: "#2b313c"
  border-strong: "#414a5b"
  white: "#ffffff"
  ink-secondary: "#c5cdd9"
  ink-muted: "#98a3b4"
typography:
  display:
    fontFamily: "'Saira Condensed', Arial, sans-serif"
    fontSize: "clamp(2.35rem, 4.4vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "'Saira Condensed', Arial, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Saira Condensed', Arial, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Saira', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "'Saira Condensed', Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  sharp: "0px"
  chamfer: "2px"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2.5rem"
  2xl: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.chamfer}"
    padding: "0.7rem 1.45rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-hover}"
  button-secondary:
    backgroundColor: "{colors.steel}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.chamfer}"
    padding: "0.7rem 1.25rem"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.steel-hover}"
  input-field:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.chamfer}"
    padding: "0.65rem 0.9rem"
    height: "48px"
  category-pill:
    backgroundColor: "{colors.asphalt}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.chamfer}"
    padding: "0 0.5rem"
    height: "48px"
  category-pill-active:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.white}"
  vehicle-card:
    backgroundColor: "{colors.bay}"
    textColor: "{colors.white}"
    rounded: "{rounded.chamfer}"
    padding: "1.1rem 1.15rem 1.2rem"
  status-badge-available:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.sharp}"
    padding: "0.36rem 0.85rem 0.36rem 1.18rem"
  status-badge-reserved:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.amber-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sharp}"
    padding: "0.36rem 0.85rem 0.36rem 1.18rem"
---

# Design System: Palamedi Automotores

## Overview

**Creative North Star: "La Vidriera de Av. Luján"**

Palamedi Automotores translates the physical charcoal-and-vermilion facade at Av. Luján 3822, Santo Tomé into a nocturnal, high-contrast automotive showroom. Deep asphalt (`#0d0f12`) and bay (`#15181e`) surfaces let unretouched dealership photography carry the visual weight while sharp `0px` and `2px` edges, `-16deg` diagonal fascia slashes, and condensed athletic typography keep every unit spec scannable at a glance.

The system serves two distinct operational tempos without breaking visual continuity: a persuasive public storefront built around instant filtering and prefilled WhatsApp inquiries, and a restrained mobile-first stock management view (`#admin`) where fixed `rem` sizing, one-tap status toggles, and tactile `48px` controls let staff publish or update units in seconds from the showroom floor.

**Key Characteristics:**
- Dark charcoal-anthracite surface stack (`#0d0f12`, `#15181e`, `#1e222a`) paired with a single vermilion-orange brand accent (`#d43a16` / `#f04e23`) and acrylic white (`#ffffff`).
- Condensed uppercase display typography (`Saira Condensed`, weights `600`–`800`) paired with geometric sans-serif body copy (`Saira`, weights `400`–`700`) and tabular numerals (`font-variant-numeric: tabular-nums`) for years, mileage, and pricing.
- Precision architectural geometry (`0px` sharp structural frames, `2px` chamfered controls) accented by `-16deg` skewed stripes and clipped parallelogram spec plates.
- Real dealership photography framed in `4:3` containers with dark gradient overlays and zero decorative eyebrow kickers above section headings.

## Colors

A dark nocturnal surface hierarchy dominated by charcoal-anthracite neutrals, punctuated strictly by vermilion-orange for primary actions and availability, and amber gold reserved exclusively for reserved units.

### Primary
- **Vermilion Action** (`vermilion` / CSS `--color-crimson`): Primary CTA fills (WhatsApp inquiry, active category pills, available status ribbons, featured rank badges, focus outlines, text selection).
- **Vermilion Pressed** (`vermilion-hover` / CSS `--color-crimson-hover`): Hover and pressed background state for primary buttons and card WhatsApp triggers.
- **Vermilion Fascia** (`vermilion-vivid` / CSS `--color-crimson-vivid`): Diagonal `-16deg` hero divider stripe, brand slash mark, card hover border highlight, Leaflet map pin ring, and inline spec icons.
- **Vermilion Text** (`vermilion-text` / CSS `--color-crimson-text`): High-legibility accent text on dark backgrounds for financing notes (`priceNote`), form validation errors (`:user-invalid`), and available count metrics.

*(Implementation note: `src/styles/global.css` retains the `--color-crimson*` custom property names from the base template while binding them to these vermilion-orange hex values; `PRODUCT.md` and the surface brief cite `#e8431b` / `#ff5a2f` conceptually, while the shipped stylesheets standardize `#d43a16`, `#f04e23`, and `#ff825c`.)*

### Secondary
- **Showroom Amber** (`amber` / CSS `--color-amber`): Reserved exclusively for the `Reservado` commercial status badge, card border tint (`rgba(234, 179, 8, 0.55)`), and admin reserved-unit counter.
- **Amber Ink** (`amber-ink` / CSS `--color-amber-ink`): High-contrast dark ink paired on top of `amber` status badges and active reserved toggles.

### Neutral
- **Asphalt** (`asphalt` / CSS `--color-asphalt`): Root page canvas, form field wells, detail spec tiles, modal topbar, and admin item rows.
- **Bay** (`bay` / CSS `--color-bay`): Primary card surface, filter deck, location grid, modal body, and admin panel containers.
- **Steel** (`steel` / CSS `--color-steel`): Secondary interactive surfaces (secondary buttons, close/carousel icon buttons, unhighlighted spec plates, file selector button).
- **Steel Hover** (`steel-hover` / CSS `--color-steel-hover`): Hover state for secondary buttons and mode-toggle buttons.
- **Sold Surface** (`sold-surface` / CSS `--color-sold-surface`): Dimmed card background for `vendido` units (paired with `opacity: 0.78` and `grayscale(0.75)` imagery).
- **Border** (`border` / CSS `--color-border`): Structural dividers, card resting borders, header/footer hairlines, and spec box outlines.
- **Border Strong** (`border-strong` / CSS `--color-border-strong`): Emphasized perimeter strokes on the hero frame, filter deck, modals, inputs, and secondary buttons.
- **Acrylic White** (`white` / CSS `--color-white`): Primary headings, body text, prices, and high-contrast button ink.
- **Secondary Ink** (`ink-secondary` / CSS `--color-ink-secondary`): Subtitles, vehicle version lines, metadata, descriptions, and resting navigation labels.
- **Muted Ink** (`ink-muted` / CSS `--color-ink-muted`): Placeholders, uppercase spec labels, footer secondary metadata, and disabled button text.

### Named Rules
**The Vermilion Restraint Rule.** Vermilion-orange is reserved for primary WhatsApp conversion actions, active filter states, `Disponible` badges, and the signature `-16deg` fascia stripe; never flood large container backgrounds with accent color.
**The Amber Reservation Rule.** `#eab308` (`amber`) appears solely to signal `Reservado` vehicle status and its admin counter, never as a generic decorative highlight.

## Typography

**Display Font:** `'Saira Condensed', Arial, sans-serif` (self-hosted WOFF2 in `600`, `700`, `800`)
**Body Font:** `'Saira', system-ui, -apple-system, sans-serif` (self-hosted variable WOFF2 `400`–`700`)

**Character:** Industrial, wide-shouldered automotive stencil energy in `Saira Condensed` for model names, prices, and slanted plates, anchored by clean, open-aperture `Saira` for readable descriptions and form input.

### Hierarchy
- **Display** (`800`, `clamp(2.35rem, 4.4vw, 3.9rem)`, `0.98` line-height, `-0.015em` tracking): Uppercase hero vehicle title (`.vidriera-title`) in the opening showcase.
- **Headline** (`800`, `clamp(1.85rem, 3vw, 2.5rem)`, `0.98` line-height, `-0.015em` tracking): Uppercase section headers (`Destacados de Salón`, `Catálogo Completo`, `Salón en Santo Tomé`) and `1.75rem` fixed-scale admin header (`.admin-title`).
- **Title** (`800`, `1.55rem`, `0.98` line-height, `-0.015em` tracking): Uppercase card model headings (`.card-title`), desktop header wordmark (`.brand-name`), and `1.35rem` admin box headings (`.admin-box-title`).
- **Body** (`400`–`600`, `1rem`, `1.5` line-height, `max-width: 68ch` on paragraphs): Vehicle descriptions, dealership info rows, filter counts, and modal specs.
- **Label** (`700`–`800`, `0.78rem`–`1.12rem`, `0.03em`–`0.06em` tracking, uppercase): Form labels (`0.95rem`), navigation links (`0.96rem`–`1.05rem`), primary CTAs (`1.12rem`), status badges (`0.9rem`), and detail spec labels (`0.78rem`).

### Named Rules
**The Tabular Spec Rule.** All years, mileage counts, prices, rank numbers, and inventory totals use `font-variant-numeric: tabular-nums` (`.tabular`) so columns and badges align without horizontal jitter.
**The Zero-Kicker Rule.** Section heads (`.section-head`) pair a bold uppercase `Saira Condensed` title directly with a right-aligned metadata line over a `2px` bottom rule—never stack eyebrow kickers above headings.

## Layout

Centered single-container rhythm (`width: min(1320px, calc(100% - 2rem))` on mobile, `min(1320px, calc(100% - 3.5rem))` at `768px+`) divided into distinct horizontal bands separated by `1px`–`2px` `#2b313c` structural borders.

- **Sticky Header (`.site-header`):** Two-row grid on mobile (`minmax(0, 1fr) auto` with full-width nav bar below a `1px` border) collapsing into a single `4.5rem` flex bar at `820px+`.
- **Hero Showcase (`.vidriera-section`):** Single-column stack on mobile switching at `960px` to an asymmetric `1.05fr 1.15fr` split (`min-height: 410px`) bisected vertically by the vermilion diagonal bar.
- **Filter Deck (`.filter-deck`):** Single-column vertical stack on mobile expanding to a `1.5fr 1.6fr 1fr 0.9fr 1fr` bottom-aligned grid at `960px+`, followed by a `border-top` status footer.
- **Vehicle Grid (`.vehicle-grid`):** `1` column below `680px`, `2` columns at `680px+`, and `3` columns at `1060px+` with a uniform `1.35rem` (`21.6px`) gap.
- **Location Split (`.location-grid`):** Stacked info and Leaflet map below `900px`, transitioning to `1fr 1.35fr` side-by-side at `900px+`.
- **Admin Workspace (`.admin-layout`):** `2`-column stat tiles (`4` columns at `768px+`) above a single-column list that splits into `1.65fr 1fr` (inventory list + featured order/WhatsApp sidebar) at `1024px+`.
- **Spacing Scale:** Built on `:root` steps `0.5rem` (`xs`), `0.75rem` (`sm`), `1rem` (`md`), `1.5rem` (`lg`), `2.5rem` (`xl`), and `4rem` (`2xl`).

## Elevation & Depth

Surfaces convey hierarchy primarily through crisp `1px` structural borders (`#2b313c` / `#414a5b`) and stepwise charcoal luminance shifts (`#0d0f12` -> `#15181e` -> `#1e222a`), reserving deep drop shadows strictly for floating containers, active hover lift, and top-layer `<dialog>` modals.

### Shadow Vocabulary
- **Elevated** (`box-shadow: 0 16px 36px rgba(0, 0, 0, 0.58)`): Applied at rest to the hero `.vidriera-frame`, Leaflet control bars, and `.toast-banner`, and dynamically on `.vehicle-card:hover` (`translateY(-3px)`).
- **Float** (`box-shadow: 0 24px 56px rgba(0, 0, 0, 0.72)`): Reserved for `<dialog>` modal sheets over a blurred dark backdrop (`rgba(5, 6, 9, 0.84)` + `blur(5px)`).
- **Vermilion Lift** (`box-shadow: 0 10px 24px rgba(240, 78, 35, 0.34)`): Applied exclusively on `.btn-primary:hover` alongside a subtle `translateY(-1px)` lift.

### Named Rules
**The Border-First Depth Rule.** Resting catalog cards, filter decks, and admin boxes sit flat on `#15181e` framed by `1px` borders; elevation shadows enter only for the hero frame, hovered cards, toasts, and modal dialogs.

## Shapes

Sharp industrial chassis geometry mixing `0px` square architectural containers (hero frame, filter deck, location grid, admin panels, detail spec boxes) with a tight `2px` chamfer (`--radius-chamfer`) on interactive controls, inputs, buttons, and vehicle cards.

- **Slanted Fascia Signature:** `-16deg` skew (`transform: skewX(-16deg)`) on the header `.brand-slash` and hero `.vidriera-media::before` stripe, mirrored by `9px`–`11px` clipped polygon corners (`clip-path: polygon(...)`) on hero `.spec-plate` tags, hero `.btn-primary`, and card `.ribbon-category` / `.status-badge` banners.
- **Circular Pin Exception:** Only the brand emblem (`PalamediEmblem`) and the Leaflet showroom map marker (`42px` circle with `3px solid #f04e23` ring) use circular geometry.

### Named Rules
**The 2px Chamfer Limit.** Interactive controls never exceed `2px` border radius (`--radius-chamfer`), keeping pills, buttons, inputs, and cards mechanically crisp and avoiding soft consumer rounding.

## Components

Tactile, glove-friendly `48px` interactive targets (expanding to `52px` on coarse pointers) built around instant WhatsApp conversion and unmistakable commercial status signaling.

### Buttons
- **Shape:** Tightly chamfered (`2px` radius); the hero `.vidriera-actions .btn-primary` uses a `11px` diagonal polygon clip-path instead of border-radius.
- **Primary (`.btn-primary`):** Vermilion background (`#d43a16`), acrylic white uppercase `Saira Condensed` `800` text (`1.12rem`), `0.7rem 1.45rem` padding, `48px` min-height.
- **Hover / Focus:** Shifts to `#bc3211`, lifts `translateY(-1px)` with vermilion glow (`0 10px 24px rgba(240, 78, 35, 0.34)`), and displays a `2px solid #d43a16` (`2px` offset) focus ring.
- **Secondary / Reset (`.btn-secondary`, `.btn-text-reset`):** Steel background (`#1e222a`), `1px solid #414a5b` border, white `Saira Condensed` `700` text; hover shifts to `#272d38` with `#ffffff` border. Card actions pair compact `44px` `.btn-card-wa` and `.btn-card-detail` buttons.

### Chips
- **Category Pills (`.category-pill`):** `48px` height, `#0d0f12` fill, `1px solid #414a5b`, `#c5cdd9` uppercase label. Hover shifts border and text to `#ffffff`; checked state fills `#d43a16` with `#ffffff` text.
- **Diagonal Spec Plates (`.spec-plate`):** `0px` border-radius with `9px` diagonal `clip-path` ends, `#1e222a` fill (or `#d43a16` on `.spec-plate-transfer`), and `#f04e23` inline icons.
- **Status Badges (`.status-badge`):** Top-right diagonal banner (`10px` left clip) in `#d43a16` / `#ffffff` (`disponible`), `#eab308` / `#120d02` (`reservado`), or `#323846` / `#ffffff` (`vendido`).

### Cards / Containers
- **Corner Style:** `2px` chamfer (`--radius-chamfer`) on `.vehicle-card`; `0px` square on `.filter-deck`, `.admin-panel-box`, and `.location-grid`.
- **Background:** `#15181e` (`bay`) at rest; `#1b1f27` (`sold-surface`) at `0.78` opacity when `data-status="vendido"`.
- **Shadow Strategy:** Flat at rest; lifts `translateY(-3px)` with `--shadow-elevated` and `#f04e23` border on hover.
- **Border:** `1px solid #2b313c` (`rgba(234, 179, 8, 0.55)` when `data-status="reservado"`).
- **Internal Padding:** `1.1rem 1.15rem 1.2rem` on `.card-body` below a full-bleed `4:3` photo button with top status ribbon and bottom gradient spec bar.

### Inputs / Fields
- **Style:** `1px solid #414a5b` stroke, `#0d0f12` background, `2px` radius, `48px` min-height (`52px` on `@media (pointer: coarse)`), `0.65rem 0.9rem` padding, `#98a3b4` placeholder.
- **Focus / Validation:** `2px solid #d43a16` focus-visible outline (`2px` offset) and `#d43a16` caret; `:user-invalid` shifts border to `#ff825c`.
- **File Upload:** Styled `::file-selector-button` in `#1e222a` with `Saira Condensed` `700` uppercase label, turning `#d43a16` on hover.

### Navigation
- **Style & States:** Sticky `rgba(9, 10, 12, 0.94)` bar with `10px` backdrop blur and `1px solid #2b313c` bottom divider. `.nav-link` items (`36px` mobile, `42px` desktop) hover to `#15181e` + `#2b313c` border; active state uses `#1e222a` + `#d43a16` border. The `.btn-mode-toggle` button switches to `#d43a16` fill when `aria-pressed="true"` with a tabular `.count-pill`.

### Signature Components
- **Vidriera Hero Frame (`.vidriera-frame`):** Two-column showcase pairing copy, diagonal spec plates, and clipped WhatsApp CTA on a `#111318`–`#171b23` linear gradient with a `4:3`+ showroom photo separated by a `22px` skewed (`-16deg`) `#f04e23` bar and floating price tag.
- **Native Modal Carousel (`VehicleModal` + `<dialog>`):** Native top-layer `<dialog closedby="any">` using CSS `@starting-style` clip-path/scale entry transitions and a CSS `scroll-snap-type: x mandatory` gallery track with `42px` prev/next controls and `28px` hit-target dash markers.
- **1-Click Status Segmented Control (`.status-segment`):** Compact 3-way toggle (`Disponible` / `Reservado` / `Vendido`) inside `#admin` rows with `38px` minimum height and immediate semantic fills.

## Do's and Don'ts

### Do:
- **Do** keep every touch control at `48px` min-height in public forms/buttons (`52px` on coarse pointers) and `38px`–`44px` minimum in dense card/admin actions.
- **Do** apply `.tabular` (`font-variant-numeric: tabular-nums`) to every year, mileage, price, rank, and inventory count.
- **Do** pair `Saira Condensed` uppercase (`700`/`800`) headings and controls with `Saira` (`400`–`600`) body descriptions, keeping paragraphs within `68ch`.
- **Do** use native `<dialog>` with `overscroll-behavior: contain` and `prefers-reduced-motion` guards for vehicle details and admin forms.
- **Do** use real vehicle photography in `4:3` aspect containers (`object-fit: cover; object-position: center 65%`) with bottom dark gradient scrims behind overlaid specs.

### Don't:
- **Don't** add eyebrow kickers above section headings or round buttons/cards beyond `2px` (`--radius-chamfer`).
- **Don't** use `#eab308` (`amber`) outside `Reservado` vehicle status badges and counters, or use vermilion-orange as a full-page or full-card background.
- **Don't** invent placeholder images, emoji/glyph icons, or unverified pricing—keep `"Consultar"` where price is omitted and inline stroke SVGs from `Icons.tsx`.
- **Don't** break the `1px`–`2px` `#2b313c` / `#414a5b` structural borders with heavy drop shadows on resting catalog cards or admin list items.
