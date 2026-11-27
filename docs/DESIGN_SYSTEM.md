# Design system

The initial palette is an approved provisional token set, not a substitute for an official brand manual.

| Token | Value | Use |
| --- | --- | --- |
| Carbon | `#0B0D0E` | primary background |
| Graphite | `#202225` | surfaces |
| Industrial steel | `#92989E` | secondary text/lines |
| Metallic white | `#F2F3F4` | primary text |
| Electric lime | `#D5E54C` | focus, key actions, status |
| Dark olive | `#343A1D` | restrained accent surface |

The shell uses fluid type, semantic headings, a 320px minimum viewport and a high-contrast focus ring. Motion is optional and disabled effectively for users requesting reduced motion. Use native controls and real text before custom controls, and validate contrast whenever a new surface/color pair is added.

## Task 01 implementation

The local-only preview is available at `/design-system` while `pnpm dev` is running. Astro registers it only for the dev command; it is not emitted by the production build and includes `noindex`.

`src/styles/design-system.scss` defines semantic colour, spacing, font, border, shadow and transition tokens. Components live in `src/components/ui`; the shared header includes a native mobile disclosure. Buttons and inputs target at least 48px, text links 44px. Dialogs use the native modal element, Escape dismissal and browser-managed focus. Reduced-motion preferences suppress the loading spinner and motion sample.

Barlow Condensed, Manrope and IBM Plex Mono are hosted through Fontsource packages with Latin Extended subsets; these cover Croatian č, ć, đ, š and ž. They use the SIL Open Font License; package license files accompany the installed distributions. Display sizes use `clamp()`; body, label and monospace styles have separate roles.

The user supplied a raster logo after Task 02. The navigation and footer now use an optimized WebP derived from that source, preserving its full design. It is not a vector extraction; an approved vector and dedicated small-size, favicon and social variants remain desirable before production. The diagonal preview motif is a design element, not an official logo.

The preview contains illustrative, non-inventory product placeholders. Before release, review each actual colour pairing and component against WCAG 2.2 AA, and verify all brand assets and content.
