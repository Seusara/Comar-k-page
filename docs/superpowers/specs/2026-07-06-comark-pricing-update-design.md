# Comar-K Landing Page — Pricing & Contact Update

## Context

The site currently markets a "free page" business model ("Hacemos tu página web sin costo", "$0 anticipo inicial", "Empezar gratis"). The business is moving to a new model: a paid prototype starting at $200 with a risk-reversal guarantee ("si no te funciona, no lo pagas"), optional $200/mo maintenance, and separately-quoted changes. This requires rewriting the "free" narrative everywhere it appears, replacing outdated contact info, adding a floating WhatsApp button, unifying the CTA across the page, and adding an FAQ section. Source brief: `brief-actualizacion-landing.md` (repo root).

No testimonials section is added in this iteration (explicitly out of scope per the brief).

## Changes by file

### `src/app/components/Hero.tsx`
- Subhead paragraph "Hacemos tu página web sin costo. Tú decides si quieres soporte después." → **"Diseñamos tu página o app a la medida. Si no te funciona, no lo pagas."**
- Keep "Sin anticipos · Sin contratos forzosos" and the two badges ("Entrega en 7–15 días", "Soporte opcional") — still accurate under the new model.
- Primary CTA button "Quiero mi página gratis" → unified CTA label **"Solicita tu cotización"**, changed from `scrollToSection('contacto')` to a direct link opening the WhatsApp URL (see Contact info section below) in a new tab.
- Secondary button "Ver trabajos" unchanged (scrolls to `clientes`).

### `src/app/components/Stats.tsx`
- `{ value: '$0', label: 'Anticipo inicial' }` → `{ value: 'Desde $200', label: 'Prototipo inicial' }`

### `src/app/components/HowItWorks.tsx`
- Step 2 description "En 7 a 15 días tienes tu sitio listo, sin costo." → **"En 7 a 15 días tienes tu prototipo listo. Costo final según el alcance."**
- Step 1 and Step 3 descriptions unchanged.
- Bottom line "Mantenimiento opcional desde $200 MXN/mes" already matches the new model — no change.

### `src/app/components/Services.tsx`
- "Páginas web" description "Diseño moderno y responsivo, entregado sin costo inicial." → **"Diseño moderno y responsivo. Cotización según el alcance de tu proyecto."**
- Other three service descriptions unchanged (already neutral, no "free" claims).

### `src/app/components/Pricing.tsx`
Full rewrite of the `plans` data to three blocks, keeping the existing 3-card visual treatment (gradient-bordered "popular" card + two plain cards):

1. **Inicio (prototipo)**
   - Price: `Desde $200`
   - Description: "Diseño de un prototipo de cómo quieres tu app o página."
   - Features: "Prototipo funcional a tu medida", "Diseño personalizado", "Cotización según el alcance del proyecto"
   - Fine print: "El precio final depende del alcance: te damos una cotización personalizada tras conocer tu proyecto."
   - CTA: "Solicita tu cotización"

2. **Mantenimiento mensual** *(marked as `popular`, keeps the highlighted card treatment)*
   - Price: `$200` / `mes`
   - Description: "Opcional, para quien prefiere delegar."
   - Features: "Respaldos periódicos", "Corrección de fallos", "Soporte continuo"
   - Fine print: "Es opcional. Si no lo contratas, tu app sigue siendo tuya — simplemente no incluye respaldos, corrección de fallos ni soporte continuo de nuestra parte."
   - CTA: "Solicita tu cotización"

3. **Cambios / actualizaciones**
   - Price: `Cotización`
   - Description: "Se cotizan aparte según la complejidad del cambio solicitado."
   - Features: "Nuevas secciones o páginas", "Integraciones externas", "Ajustes a medida"
   - CTA: "Solicita tu cotización"

All three CTA buttons link directly to WhatsApp (not `scrollToContact`), same as the Hero CTA.

