<!-- Foundations (colors incl. Teal/Slate/Danger ramps, Manrope typography, near-zero elevation, 8px spacing, rounded scale) and Components (section 5, incl. lucide icons) are documented. Re-run /impeccable document once the component code exists to reconcile any drift. -->

---
name: Entry Permit
description: A fast, trustworthy way to request and present a government office entry permit.
colors:
  teal-50: "#f0fdfa"
  teal-100: "#ccfbf1"
  teal-200: "#99f6e4"
  teal-300: "#5eead4"
  teal-400: "#2dd4bf"
  teal-500: "#14b8a6"
  teal-600: "#0d9488"
  teal-700: "#0f766e"
  teal-800: "#115e59"
  teal-900: "#134e4a"
  teal-950: "#042f2e"
  slate-50: "#f8fafc"
  slate-100: "#f1f5f9"
  slate-200: "#e2e8f0"
  slate-300: "#cbd5e1"
  slate-400: "#94a3b8"
  slate-500: "#64748b"
  slate-600: "#475569"
  slate-700: "#334155"
  slate-800: "#1e293b"
  slate-900: "#0f172a"
  slate-950: "#020617"
  danger-50: "#fef2f2"
  danger-100: "#fee2e2"
  danger-200: "#fecaca"
  danger-300: "#fca5a5"
  danger-400: "#f87171"
  danger-500: "#ef4444"
  danger-600: "#dc2626"
  danger-700: "#b91c1c"
  danger-800: "#991b1b"
  danger-900: "#7f1d1d"
  danger-950: "#450a0a"
typography:
  display:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "normal"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.01em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
  "4xl": "96px"
---

# Design System: Entry Permit

## 1. Overview

**Creative North Star: "The Civic Front Desk"**

Entry Permit should feel like the best-run front desk at a public office: a clear sign, a short queue, and a clerk who tells you exactly what to do next. Nothing here is trying to sell, persuade, or delight for its own sake — it's trying to get a visitor from "I need to enter this building" to "I have a valid permit" in as few steps and as little doubt as possible. The palette stays mostly neutral so a single teal accent, drawn from a full 50–950 ramp, can do all the pointing: this is the button to press, this is the status that matters right now.

The system explicitly rejects the feel of a legacy government portal — dense bureaucratic forms, unexplained codes, inconsistent styling, dead-end errors — and just as explicitly rejects marketing-style flourish: no persuasive copy, no hero sections, no decorative motion. It draws instead from GOV.UK's plain-language clarity, Linear's crisp efficiency, and Stripe Docs' calm precision.

**Key Characteristics:**
- Mostly neutral surface; one accent ramp (teal), used sparingly and consistently for action and status
- Plain-language copy over official jargon
- Mobile-first, one-glance layouts — assume a visitor standing in line on a phone
- Near-instant, functional motion; nothing decorative or scroll-driven
- Near-zero elevation; hierarchy comes from color and spacing, not shadow

### Spacing

An 8px-based scale, one step tighter at the bottom (4px) for icon/label gaps. Every margin, padding, and gap in the system should resolve to one of these steps — no arbitrary pixel values.

- **xs** (4px): icon-to-label gaps, tight inline spacing
- **sm** (8px): gap between a label and its field, gap between stacked inline elements
- **md** (16px): default field spacing, internal padding for compact components (chips, inline alerts)
- **lg** (24px): spacing between form field groups, default card/container padding
- **xl** (32px): spacing between major sections within a screen
- **2xl** (48px): spacing above/below a screen's display heading
- **3xl** (64px): top-level page padding on tablet and desktop
- **4xl** (96px): rarely used — only for generous top/bottom breathing room on wide desktop layouts

**The Grid Rule.** Every spatial value in the product traces back to this 8px scale (with the single 4px exception for `xs`). If a value doesn't fit the scale, the layout is wrong, not the scale.

## 2. Colors

Restrained strategy: two full 50–950 ramps — Teal (accent) and Slate (neutral) — carry the entire interface, with a third **Danger** ramp reserved strictly for negative/error states. The accent ramp is used on no more than ~10% of any given screen; everything else comes from Slate. Danger is rarer still — it appears only when something is genuinely wrong.

