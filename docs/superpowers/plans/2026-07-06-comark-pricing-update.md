# Comar-K Pricing & Contact Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the "free page" business narrative with the new paid-prototype + optional-maintenance model across the Comar-K landing page, update all contact info, add a floating WhatsApp button, unify the CTA, and add an FAQ section.

**Architecture:** This is a content/presentation-only change to an existing Vite + React (TypeScript) static landing page — no backend, no routing, no state management beyond what already exists (the Contact form's local `useState`). Every section is a standalone component rendered in sequence from `src/app/App.tsx`. Changes are either (a) copy/data edits inside existing components, or (b) two new small presentational components (`FloatingWhatsApp`, `FAQ`) following the same patterns already used by `Stats`/`Services`/`Pricing` (Tailwind classes, `motion/react` for scroll-reveal animation, dark theme tokens).

**Tech Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4, `motion/react` (Framer Motion), Radix UI primitives (`@radix-ui/react-accordion` via existing `ui/accordion.tsx`), `lucide-react` icons, `sonner` for toasts.

## Global Constraints

- New WhatsApp number everywhere: `528715567420` (spec: contact update).
- WhatsApp prefilled message (URL-encoded): `Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20mi%20app%2Fp%C3%A1gina` (decoded: `Hola, quiero información sobre mi app/página`).
- New Facebook URL everywhere: `https://www.facebook.com/profile.php?id=61591335605814`.
- Instagram link (`https://instagram.com/comark_tech`) stays unchanged — not in scope.
- Unified CTA label used on every primary call-to-action button: `Solicita tu cotización`.
- No new dependencies. No test framework exists in this repo (`package.json` only defines `dev`/`build` scripts, no test runner) — do not add one. Verification for each task uses `grep` (exact string presence/absence) and, where noted, `npm run build` to confirm the project still compiles. This replaces unit tests for this content-only change.
- No testimonials section is added (explicitly out of scope per spec).
- Do not modify `Clients.tsx`, `Cursor.tsx`, `ScrollProgress.tsx`, or any file under `src/app/components/ui/` other than consuming the existing `accordion.tsx` as-is.
- All work happens on the current branch; commit after every task, do not push.

---

### Task 1: Shared contact constants

**Files:**
- Create: `src/app/lib/contact.ts`

**Interfaces:**
- Produces: `WHATSAPP_NUMBER: string`, `WHATSAPP_URL: string`, `FACEBOOK_URL: string` — consumed by Tasks 2, 3, 4, 8, 9.

- [ ] **Step 1: Create the constants file**

Create `src/app/lib/contact.ts`:

```ts
export const WHATSAPP_NUMBER = '528715567420';

const WHATSAPP_MESSAGE = 'Hola, quiero información sobre mi app/página';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61591335605814';
```

- [ ] **Step 2: Verify the generated URL matches the spec exactly**

Run: `node -e "console.log(encodeURIComponent('Hola, quiero información sobre mi app/página'))"`
Expected output: `Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20mi%20app%2Fp%C3%A1gina`

- [ ] **Step 3: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors (new file is unused so far — that's fine, it will be imported starting in Task 2).

- [ ] **Step 4: Commit**

```bash
git add src/app/lib/contact.ts
git commit -m "feat: add shared WhatsApp/Facebook contact constants"
```

---

### Task 2: Update Contact.tsx with new WhatsApp number and Facebook URL

**Files:**
- Modify: `src/app/components/Contact.tsx`

**Interfaces:**
- Consumes: `WHATSAPP_NUMBER`, `FACEBOOK_URL` from `../lib/contact` (Task 1).

- [ ] **Step 1: Import the shared constants**

In `src/app/components/Contact.tsx`, change the import block at the top (line 1-14) by adding an import after the existing `toast` import:

```tsx
import { toast } from 'sonner';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../lib/contact';
```

- [ ] **Step 2: Update the form submit handler to use the new number**

Replace:

```tsx
    const whatsappUrl = `https://wa.me/528711234567?text=${encodeURIComponent(message)}`;
```

with:

```tsx
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
```

- [ ] **Step 3: Update the WhatsApp quick-link and Facebook link in `contactLinks`**

Replace:

```tsx
      href: 'https://wa.me/528711234567',
```

with:

```tsx
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
```

Replace:

```tsx
      href: 'https://facebook.com/comarktecnologia',
```

with:

```tsx
      href: FACEBOOK_URL,
```

(Leave the Instagram entry — `href: 'https://instagram.com/comark_tech'` — unchanged.)

- [ ] **Step 4: Verify no old contact info remains in this file**

Run: `grep -n "528711234567\|comarktecnologia" src/app/components/Contact.tsx`
Expected output: (empty — no matches)

- [ ] **Step 5: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 6: Commit**

```bash
git add src/app/components/Contact.tsx
git commit -m "fix: update Contact.tsx to new WhatsApp number and Facebook URL"
```

---

### Task 3: Floating WhatsApp button + Toaster position fix

**Files:**
- Create: `src/app/components/FloatingWhatsApp.tsx`
- Modify: `src/app/App.tsx`

**Interfaces:**
- Consumes: `WHATSAPP_URL` from `../lib/contact` (Task 1).
- Produces: `FloatingWhatsApp` component (default export style matches other components — named export), consumed by `App.tsx` in this same task.

- [ ] **Step 1: Create the floating button component**

Create `src/app/components/FloatingWhatsApp.tsx`:

```tsx
import { WHATSAPP_URL } from '../lib/contact';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-[9996] w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg shadow-black/40 hover:scale-105 transition-transform duration-200"
    >
      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    </a>
  );
}
```

- [ ] **Step 2: Mount it in App.tsx and move the Toaster**

In `src/app/App.tsx`, add the import after the `ScrollProgress` import (currently line 12):

```tsx
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
```

Add `<FloatingWhatsApp />` right after `<Cursor />` (currently line 27):

```tsx
      <ScrollProgress />
      <Cursor />
      <FloatingWhatsApp />
      <Navbar />