### `src/app/components/Navbar.tsx` / `src/app/components/Footer.tsx`
- CTA button "Empezar gratis" → unified label "Solicita tu cotización", changed to a direct WhatsApp link.
- In-page nav links (`servicios`, `clientes`, `precios`, `contacto`) stay as scroll links — the on-page Contact form remains a valid path for people who want to fill in details first.
- WhatsApp/Facebook icon links updated per Contact info section below.

### `src/app/components/Contact.tsx`
- WhatsApp number replaced everywhere: `528711234567` → `528715567420`.
- The static "WhatsApp" quick-link (`contactLinks`) uses the brief's exact prefilled message: `https://wa.me/528715567420?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20mi%20app%2Fp%C3%A1gina`.
- The form's own submit handler keeps building its dynamic message from the filled fields (name/business/whatsapp/need/message) but sends to the new number.
- Facebook link → `https://www.facebook.com/profile.php?id=61591335605814`.
- Instagram link left unchanged (not mentioned in the brief, still a live account).

### New: `src/app/components/FloatingWhatsApp.tsx`
- Fixed circular WhatsApp-green button, bottom-right corner, visible at all scroll positions.
- Links to `https://wa.me/528715567420?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20mi%20app%2Fp%C3%A1gina`, opens in new tab.
- Mounted in `src/app/App.tsx` alongside `Cursor`/`ScrollProgress`.
- The existing `Toaster` (`src/app/App.tsx`) moves from `position="bottom-right"` to `position="bottom-left"` to avoid visual overlap with the new button.

### New: `src/app/components/FAQ.tsx`
- New section using the existing `src/app/components/ui/accordion.tsx` (Radix accordion, already in the codebase — no new dependency).
- Styled consistently with other sections (eyebrow label + heading, dark card background, matches `Pricing`/`Contact` visual language).
- Placed in `App.tsx` between `Clients` and `Contact` — i.e. right before the final CTA section, satisfying the brief's "antes del CTA final o del footer".
- Four items (accordion, one open at a time):
  1. **¿Qué pasa si dejo de pagar el mantenimiento?** — Tu app sigue siendo tuya y sigue funcionando. Simplemente dejas de recibir respaldos, corrección de fallos y soporte continuo de nuestra parte.
  2. **¿Qué incluye exactamente el soporte?** — Respaldos periódicos, corrección de fallos y atención cuando algo no funcione. Los cambios o funciones nuevas se cotizan aparte.
  3. **¿Puedo cancelar cuando quiera?** — Sí, el mantenimiento es opcional y puedes cancelarlo cuando quieras.
  4. **¿Cuánto tarda un prototipo?** — Depende de la complejidad, normalmente entre 3 y 7 días.

### `src/app/App.tsx`
- Import and render `<FAQ />` between `<Clients />` and `<Contact />`.
- Import and render `<FloatingWhatsApp />` (placement alongside `Cursor`/`ScrollProgress`, order doesn't affect layout since it's fixed-position).
- Change `Toaster` `position` prop from `"bottom-right"` to `"bottom-left"`.

## Out of scope
- No testimonials section (explicit in brief).
- No changes to `Clients.tsx`, `Cursor.tsx`, `ScrollProgress.tsx`, or any `ui/` primitives beyond consuming the existing `accordion.tsx`.
- No backend/API work — all contact flows remain client-side `wa.me` links and `mailto`-style form-to-WhatsApp handoff, consistent with current implementation.

## Verification plan
- Run the dev server and visually confirm:
  - Every "Solicita tu cotización" CTA (Hero, Navbar, Footer, all 3 Pricing cards) opens WhatsApp with the correct number and prefilled message.
  - The floating WhatsApp button is visible on scroll and does not overlap a triggered toast (submit the Contact form to trigger one).
  - Pricing cards render the new 3-block copy correctly, with the Mantenimiento card retaining the highlighted/animated border treatment.
  - The FAQ accordion opens/closes correctly and sits between Clients and Contact.
  - Footer/Contact social icons point to the updated Facebook URL; Instagram unchanged.
- Grep the repo afterward for leftover "gratis", "sin costo", "$0", and the old phone number `8711234567` to confirm nothing was missed.
