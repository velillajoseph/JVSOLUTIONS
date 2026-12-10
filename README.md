# JV Solutions website

Marketing site for JV Solutions LLC, served at https://jvsolutions-llc.com.

It is built with React 19, Vite, Tailwind CSS v4 and [Liquid Glass UI](https://liquidglass.onemorethink.dev) (MIT). At build time the page is prerendered to static HTML, so search engines and visitors get the full content before JavaScript runs. GitHub Pages hosts it.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/ (prerendered)
npm run preview    # serves dist/
npm run typecheck
```

Node 22 or newer is required.

## Where things live

| What | Where |
| --- | --- |
| All copy: services, FAQ, process, founder bio | `src/content.ts` |
| Page sections | `src/components/*.tsx` |
| Colours, fonts, shared styles | `src/styles.css` |
| Contact form configuration | `src/config.ts` |
| Logos generated from `logo/` | `public/brand/` |
| Social image source | `scripts/og/og.html` |

`src/components/liquid-glass/` is copied verbatim from the Liquid Glass repository. Do not edit it; change things through props and class names.

## Contact form

The form sends email through [Web3Forms](https://web3forms.com):

1. Enter `info@jvsolutions-llc.com` at web3forms.com to receive a free access key.
2. In GitHub, open **Settings → Secrets and variables → Actions → Variables** and add a variable named `WEB3FORMS_ACCESS_KEY` holding the key.
3. Push to `main` and the deploy workflow builds the key in.

The key is meant to be public: it can only send submissions to the email it was created for. Until a key is set, the form opens the visitor's email app with the message filled in.

## Deploy

Every push to `main` triggers `.github/workflows/main.yml`, which builds the site and publishes `dist/` to GitHub Pages. The custom domain comes from `public/CNAME`.
