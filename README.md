# CureBolt website

Company website for CureBolt (Manage, Sell, Grow): medical store software in Mini, Retail and Wholesale editions, hospital software, and other services (websites and apps for now).

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Run it on your computer

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Use a local server like this one: the hero animation does not load if you double-click `index.html`.

## Files

| File | What it holds |
|---|---|
| `index.html` | All pages and styles |
| `site.js` | Contact details (first lines), edition features, other services, comparison table, demos |
| `motion.js` | Hero animation, scrolling effects, pause button |
| `logo.svg`, `logo-full.svg`, `icon.svg` | Official logo, logo with tagline, browser tab icon |
| `mark.webp`, `frames/` | 3D logo: still image and the 90 animation frames |
| `lenis.min.js` | Lenis 1.1.20 smooth scrolling (MIT License) |

## Add a new service

Open `site.js`, find `SERVICES`, and add one line with the name, a short description and the matching option in the enquiry form. It then appears on the Other services page.

## Before launch

- The enquiry form prepares a WhatsApp message or an email for the visitor to send. It does not store enquiries.
- The software screens are demos with sample data. Mark features that are not ready as "Coming soon".
- Prices are not shown. Visitors see "Click for enquiry".