### Primary — Teal Ramp
- **teal-50** (`#f0fdfa`) / **teal-100** (`#ccfbf1`): tint backgrounds for success/ready banners and selected-state fills. Never used for text.
- **teal-500** (`#14b8a6`): focus rings and outline states.
- **teal-600** (`#0d9488`): the default primary action color — buttons, links, active status. This is "the" accent; if a screen has an accent color, it's this one.
- **teal-700** (`#0f766e`): hover/pressed state for primary actions.
- **teal-800 – teal-950** (`#115e59` → `#042f2e`): reserved for text set directly on a teal-tinted surface (e.g. a filled status badge), never on Paper.

### Neutral — Slate Ramp
- **slate-50** (`#f8fafc`): base page background (Paper).
- **slate-100** (`#f1f5f9`): subtle surface fill — cards, input backgrounds, table row stripes.
- **slate-200** (`#e2e8f0`): borders, dividers, input outlines at rest.
- **slate-400** (`#94a3b8`): placeholder text, disabled text — the lightest text is allowed to go, per the 4.5:1 contrast floor against Paper.
- **slate-500 – slate-600** (`#64748b` / `#475569`): secondary/helper text.
- **slate-700** (`#334155`): default body text on Paper.
- **slate-900** (`#0f172a`): headings and primary text (Ink).
- **slate-950** (`#020617`): reserved for text on the rare dark surface (e.g. a status bar), not for use on Paper.

### Negative — Danger Ramp
Reserved exclusively for error and negative states. Never used for decoration, emphasis, or anything that isn't genuinely wrong.
- **danger-50** (`#fef2f2`) / **danger-100** (`#fee2e2`): tint backgrounds for error banners and negative status badges.
- **danger-200** (`#fecaca`): error borders on a danger-tinted surface.
- **danger-500** (`#ef4444`): the negative status dot.
- **danger-600** (`#dc2626`): the dominant "Invalid" verification surface fill and the Deny action. On this fill, use `slate-50` text (large text only — the verdict).
- **danger-700** (`#b91c1c`): negative text on Paper — inline error messages, error field borders (5.9:1 on white, meets AA for body text).
- **danger-800** (`#991b1b`): text set on a danger-50/100 tint (e.g. a rejected status badge).

### Named Rules
**The One Signal Rule.** teal-600 (and its teal-700 hover state) is the only color used for primary actions and "ready/valid" status. It never appears as decoration, background wash on its own, or a secondary button color — that's what the Slate ramp is for.

**The Ramp Discipline Rule.** Never introduce a one-off hex value. Every color in the product must be a named step on the Teal, Slate, or Danger ramp above.

**The Danger Restraint Rule.** The Danger ramp signals error and only error. Never reach for red to add emphasis, urgency, or visual interest — if nothing is wrong, there is no red on the screen.

## 3. Typography

**Display Font:** Manrope (Google Fonts) — `ui-sans-serif, system-ui, sans-serif` fallback
**Body Font:** Manrope — same family, lighter weights
**Label Font:** Manrope — same family, semibold