```

Change the `Toaster`'s `position` prop from `bottom-right` to `bottom-left`:

```tsx
      <Toaster 
        theme="dark"
        position="bottom-left"
        toastOptions={{
```

- [ ] **Step 3: Verify the button and toast no longer share a corner**

Run: `grep -n "position=" src/app/App.tsx`
Expected output: `position="bottom-left"`

Run: `grep -n "bottom-6 right-6" src/app/components/FloatingWhatsApp.tsx`
Expected output: one match on the `<a>` element's `className`.

- [ ] **Step 4: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/components/FloatingWhatsApp.tsx src/app/App.tsx
git commit -m "feat: add floating WhatsApp button, move Toaster to bottom-left"
```

---

### Task 4: Update Hero.tsx copy and CTA

**Files:**
- Modify: `src/app/components/Hero.tsx`

**Interfaces:**
- Consumes: `WHATSAPP_URL` from `../lib/contact` (Task 1).

- [ ] **Step 1: Import the shared constant**

Change the top imports (line 1-2):

```tsx
import { motion } from 'motion/react';
import { ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';
```

- [ ] **Step 2: Replace the subhead paragraph**

Replace (line 69):

```tsx
              Hacemos tu página web sin costo. Tú decides si quieres soporte después.
```

with:

```tsx
              Diseñamos tu página o app a la medida. Si no te funciona, no lo pagas.
```

- [ ] **Step 3: Change the primary CTA into a direct WhatsApp link**

Replace the `<button>` block (lines 87-93):

```tsx
              <button
                onClick={() => scrollToSection('contacto')}
                className="group px-7 py-3.5 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm hover:shadow-xl hover:shadow-[#00D4FF]/25 transition-all duration-200 hover:scale-[1.03] flex items-center justify-center gap-2"
              >
                Quiero mi página gratis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
```

with:

```tsx
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-7 py-3.5 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm hover:shadow-xl hover:shadow-[#00D4FF]/25 transition-all duration-200 hover:scale-[1.03] flex items-center justify-center gap-2"
              >
                Solicita tu cotización
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
```

(The "Ver trabajos" button below it is unchanged — still a `scrollToSection('clientes')` button.)

- [ ] **Step 4: Verify the old copy is gone and the new CTA is present**

Run: `grep -n "sin costo\|página gratis" src/app/components/Hero.tsx`
Expected output: (empty — no matches)

Run: `grep -n "Solicita tu cotización" src/app/components/Hero.tsx`
Expected output: one match.

- [ ] **Step 5: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 6: Commit**

```bash
git add src/app/components/Hero.tsx
git commit -m "feat: update Hero copy and CTA for new pricing model"
```

---

### Task 5: Update Stats.tsx

**Files:**
- Modify: `src/app/components/Stats.tsx`

- [ ] **Step 1: Replace the "free" stat**

Replace (line 5):

```tsx
  { value: '$0', label: 'Anticipo inicial' },
```

with:

```tsx
  { value: 'Desde $200', label: 'Prototipo inicial' },
```

- [ ] **Step 2: Verify**

Run: `grep -n "Anticipo inicial\|Prototipo inicial" src/app/components/Stats.tsx`
Expected output: `  { value: 'Desde $200', label: 'Prototipo inicial' },`

- [ ] **Step 3: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/components/Stats.tsx
git commit -m "fix: replace free anticipo stat with prototype starting price"
```

---

### Task 6: Update HowItWorks.tsx

**Files:**
- Modify: `src/app/components/HowItWorks.tsx`

- [ ] **Step 1: Replace step 2's description**

Replace (line 10):

```tsx
    description: 'En 7 a 15 días tienes tu sitio listo, sin costo.',
```

with:

```tsx
    description: 'En 7 a 15 días tienes tu prototipo listo. Costo final según el alcance.',
```

(Step 1, step 3, and the "Mantenimiento opcional desde $200 MXN/mes" line at the bottom are unchanged — they already match the new model.)

- [ ] **Step 2: Verify**

Run: `grep -n "sin costo" src/app/components/HowItWorks.tsx`
Expected output: (empty — no matches)

- [ ] **Step 3: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/components/HowItWorks.tsx
git commit -m "fix: update HowItWorks step 2 copy for new pricing model"
```

---

### Task 7: Update Services.tsx

**Files:**
- Modify: `src/app/components/Services.tsx`

- [ ] **Step 1: Replace the "Páginas web" description**

Replace (line 8):

```tsx
    description: 'Diseño moderno y responsivo, entregado sin costo inicial.',
```

with:

```tsx
    description: 'Diseño moderno y responsivo. Cotización según el alcance de tu proyecto.',
```

- [ ] **Step 2: Verify**

Run: `grep -n "sin costo inicial" src/app/components/Services.tsx`
Expected output: (empty — no matches)

- [ ] **Step 3: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/components/Services.tsx
git commit -m "fix: update Services páginas web description for new pricing model"
```

---

### Task 8: Rewrite Pricing.tsx

**Files:**
- Modify: `src/app/components/Pricing.tsx`

**Interfaces:**
- Consumes: `WHATSAPP_URL` from `../lib/contact` (Task 1).

- [ ] **Step 1: Import the shared constant**

Change the top imports (lines 1-2):

```tsx
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/contact';
```

- [ ] **Step 2: Replace the `plans` array**

Replace the entire `plans` array (lines 4-45):

```tsx
const plans = [
  {
    name: 'Inicio (prototipo)',
    price: 'Desde $200',
    description: 'Diseño de un prototipo de cómo quieres tu app o página.',
    features: [
      'Prototipo funcional a tu medida',
      'Diseño personalizado',
      'Cotización según el alcance del proyecto',
    ],
    finePrint: 'El precio final depende del alcance: te damos una cotización personalizada tras conocer tu proyecto.',
    cta: 'Solicita tu cotización',
    popular: false,
  },
  {
    name: 'Mantenimiento mensual',
    price: '$200',
    period: '/mes',
    description: 'Opcional, para quien prefiere delegar.',
    features: [
      'Respaldos periódicos',
      'Corrección de fallos',
      'Soporte continuo',
    ],
    finePrint: 'Es opcional. Si no lo contratas, tu app sigue siendo tuya — simplemente no incluye respaldos, corrección de fallos ni soporte continuo de nuestra parte.',
    cta: 'Solicita tu cotización',
    popular: true,
  },
  {
    name: 'Cambios / actualizaciones',
    price: 'Cotización',
    description: 'Se cotizan aparte según la complejidad del cambio solicitado.',
    features: [
      'Nuevas secciones o páginas',
      'Integraciones externas',
      'Ajustes a medida',
    ],
    cta: 'Solicita tu cotización',
    popular: false,
  },
];
```

- [ ] **Step 3: Render the fine print and switch the CTA to a WhatsApp link**

Inside the `Pricing` function, remove the now-unused `scrollToContact` helper (lines 48-50):

```tsx
export function Pricing() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
```

becomes:

```tsx
export function Pricing() {
  return (
```

Add the fine-print paragraph right after the features list, and change the CTA `<button>` to an `<a>`. Replace:

```tsx
                <div className="space-y-3 mb-7">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-[#00D4FF]' : 'text-[#333]'}`}
                        strokeWidth={2.5}
                      />
                      <span className="text-[#666] text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.popular
                      ? 'bg-[#00D4FF] text-[#0A0A0A] hover:bg-[#00BFEF]'
                      : 'bg-[#141414] text-[#777] border border-[#1E1E1E] hover:text-white hover:border-[#333]'
                  }`}
                >
                  {plan.cta}
                </button>
```

with:

```tsx
                <div className="space-y-3 mb-5">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? 'text-[#00D4FF]' : 'text-[#333]'}`}
                        strokeWidth={2.5}
                      />
                      <span className="text-[#666] text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {plan.finePrint && (
                  <p className="text-[#3A3A3A] text-xs leading-relaxed mb-5">{plan.finePrint}</p>
                )}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center ${
                    plan.popular
                      ? 'bg-[#00D4FF] text-[#0A0A0A] hover:bg-[#00BFEF]'
                      : 'bg-[#141414] text-[#777] border border-[#1E1E1E] hover:text-white hover:border-[#333]'
                  }`}
                >
                  {plan.cta}
                </a>
```

- [ ] **Step 4: Verify the old plans and old CTA link behavior are gone**

Run: `grep -n "Página gratis\|Con soporte\|Proyecto especial\|scrollToContact" src/app/components/Pricing.tsx`
Expected output: (empty — no matches)

Run: `grep -n "Inicio (prototipo)\|Mantenimiento mensual\|Cambios / actualizaciones" src/app/components/Pricing.tsx`
Expected output: three matches, one per plan name.

- [ ] **Step 5: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 6: Commit**

```bash
git add src/app/components/Pricing.tsx
git commit -m "feat: rewrite Pricing section for prototype/maintenance/changes model"
```

---

### Task 9: Update Navbar.tsx and Footer.tsx

**Files:**
- Modify: `src/app/components/Navbar.tsx`
- Modify: `src/app/components/Footer.tsx`

**Interfaces:**
- Consumes: `WHATSAPP_URL`, `WHATSAPP_NUMBER`, `FACEBOOK_URL` from `../lib/contact` (Task 1).

- [ ] **Step 1: Update Navbar's desktop CTA button**

In `src/app/components/Navbar.tsx`, add the import (after line 3):

```tsx
import { motion, AnimatePresence } from 'motion/react';
import { WHATSAPP_URL } from '../lib/contact';
```

Replace the desktop CTA button (lines 46-51):

```tsx
            <button
              onClick={() => scrollToSection('contacto')}
              className="px-5 py-2 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm hover:shadow-lg hover:shadow-[#00D4FF]/25 transition-all duration-200 hover:scale-[1.03]"
            >
              Empezar gratis
            </button>
```

with:

```tsx
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm hover:shadow-lg hover:shadow-[#00D4FF]/25 transition-all duration-200 hover:scale-[1.03]"
            >
              Solicita tu cotización
            </a>
```

- [ ] **Step 2: Update Navbar's mobile CTA button**

Replace (lines 83-88):

```tsx
              <button
                onClick={() => scrollToSection('contacto')}
                className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm"
              >
                Empezar gratis
              </button>
```

with:

```tsx
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#00D4FF] to-[#00A8CC] rounded-full text-[#0A0A0A] font-semibold text-sm text-center"
              >
                Solicita tu cotización
              </a>
```

- [ ] **Step 3: Update Footer's social links**

In `src/app/components/Footer.tsx`, add the import (line 1):

```tsx
import { Instagram, Facebook } from 'lucide-react';
import { WHATSAPP_NUMBER, FACEBOOK_URL } from '../lib/contact';
```

Replace the social links array (lines 44-50):

```tsx
              {[
                { href: 'https://wa.me/528711234567', icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                )},
                { href: 'https://instagram.com/comark_tech', icon: <Instagram className="w-4 h-4" strokeWidth={1.5} /> },
                { href: 'https://facebook.com/comarktecnologia', icon: <Facebook className="w-4 h-4" strokeWidth={1.5} /> },
              ].map(({ href, icon }, i) => (
```

with:

```tsx
              {[
                { href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                )},
                { href: 'https://instagram.com/comark_tech', icon: <Instagram className="w-4 h-4" strokeWidth={1.5} /> },
                { href: FACEBOOK_URL, icon: <Facebook className="w-4 h-4" strokeWidth={1.5} /> },
              ].map(({ href, icon }, i) => (
```

- [ ] **Step 4: Verify**

Run: `grep -n "Empezar gratis" src/app/components/Navbar.tsx`
Expected output: (empty — no matches)

Run: `grep -n "528711234567\|comarktecnologia" src/app/components/Footer.tsx`
Expected output: (empty — no matches)

- [ ] **Step 5: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 6: Commit**

```bash
git add src/app/components/Navbar.tsx src/app/components/Footer.tsx
git commit -m "feat: unify CTA to WhatsApp link, update Footer contact links"
```

---

### Task 10: New FAQ section

**Files:**
- Create: `src/app/components/FAQ.tsx`
- Modify: `src/app/App.tsx`

**Interfaces:**
- Consumes: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` from `./ui/accordion` (existing, unchanged).
- Produces: `FAQ` component, consumed by `App.tsx` in this task.

- [ ] **Step 1: Create the FAQ component**

Create `src/app/components/FAQ.tsx`:

```tsx
import { motion } from 'motion/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

const faqs = [
  {
    question: '¿Qué pasa si dejo de pagar el mantenimiento?',
    answer: 'Tu app sigue siendo tuya y sigue funcionando. Simplemente dejas de recibir respaldos, corrección de fallos y soporte continuo de nuestra parte.',
  },
  {
    question: '¿Qué incluye exactamente el soporte?',
    answer: 'Respaldos periódicos, corrección de fallos y atención cuando algo no funcione. Los cambios o funciones nuevas se cotizan aparte.',
  },
  {
    question: '¿Puedo cancelar cuando quiera?',
    answer: 'Sí, el mantenimiento es opcional y puedes cancelarlo cuando quieras.',
  },
  {
    question: '¿Cuánto tarda un prototipo?',
    answer: 'Depende de la complejidad, normalmente entre 3 y 7 días.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#0D0D0D] border-y border-[#141414]">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#444] text-sm font-medium uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Preguntas frecuentes
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="bg-[#0A0A0A] border border-[#161616] rounded-xl px-6 last:border-b"
              >
                <AccordionTrigger className="text-white text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#666] leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Mount it in App.tsx between Clients and Contact**

In `src/app/App.tsx`, add the import after the `Clients` import:

```tsx
import { Clients } from './components/Clients';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
```

Render it between `<Clients />` and `<Contact />`:

```tsx
      <Clients />
      <FAQ />
      <Contact />
```

- [ ] **Step 3: Verify placement and content**

Run: `grep -n "<Clients />\|<FAQ />\|<Contact />" src/app/App.tsx`
Expected output (in this order):
```
      <Clients />
      <FAQ />
      <Contact />
```

Run: `grep -c "question:" src/app/components/FAQ.tsx`
Expected output: `4`

- [ ] **Step 4: Verify the project still builds**

Run: `npm run build`
Expected: build completes with no errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/components/FAQ.tsx src/app/App.tsx
git commit -m "feat: add FAQ accordion section between Clients and Contact"
```

---

### Task 11: Full-repo verification pass

**Files:** none (verification only)

- [ ] **Step 1: Confirm no leftover "free" narrative remains**

Run: `grep -rn "sin costo\|página gratis\|Empezar gratis\|Página gratis" src/app/components`
Expected output: (empty — no matches)

- [ ] **Step 2: Confirm no leftover old contact info remains**

Run: `grep -rn "528711234567\|comarktecnologia" src/app/components`
Expected output: (empty — no matches)

- [ ] **Step 3: Confirm the new WhatsApp number and Facebook URL are wired everywhere expected**

Run: `grep -rln "WHATSAPP_URL\|WHATSAPP_NUMBER" src/app/components`
Expected output (6 files, order may vary):
```
src/app/components/Contact.tsx
src/app/components/FloatingWhatsApp.tsx
src/app/components/Hero.tsx
src/app/components/Pricing.tsx
src/app/components/Navbar.tsx
src/app/components/Footer.tsx
```

- [ ] **Step 4: Full production build**

Run: `npm run build`
Expected: build completes with no errors, `dist/` is regenerated.

- [ ] **Step 5: Manual visual check (dev server)**

Run: `npm run dev`, open the printed local URL in a browser, and confirm:
- The floating WhatsApp button appears bottom-right on every section while scrolling.
- Submitting the Contact form still shows a toast (bottom-left, not overlapping the floating button).
- Every "Solicita tu cotización" button (Navbar, Hero, all 3 Pricing cards, Footer) opens `wa.me/528715567420` with the prefilled message in a new tab.
- The Pricing section shows the 3 new cards with the "Mantenimiento mensual" card still visually highlighted.
- The FAQ section appears between the Clients logos and the Contact form, and each question expands/collapses on click.
- Footer's Facebook icon points to the new profile URL; Instagram is unchanged.

Stop the dev server once confirmed (Ctrl+C).

- [ ] **Step 6: Commit (only if this step produced any file changes, e.g. from fixing something found above)**

If everything passed with no fixes needed, there is nothing to commit for this task — skip. Otherwise:

```bash
git add -A
git commit -m "fix: address issues found in full verification pass"
```
