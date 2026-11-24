# Full-Spectrum Responsive Design Rules

Every UI component and page across the codebase must adhere to these responsive design standards. No UI should break, clip, distort, or cause unwanted scrollbars at any screen resolution, from the smallest mobile device (< 360px) up to 4K displays (3840px+).

---

## 1. Breakpoint Spectrum & Target Viewports

All components must be designed and verified across the full viewport spectrum:

| Breakpoint Tier | Screen Widths | Characteristics & Requirements |
|---|---|---|
| **Compact Mobile** | `< 360px`, `375px` | Single-column stacking, tight container paddings (`px-[16px]`), full-width buttons or stacked CTAs, zero horizontal overflow. |
| **Standard Mobile** | `390px` – `639px` (`sm`) | Generous line spacing, 1-column cards, easy touch targets (min `44px`). |
| **Tablet** | `640px` (`sm`) – `1023px` (`md`) | 2-column or adaptable grid layouts, balanced typography, medium gaps (`gap-[16px]` to `gap-[24px]`). |
| **Figma Desktop Target** | `1024px` (`lg`) – `1440px` (`xl`, `2xl`) | Pixel-perfect realization of Figma specifications (e.g. 1366px base), precise spacing, exact gaps, 3-column / 6-column arrangements. |
| **Large Desktop / FHD** | `1441px` – `1920px` | Centered containers (`mx-auto max-w-[Xpx]`), seamless full-bleed background fills, proportional whitespace. |
| **Ultra-Wide & 4K** | `2560px` (2K) – `3840px`+ (4K) | Content bounded by max-width wrappers to prevent unbounded stretching; background panels and headers extend edge-to-edge without visual seams or cutoffs. |

---

## 2. Core Non-Negotiable Rules

### A. Always Use `px` (Never `rem` or Other Units)
- All styling, dimensions, margins, paddings, gaps, line-heights, border-radii, and font sizes must use `px` units (never `rem`).
- Use direct pixel values or exact Tailwind pixel classes (e.g., `[16px]`, `w-[1246px]`, `text-[24px]`, etc.).
- Common conversions:
  - `77.875rem` → `1246px`
  - `23.375rem` → `374px`
  - `3rem` → `48px`
  - `2.5rem` → `40px`
  - `1.875rem` → `30px`
  - `1.5rem` → `24px`
  - `1.375rem` → `22px`
  - `1.25rem` → `20px`
  - `1rem` → `16px`
  - `0.75rem` → `12px`
  - `0.5rem` → `8px`
  - `0.25rem` → `4px`

### B. Responsive Container Wrapping
- **Never hardcode fixed pixel widths on outer containers** (e.g. never `w-[1246px]`).
- Always use the bounded fluid pattern with max-width in pixels:
  ```tsx
  className="w-full max-w-[1246px] mx-auto ..."
  ```
- This ensures:
  - On screens wider than 1246px (including 1366px, 1920px, and 4K), the container is cleanly centered with exact design specs.
  - On screens narrower than 1246px (mobile, tablets, laptops), the container fluids to 100% width with safe horizontal padding.

### C. Responsive Padding & Spacing Hierarchy
- Pad outer sections with responsive steps using `px`:
  ```tsx
  className="px-[16px] sm:px-[24px] lg:px-[32px] xl:px-[48px]"
  ```
- Never let fixed inner padding swallow all mobile horizontal space. Scale down container paddings:
  - Desktop: `px-[48px] py-[40px]`
  - Mobile/Tablet: `px-[20px] sm:px-[32px] py-[24px] sm:py-[32px]`

### D. Multi-Column Grid Stacking
- Containers with multiple items (e.g. 3-step cards, 4-column features) must stack gracefully:
  ```tsx
  className="grid grid-cols-1 md:grid-cols-3 gap-[24px] lg:gap-[32px] w-full items-start"
  ```
- Grid items must use `w-full` with flexible auto-margins or centered alignments.

### E. Responsive Button Pairs & CTAs
- In desktop designs with button pairs (e.g., "Member Info" and "Apply Now"):
  ```tsx
  className="flex flex-col sm:flex-row items-center justify-center gap-[12px] w-full sm:w-auto"
  ```
- On compact mobile, allow buttons to take full width or maintain comfortable touch ergonomics rather than overflowing container boundaries.

### F. Typography Scaling
- Headings should scale smoothly across breakpoints using `px`:
  ```tsx
  className="text-[24px] sm:text-[28px] lg:text-[30px] font-bold leading-[120%] lg:leading-[100%]"
  ```
- Avoid fixed tight line heights on text that might wrap onto multiple lines on mobile screens (use `leading-relaxed` or `leading-[24px]`).

---

## 3. Checklist for Any New or Modified UI Component

- [ ] **Mobile (`< 640px`):** Does it look visually balanced without horizontal scrollbars, text clipping, or overlapping buttons?
- [ ] **Tablet (`640px` – `1023px`):** Does the grid or flex layout adjust cleanly into 1 or 2 columns?
- [ ] **Figma Canvas (`1024px` – `1440px`):** Does it match Figma dimensions, spacing, colors, and typography pixel-for-pixel?
- [ ] **Wide / 4K (`1920px` – `3840px`):** Is the content cleanly centered within a max-width wrapper, and do background fills extend edge-to-edge?
- [ ] **All units in `px`:** Have all `rem` values been eliminated and converted to `px`?
- [ ] **Dark Mode Support:** Are dark mode classes (`dark:bg-*`, `dark:text-*`, `dark:border-*`) included alongside light mode tokens?
