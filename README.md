# Amar Cycle Works — start here

## Open the website on this laptop

1. This folder is already open in VS Code.
2. Click **Go Live** in the bottom status bar to open the local preview. If it already says **Port: 5500**, the preview is running.
3. Keep VS Code open while using that preview. It is only visible on this laptop until the site is published.

## What is in this folder

- `index.html` — the home page.
- `pages/` — 104 linked pages about cycle types, parts, repairs, practical guides and FAQs.
- `styles.css` and `app.js` — the responsive design, mobile menu and searchable directory.
- `build.mjs` — rebuilds the home page, detail pages and sitemap from the page content.
- `sitemap.xml` and `robots.txt` — search-engine discovery files for when the site is published.

## Rebuild after changing page content

In VS Code, open **Terminal → New Terminal** and run:

```powershell
node .\build.mjs
```

## Publish and Google

The pages are prepared for the supplied GitHub Pages address: `https://yashsaini0756.github.io/amar-cycle-works/`. They are not published by this local preview. Publishing requires updating that public GitHub Pages site. After publishing, submit the sitemap in Google Search Console. Google decides whether and when to index pages; no website can guarantee a particular ranking.

## Business details

The shop address, phone, hours and map link come from the website you supplied. Stock, prices and repair estimates are not invented; customers are asked to confirm them with the shop. The site does not claim an unverified review count or rating.
