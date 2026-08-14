# NextStep Technology Services — Website

A premium, dark-mode marketing site for NextStep Technology Services, built
with React, Vite, Tailwind CSS, Framer Motion, and lucide-react.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview it with `npm run preview`.

## Where to edit things

- **Colors / fonts / spacing tokens** — `tailwind.config.js` and
  `src/index.css` (font imports + a few base styles).
- **Every section** — `src/components/*.jsx`, one file per section, in the
  order they appear in `src/App.jsx`.
- **Projects** — `src/data/projects.js`. Each entry has `image`, `github`,
  and `demo` fields set to `null` as placeholders — fill these in as real
  projects become available. `image` expects a path under `public/`
  (e.g. `/projects/sales-dashboard.png`) or a full URL.
- **Contact details** — phone, email, and social links are in
  `src/components/Contact.jsx` and `src/components/Footer.jsx`. Search for
  the placeholder phone number, email address, and `href="#"` social links
  and replace them with real ones.
- **Contact form submission** — wired up with EmailJS so submissions land
  directly in your Gmail inbox with no backend needed. See "Contact form
  email setup" below to activate it — it won't send anything until you do.
- **Social icons** — LinkedIn/Instagram/GitHub/WhatsApp marks are drawn as
  simple inline SVGs in `src/components/SocialIcons.jsx` (lucide-react does
  not ship brand marks). Swap in official brand SVGs there if you prefer.

## Contact form email setup (EmailJS → Gmail)

The form in `src/components/Contact.jsx` uses the `@emailjs/browser`
package (already installed) to send submissions straight from the visitor's
browser to your inbox — no server required. To activate it:

1. **Create a free account** at [emailjs.com](https://www.emailjs.com/) and
   sign in to the [dashboard](https://dashboard.emailjs.com/admin).
2. **Add an email service**: *Email Services → Add New Service → Gmail*,
   then connect `nextsteptech@gmail.com` (you'll be asked to sign in to that
   Gmail account and grant EmailJS permission to send on its behalf). Copy
   the **Service ID** it gives you.
3. **Create a template**: *Email Templates → Create New Template*. Set the
   "To email" field to `nextsteptech@gmail.com`. In the template body, use
   these variables so they match the form's field names — `{{name}}`,
   `{{email}}`, `{{phone}}`, `{{service}}`, `{{message}}`. Copy the
   **Template ID**.
4. **Get your Public Key**: *Account → General → Public Key*. Copy it.
5. **Copy the example env file and paste your values in**:
   ```bash
   cp .env.example .env
   ```
   Then open `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```
   `.env` is gitignored, so your keys never get committed. If you deploy to
   Vercel/Netlify, set these same three variables in that platform's
   dashboard (Project Settings → Environment Variables) instead of shipping
   a `.env` file.
6. Run `npm run dev` and submit the form once to confirm the email arrives
   in your connected Gmail inbox.

Notes:
- The free EmailJS plan covers 200 emails/month, which is plenty to start.
- The Public Key is safe to expose in frontend code — that's how EmailJS is
  designed to work. Do **not** put your Gmail password anywhere in the code;
  EmailJS handles the Gmail connection via OAuth on their dashboard, not a
  stored password.
- If a submission fails (e.g. bad network, wrong IDs), the form shows an
  inline error instead of the success screen, so nothing is silently lost.
- Restart `npm run dev` after editing `.env` — Vite only reads env vars at
  startup.

## Notes

- All placeholder claims (client names, stats, testimonials, certifications)
  were intentionally left out per the brief — nothing fake is in the copy.
- Project cards without an `image` show a "Screenshot Pending" placeholder
  instead of a fake image.
- Reduced-motion is respected globally (`prefers-reduced-motion`).