Load via `next/font/google` (the framework's font optimizer). It fetches Manrope from Google Fonts at build time and self-hosts it — no runtime request to Google, no layout shift. Self-hosting also fits the product's privacy posture (DPDP model): the visitor's browser never calls a third party. Wire it in the root layout and expose it as a CSS variable that `globals.css` consumes:
```tsx
// app/layout.tsx
import { Manrope } from "next/font/google";
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});
// apply manrope.variable on <html>; globals.css sets font-family: var(--font-manrope)
```
Do not use a `<link>` tag to Google's CDN — it leaks a request to a third party and reintroduces layout shift.

**Character:** One geometric-humanist sans doing every job — headings, body, labels, form fields — so the interface reads as one calm, modern voice instead of a composed system with parts to interpret. Manrope's slightly rounded terminals soften what would otherwise read as a cold, purely technical utility.

### Hierarchy
- **Display** (700, `clamp(1.75rem, 1.4rem + 1.5vw, 2.5rem)`, line-height 1.15, tracking -0.02em): Screen titles only ("Request a Permit", "Your Permit").
- **Headline** (600, `clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)`, line-height 1.25, tracking -0.01em): Section headers within a flow (e.g. "Visitor Details", "Visit Date").
- **Title** (600, 1.125rem, line-height 1.3): Card and list-item titles, field group labels.
- **Body** (400, 1rem, line-height 1.55, max 65–75ch): Instructions, helper text, confirmation copy.
- **Label** (600, 0.8125rem, tracking 0.01em): Form field labels, status tags, buttons.

### Named Rules
**The One Voice Rule.** No second typeface. Hierarchy comes from weight and size within Manrope's own range (400/600/700), not from mixing families — keeps the interface reading as calm and official rather than assembled.

## 4. Elevation

Near-zero. This system does not use shadow as a design device — depth comes from the Slate ramp (Paper vs. slate-100 surfaces) and 1px slate-200 borders. The one exception is transient, floating UI (menus, popovers, toasts) that sits above page content and needs just enough separation to read as "temporary," not "structural."

### Shadow Vocabulary
- **shadow-float** (`box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08)`): the only shadow in the system. Used exclusively on menus, dropdowns, popovers, and toasts — anything that overlays content and should feel temporary.

### Named Rules
**The Near-Zero Rule.** If it's not floating above other content, it has no shadow — flat card, flat button, flat input, always. A shadow is a signal that something is temporarily overlaying the page, not a decoration for permanent surfaces.

## 5. Components

Every component is built from the Teal/Slate ramps, the Manrope hierarchy, the 8px spacing scale, the `rounded` scale, and the Near-Zero elevation rule. Radius: `rounded.sm` (6px) for controls (buttons, inputs, badges), `rounded.md` (8px) for containers, `rounded.lg` (12px) for the permit and other signature surfaces, `rounded.full` only for status dots and small avatars. Intended feel across the board: efficient and confident — hairline slate-200 borders, no ambient shadow, no rounded-pill playfulness, functional first.

**Responsive baseline.** Mobile-first. Layouts are single-column and full-width (minus page padding) up to ~640px, where the "narrow" breakpoint sits; multi-region layouts (queue + detail, identity match side-by-side) begin splitting at ~768px. Breakpoints are not yet tokenized — treat ~640px and ~768px as the two working thresholds until formalized. All interactive targets are ≥44px tall on touch. **The Reachable Rule:** on mobile, the primary action stays within thumb reach — sticky to the bottom of the viewport on long forms, never stranded above the fold.

**Focus & touch (applies to every interactive component).** Focus-visible is a 2px `teal-500` (#14b8a6) ring offset 2px from the element — never removed. Minimum touch target 44×44px regardless of visual size. Disabled controls drop to `slate-400` (#94a3b8) text/border on `slate-100` (#f1f5f9) fill, cursor not-allowed, and are removed from the tab order only when semantically inert.

### App Shell

- **Appearance:** sticky top bar, 56px height, `slate-50` fill, `slate-200` 1px bottom border (flat, no shadow — Near-Zero Rule), horizontal padding `md`–`lg`, plus `padding-top: env(safe-area-inset-top)` so it clears device notches. z-index `--z-sticky`.
  - **Left:** either the wordmark "Entry Permit" (Title token, slate-900) on a top-level/home screen, or a Back affordance (`ChevronLeft` 16px + "Back", Label token, slate-500, hover slate-700) when the screen is nested — mutually exclusive, driven by a `variant` prop. This replaces the back-button pattern previously duplicated per-screen.
  - **Right:** a Profile Card — the signed-in user's on-file photo (24px circle, `rounded.full`) + name (Label token, slate-900, truncates), the two acting as one tappable unit. Tapping opens a small floating menu (the one permitted `shadow-float`, `slate-50` fill, `slate-200` border, `rounded.md`) containing a single **Sign out** action.
  - Content below the bar sits in each screen's existing centered container — App Shell frames what's already there, it doesn't introduce a new content width.
- **States:** menu/sheet closed / menu open (desktop) / sheet open (mobile) / no photo yet (rare — falls back to a plain `slate-200` circle with the name's first initial in `slate-700`).
- **Responsive:** the bar's height (56px) and left slot are identical at every width. The right slot adapts:
  - **≥640px:** the full profile card (avatar + name) is visible; tapping opens the `shadow-float` dropdown menu (Sign out) anchored beneath it.
  - **<640px:** the profile card collapses to a single hamburger icon button (`Menu`, 20px, `slate-700`) to keep the bar uncluttered at narrow widths. Tapping opens a bottom sheet — the same mobile-overlay pattern already used by Select and DateTimeWindowPicker, not a new side-drawer motif — containing the profile summary (avatar + name + role tag) at top and Sign out below.
  - No hamburger item list beyond profile + Sign out; there's no second nav destination yet. Add real nav items only when a role actually has more than one place to go.
- **Explicitly deferred — do not add without a real feature behind it:** no search input, no notification bell. Neither has a searchable data set or a notification system to back it yet; adding the icon without the feature is dead UI. Add them in their own pass once a real need exists (e.g. a searchable Officer queue).

### Icons

**Library:** [lucide-react](https://lucide.dev) (`lucide-react`), imported per-icon so only used glyphs ship. Lucide's line style — even 2px strokes, rounded joins, geometric-humanist forms — is the visual match for Manrope and the "efficient, calm, official" register. No second icon set; lucide is the only source, the way Manrope is the only typeface.

- **Stroke & size:** default `strokeWidth={2}`, sized in even steps — 16px (inline with Label/Body text), 20px (buttons, inputs, list rows), 24px (section headers, empty-state and result glyphs). Set size via the `size` prop or a `width`/`height` of 16/20/24; never scale a glyph to an off-scale pixel value.
- **Color:** icons inherit `currentColor` — they take the text color of their context (e.g. `slate-500` for a helper-row icon, `slate-50` on a teal button, `danger-700` on an inline error). Never hard-code an icon color that diverges from its adjacent text.
- **Meaning, not decoration:** an icon either clarifies an action/status or it isn't there. No purely ornamental icons (matches the anti-flourish stance). Status and result glyphs carry semantic weight — `Check`/`CheckCircle` for valid/approved, `XCircle`/`AlertCircle` for invalid/error, `Clock` for pending, `ChevronRight` for navigable rows, `Camera`/`Upload` for ID capture, `ScanLine` for gate lookup.
- **Accessibility:** decorative icons beside a text label are `aria-hidden`; an icon that is the *only* content of a control (icon-only button) needs an `aria-label`. Icon color is never the sole carrier of meaning — always paired with text (the status badge shows a word, not just a colored dot).

### Step Indicator

- **Appearance:** used only in short stepped flows (e.g. onboarding). A Label-token line ("Step 1 of 3", slate-500) paired with small segment dots — `rounded.full`, 8px — `teal-600` for the current and completed steps, `slate-200` for upcoming ones. No progress-bar spectacle, no percentage, no animation beyond a quiet color transition on advance.
- **States:** per-segment: upcoming (slate-200) / current (teal-600, slightly larger) / done (teal-600).
- **Responsive:** identical at every size; it's small enough to never need adaptation.

### Buttons

- **Shape & type:** `rounded.sm` (6px), Label token (Manrope 600, 0.8125rem), horizontal padding `md` (16px), min height 44px, `lg` (24px) padding on wide primary CTAs.
- **Primary** (`btn-primary`): `teal-600` (#0d9488) fill, `slate-50` (#f8fafc) text. Hover/pressed → `teal-700` (#0f766e). Only one per screen (One Signal Rule).
- **Secondary** (`btn-secondary`): transparent fill, `slate-300` (#cbd5e1) 1px border, `slate-700` (#334155) text. Hover → `slate-100` (#f1f5f9) fill.
- **States:** default / hover / active(pressed) / focus-visible (teal-500 ring) / disabled (slate-400 on slate-100) / loading (label swaps to an inline spinner, width held to prevent layout shift, control non-interactive).
- **Responsive:** full-width (`width:100%`) below ~640px; auto-width and right-aligned in a footer row at ≥768px. On long forms the primary button is sticky-bottom on mobile.

### Text Input & Rejection-Reason Input

- **Appearance:** `slate-100` (#f1f5f9) fill, `slate-200` (#e2e8f0) 1px border, `rounded.sm` (6px), internal padding `sm`–`md` (8–16px), Body token text (slate-900), placeholder in `slate-400` (#94a3b8, meets 4.5:1). Label above the field in Label token (slate-700), `xs` (4px) gap; helper text below in Body-small (slate-500).
- **States:** default / focus (border → `teal-500` #14b8a6 + focus ring) / filled / error (border → `danger-700` #b91c1c plus an inline error message) / disabled (slate-400 on slate-100).
- **Rejection-reason** is the same input in multi-line (textarea) form, min height ~3 rows, required; the submit/reject action stays disabled until it has content.
- **Responsive:** always full-width of its column; label stays stacked above the field at every size (never inline) for one-glance mobile scanning.

### OTP Input

- **Appearance:** six individual single-digit boxes (not one combined field) — `slate-100` fill, `slate-200` border, `rounded.sm` (6px), each ~44×48px, Title-token digit (centered, tabular). `sm` (8px) gap between boxes. A Body-token instruction line above ("Enter the 6-digit code sent to +91 9XXXXXXXXX") and a **Resend code** action below (teal-600 text link).
- **States:** empty / active (focus ring on the current box, auto-advances to the next on digit entry, Backspace on an empty box returns focus to the previous one) / filled / verifying (boxes dim slightly, non-interactive, brief inline spinner near the instruction line) / error (all six borders → `danger-700`, plus an `InlineError` "Incorrect or expired code. Try again or resend.") / resend-disabled (30s cooldown after send, link shows `slate-400` with a countdown, e.g. "Resend in 0:24").
- **Paste behavior:** pasting a 6-digit string distributes one digit per box and advances focus to the last box.
- **Responsive:** boxes stay fixed-size and centered as a group; never stretch to fill width. Numeric keyboard (`inputMode="numeric"`) on mobile.

### Select / Dropdown

- **Appearance:** matches Text Input (same fill, border, radius, height) with a trailing chevron in `slate-500` (#475569). The open menu is a floating surface — `slate-50` fill, `slate-200` border, `rounded.md` (8px), and the one permitted `shadow-float` (`0 2px 8px rgba(15,23,42,0.08)`) because it overlays content.
- **States:** closed default / focus / open / option-hover (`slate-100` #f1f5f9 row fill) / selected (`teal-50` #f0fdfa row fill, `teal-800` text) / disabled.
- **Responsive:** on mobile, prefer the native select control or a full-width bottom sheet over a small floating menu, so options are thumb-reachable and never clipped.

### Date/Time Window Picker

- **Appearance:** a labeled control opening a calendar + time-window surface (floating with `shadow-float`, or a bottom sheet on mobile). Selected range uses `teal-600` (#0d9488) for the chosen day/window endpoints and `teal-50` (#f0fdfa) for the in-range fill. Must always render the **single-visit, time-boxed** nature visibly — a plain-language summary line ("Valid Tue 12 Aug, 10:00–12:00") in Body token below the control.
- **States:** empty / focus / open / range-selected / invalid (window in the past → error styling + message) / disabled dates in `slate-300`.
- **Responsive:** full-width bottom sheet below ~640px; inline popover at ≥768px.

### ID Photo Capture / Upload

- **Appearance:** a drop/tap zone at `slate-100` fill, `slate-200` dashed 1px border, `rounded.md` (8px), height ~`3xl` (64px) collapsed. Camera + upload affordances in Label token with `slate-600` text. On capture, shows the photo preview as a `rounded.md` thumbnail with a **Retake** secondary button.
- **States:** empty / focus / uploading (progress) / preview (photo shown) / error (unreadable or too large → inline message) / disabled.
- **Privacy note:** copy must make clear this is a government-ID photo for simulated identity only — never framed as biometric capture (DigiYatra/DPDP model).
- **Canonical identity photo:** this same component captures the visitor's photo once at onboarding — it becomes their on-file identity photo, reused automatically at request time and by Gate Security at verification (see `request-and-approval.md`). It is not re-captured per request.
- **Responsive:** full-width; camera capture is the primary affordance on mobile (`capture` attr), file upload primary on desktop.

### Form Review Summary

- **Appearance:** a read-only recap surface — `slate-50` (#f8fafc) on a `slate-200` bordered container, `rounded.md` (8px), padding `lg` (24px). Field rows are label (Label token, slate-500) + value (Body, slate-900) pairs separated by `slate-200` hairline dividers, `md` (16px) row rhythm. Includes the ID photo thumbnail. Each row has an inline **Edit** text link (teal-600) back to that step.
- **States:** static (pre-submit) only; the primary **Submit** button sits below, sticky-bottom on mobile.
- **Responsive:** single column of rows on mobile; may shift to a two-column label/value grid at ≥768px.

### Status Badge / Pill

- **Appearance:** small inline pill, `rounded.full`, padding `xs`–`sm` (4–8px), Label token, with a leading status dot. Plain-language text, never a raw code. Color mapping:
  - **Submitted / Pending** → `slate-100` fill, `slate-700` text (neutral, "waiting").
  - **Approved / Valid / Ready** → `teal-50` (#f0fdfa) fill, `teal-800` (#115e59) text (the single positive signal).
  - **Rejected / Invalid / Expired / Used** → `danger-100` (#fee2e2) fill, `danger-800` (#991b1b) text, `danger-500` dot.
- **States:** static; a single badge reflects one state at a time.
- **Responsive:** intrinsic width, wraps with its list item; text never truncates — it's the primary status signal.

### Inline Error Message

- **Appearance:** field-level or form-level message in Label token, `danger-700` (#b91c1c) text, with a leading `AlertCircle` glyph (16px, `currentColor`). Sits directly below the offending field at `xs` (4px) gap. Copy tells the user exactly what to fix and how (Forgiving-of-error principle) — never a raw validation code.
- **States:** hidden by default, shown on validation failure; announced to assistive tech (`aria-live="polite"`, `aria-describedby` on the field).
- **Responsive:** full-width of its field; wraps freely, never truncates.

### Empty State

- **Appearance:** centered block within the content region — a `slate-400` line glyph, a Title-token headline (slate-900), a Body-token line of guidance (slate-500), and (where an action applies) a single primary or secondary button. Generous vertical padding (`2xl`–`3xl`). No illustration flourish — plain and calm, per the anti-reference.
- **Uses:** empty officer queue, no requests yet for a visitor, no results in a lookup.
- **Responsive:** vertically centered in the available height on mobile; caps at a comfortable max-width (~`65ch` equivalent) and stays centered at wider sizes.

### Toast / Confirmation

- **Appearance:** a compact floating message, `slate-900` (#0f172a) fill with `slate-50` text (or `teal-600` accent border for success), `rounded.md` (8px), padding `sm md`, and the one permitted `shadow-float`. Body-small text, optional single inline action.
- **States:** enter (slide/fade up) / visible / auto-dismiss (~4s) / manual dismiss / exit. Respects `prefers-reduced-motion` (crossfade instead of slide).
- **Responsive:** bottom-center, full-width minus `md` gutters on mobile; bottom-right, auto-width on desktop. Never covers the sticky primary action.

### Request / Queue List Item

- **Appearance:** a full-width row (not a card), `slate-200` hairline divider between items, padding `md` (16px). Left: visitor name (Title token, slate-900) + reason and requested window (Body-small, slate-500). Right: a **Status Badge** and a trailing chevron. Whole row is tappable.
- **States:** default / hover (`slate-50` row fill) / focus-visible / pressed / aging-or-overdue (a subtle leading marker — see the request-and-approval overdue state) / read vs. unread emphasis (unread name in 700 weight).
- **Responsive:** stacks name over meta on mobile with the badge dropping to a second line if space is tight; single tidy row at ≥768px. Used for both the Officer queue and the Visitor's own request list.

### Request Detail View

- **Appearance:** a read-only record on `slate-50`, sectioned by Headline-token group headings with `slate-200` hairline dividers. Shows identity (name + ID photo thumbnail), reason, office, and requested window as label/value pairs (same pattern as Form Review Summary). For the Officer, the decision actions (Approve primary / Reject secondary + rejection-reason input) pin to the bottom.
- **States:** pending (actions active) / decided (actions replaced by an outcome badge + timestamp) / read-only (Visitor/Admin view has no actions).
- **Responsive:** single column on mobile with sticky action bar; detail may sit beside the queue in a two-pane layout at ≥768px.

### Permit Card (signature component)

- **Appearance:** the visitor-facing proof of permit and the most important surface in the product. `slate-50` fill, `rounded.lg` (12px), `slate-200` border, generous padding `lg`–`xl`. Contents, top to bottom: office name (Headline), visitor name (Display or Title depending on space), ID photo (prominent, `rounded.md`), the valid window in plain language, a large **Status Badge** (Approved/Valid → teal), and the scannable code (QR / reference) for gate lookup. Legible at arm's length — this is what Gate Security reads at a glance.
- **States:** valid (full teal-accented, live) / expired or used (status badge flips to negative, code de-emphasized to `slate-400`, a plain-language line explains why) / pending (no permit yet — shows the request status instead).
- **Responsive:** full-bleed single card on mobile (the whole screen is effectively the permit); caps to a centered card (~360–420px) at wider sizes. High-contrast; must remain readable at low brightness outdoors.

### Identity Match Panel (Gate Security)

- **Appearance:** the ID photo (large, `rounded.md`) beside the visitor's name and permit validity, sized for a fast human visual match. Photo and details are the whole focus — minimal chrome.
- **States:** match-in-progress (result pending) / shown alongside the Verification Result Panel.
- **Responsive:** photo stacks above details on narrow screens; side-by-side at ≥768px so the officer can compare face-to-photo and read the verdict in one glance.

### Scan / Lookup Input (Gate Security)

- **Appearance:** a prominent QR-scan viewport (camera) with a manual code-entry Text Input fallback beneath it ("Enter permit code"). Scan viewport uses a `slate-900` framed area with a `teal-500` scan guide.
- **States:** idle / scanning / camera-denied (falls back to manual entry with a clear message) / looking-up (spinner) / result-returned (hands off to Verification Result Panel).
- **Responsive:** full-height scan viewport on mobile (the gate's primary device); manual entry always reachable without scrolling.

### Verification Result Panel (Gate Security)

- **Appearance:** the binary verdict, deliberately large and unambiguous — the fastest read in the product. **Valid** → `teal-600` (#0d9488) dominant surface, `slate-50` text, a clear `CheckCircle` glyph, the visitor name + ID photo (Identity Match Panel), and a single **Admit** primary action. **Invalid** → `danger-600` (#dc2626) dominant surface, `slate-50` text, an `XCircle` glyph, the specific plain-language reason ("Expired 2 hours ago", "Already used today"), and a **Deny** action. No ambiguous middle state.
- **States:** valid / invalid-expired / invalid-wrong-office / invalid-already-used / invalid-outside-window / photo-mismatch (officer can deny even on a technically valid permit). Post-decision → a brief confirmation, then reset to Scan/Lookup.
- **Responsive:** occupies the full viewport on the gate device so the verdict is unmistakable; the admit/deny action is thumb-reachable at the bottom.

### Offline Fallback Log Entry (Gate Security)

- **Appearance:** a minimal, offline-capable form — visitor name + permit reference + auto-stamped time — on the plainest possible surface (`slate-50`, `slate-200` borders) so it works even with the app degraded. A running list of logged entries sits below for the current session.
- **States:** offline-active (shown only when the system is unreachable) / entry-saved (added to the session list) / reconnected (prompts return to normal verification).
- **Responsive:** single-column, large touch targets; designed to work one-handed at the gate with no network.

> **Resolved.** The negative/error states above now use the **Danger ramp** (see section 2 Colors): input/field errors and inline messages at `danger-700`, negative status badges at `danger-100`/`danger-800`, and the "Invalid" verification surface at `danger-600`. Icons throughout are lucide (see the Icons subsection).

## 6. Do's and Don'ts

### Do:
- **Do** use plain language for every instruction, label, and error — a first-time visitor should never need to look anything up.
- **Do** keep teal-600 reserved for the one primary action and positive status per screen.
- **Do** pull every color from the Teal, Slate, or Danger ramp — never a one-off hex value.
- **Do** pull every spacing value from the 8px scale (xs–4xl) — never an arbitrary pixel value.
- **Do** use lucide icons only, at 16/20/24px with `currentColor`, and only where they clarify meaning.
- **Do** capture identity once at onboarding and reuse it — never make a visitor re-upload an ID photo that's already on file.
- **Do** design mobile-first: assume one hand, one glance, possibly a shared kiosk screen.
- **Do** make every error state tell the visitor exactly what to fix and how, assuming a stressed or unfamiliar user.
- **Do** keep motion responsive and functional — transitions confirm what just happened, they don't perform.

### Don't:
- **Don't** build dense bureaucratic forms with unexplained codes or fields — the legacy-government-portal anti-reference this system explicitly rejects.
- **Don't** add marketing-style flourish: no hero sections, no persuasive copy, no decorative or scroll-driven motion.
- **Don't** use more than one accent ramp for action — a second "important" color dilutes the one signal the interface relies on.
- **Don't** add a shadow to any static, at-rest surface (card, button, input) — `shadow-float` is reserved for floating overlays only.
- **Don't** leave a dead-end error state; every failure needs a next step.
- **Don't** mix typefaces; Manrope alone carries the whole hierarchy.
- **Don't** use the Danger ramp for emphasis, urgency, or decoration — red means error and nothing else.
- **Don't** load Manrope via a Google CDN `<link>`; use `next/font/google` so it's self-hosted (privacy + no layout shift).
- **Don't** introduce a second icon set or ornamental icons; lucide only, meaning only.
- **Don't** add chrome (search, notifications, dashboards) because "apps have that" — every affordance in the App Shell must have a real feature behind it. A search bar with nothing to search is worse than no search bar.
