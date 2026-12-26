# CureBolt website

The website at https://curebolt.store: medical store software in Mini, Retail and Wholesale editions, hospital management software, and other services (websites and apps for now).

## Folders

| Place | What it holds |
|---|---|
| `public/` | The finished website. This folder is what the host serves |
| `public/site.js` | Contact details (first lines), edition features and questions, other services, comparison table, demos |
| `public/motion.js`, `public/frames/`, `public/mark.webp` | Hero animation, scrolling effects, pause button |
| `public/style.css` | All styles |
| `src/pages/` | The text of each page |
| `src/body.html` | Header, footer and contact button, shared by every page |
| `build.mjs` | Address, search title and search description of each page, and the script that makes the pages |

Keep `public/googlec1c7028a5e5c36e7.html`: it proves to Google Search Console that the site is yours.

Do not edit the other `.html` files in `public/`: they are made again on every build.

## Change something

```
npm install        (first time only)
npm run build      (after every change)
npm start          (then open http://localhost:8000)
```

Commit `public/` together with your change.

- **A new service:** add one line to `SERVICES` in `public/site.js`.
- **Search title or description:** edit `PAGES` in `build.mjs`, and set `UPDATED` to the day of the change.
- **A new page:** add a file in `src/pages/` and one entry in `PAGES`. It is added to the sitemap by itself.

## Good to know

- The enquiry form sends to `server/enquiry.gs`, a Google Apps Script in the account cureboltsupport@gmail.com. The script saves each enquiry in a Google Sheet, emails CureBolt and sends a WhatsApp message. Its web address goes in `ENQUIRY` at the top of `public/site.js`, followed by `npm run build`. If it cannot be reached, visitors are asked to try again or call. The WhatsApp token belongs in the script's properties, never in this repository.
- The software screens are demos with sample data. Mark features that are not ready as "Coming soon".
- Prices are not shown. Visitors see "Click for enquiry".
- Do not add ratings or reviews to the page data unless they come from real customers. Search engines penalise invented ones.
- Font: Hanken Grotesk (SIL Open Font License). Smooth scrolling: Lenis 1.1.20 (MIT License).
