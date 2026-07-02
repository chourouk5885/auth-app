# Aurora — Authentication UI

A complete, production-styled authentication experience built with React,
Vite, Tailwind CSS, Framer Motion, React Hook Form, and Zod. Glassmorphic
cards, animated gradient blobs, hand-drawn SVG illustrations, live
password-strength validation, dark mode, and a full mock backend so the
whole thing runs with zero setup.

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). That's it —
no database, no API keys, no signup required to try it.

```bash
npm run build     # production build to dist/
npm run preview   # serve that production build locally
```

## What's real vs. mocked

Everything in the UI is real and fully functional — every form, every
validation rule, every animation, every route. The one thing that's
**mocked** is the backend: there's no server. `src/services/authService.js`
simulates one using `localStorage` as a fake database and an artificial
delay, so registration, login, "forgot password," and email verification
all genuinely work and persist across page reloads — they just don't talk
to a real network.

Swapping in a real backend means rewriting the *inside* of the functions
in `authService.js` to call your actual API instead of touching
`localStorage`. Nothing else in the app needs to change — every component
only ever talks to `authService`, never to storage directly.

## Pages

| Route | Page |
|---|---|
| `/` | Landing page |
| `/login` | Login (email/password + Google/GitHub/Facebook) |
| `/register` | Sign up (full field set + live password strength) |
| `/forgot-password` | Request a password reset |
| `/verify-email` | Email verification (simulated, since there's no real mail server) |
| `/success` | Reusable success screen with confetti, adapts its message by context |
| `/dashboard` | Protected — redirects to `/login` if you're not signed in |
| anything else | 404 |

## Try the full flow

1. Go to `/register`, fill it out (try a weak password first to see the
   live strength meter and rules react).
2. You'll land on `/verify-email` — since there's no real inbox, click
   "Simulate email verification."
3. You'll see the confetti success screen, then land on `/dashboard`.
4. Log out from the navbar, then log back in with the same email/password
   — the account really persisted in `localStorage`.
5. Toggle dark mode from the navbar sun/moon icon.

## Architecture

```
src/
  components/
    ui/        Reusable primitives: Button, Input, PasswordInput, Checkbox,
               Card, Loader, Toast, Modal, Alert, Avatar, Divider, Logo,
               SocialButton, IllustrationCard
    auth/      AuthLayout (the split-screen shell every auth page uses),
               PasswordStrengthMeter
    layout/    Navbar, Footer
  pages/       One file per route
  context/     AuthContext, ThemeContext, ToastContext (React Context, no
               external state library)
  hooks/       useAuth, useTheme, useToast — thin wrappers around the
               contexts above
  services/    authService.js — the mock backend described above
  utils/       validation.js (Zod schemas), cn.js (classname helper)
  illustrations/  Hand-authored SVG illustrations (see below) + the
                   floating gradient blob background
  routes/      ProtectedRoute
  styles/      Tailwind entry point + a few global utility classes
```

## Validation

All forms use React Hook Form + Zod. Password rules (enforced live, not
just on submit):
- 8+ characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

The register form also validates email format, phone format, username
characters, that both password fields match, and that the terms checkbox
is checked — each with its own inline, animated error message.

## Illustrations

Every illustration is a hand-authored inline SVG React component (in
`src/illustrations/`) using the brand's exact gradient palette — no stock
art, no external image requests, no placeholders. This also means they're
infinitely scalable and themeable without shipping any image files.

## Design tokens

- **Primary**: `#6366F1` → **Violet**: `#8B5CF6` → **Accent**: `#EC4899`
  (used as the brand gradient throughout)
- **Type**: Space Grotesk for headings, Inter for body text
- **Motion**: Framer Motion for page/element transitions, hover/tap
  micro-interactions on every interactive element, and the confetti burst
  on the success screen (via `canvas-confetti`)
- Full dark mode via Tailwind's `class` strategy, toggle persisted to
  `localStorage`, defaults to the OS preference on first visit

## Accessibility

- Every form field has a real `<label>`, `aria-invalid`, and
  `aria-describedby` wired to its error message
- Custom checkbox uses the standard visually-hidden-input + styled-label
  pattern (focus ring included), so it's fully keyboard- and
  screen-reader-operable despite the custom visuals
- Modal traps focus on open, closes on `Escape`, uses `role="dialog"` and
  `aria-modal`
- Respects `prefers-reduced-motion`
- Visible focus rings throughout (not just default browser outlines)

## Testing note

This project was built and verified with a full headless-browser pass
(Playwright) before delivery: register → verify email → success →
dashboard → logout → log back in → dark mode toggle → validation errors
on empty submit — all confirmed working end-to-end, in both light and
dark mode, with a production build (`npm run build`) that compiles clean.

## Tech stack

React 18 · Vite 5 · React Router 6 · Tailwind CSS 3 · Framer Motion ·
React Hook Form · Zod · Lucide React (icons) · canvas-confetti
