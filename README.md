# Fangfang Lin, IBCLC — Website

**Live site: [fangfanglin.com](https://fangfanglin.com)**

A bilingual (English / 中文) website for my lactation consulting practice, offering in-home breastfeeding support across Toronto, the GTA, York, Durham, Peel and Halton regions. I designed, wrote and built it myself as a static site with no frameworks or build tools.

<p>
  <img src="docs/screenshots/home-desktop.png" alt="Home page on desktop" width="72%">
  &nbsp;
  <img src="docs/screenshots/home-mobile.png" alt="Home page on mobile" width="22%">
</p>

## Features

- **One-click language switch** between English and Mandarin, remembered across pages with `localStorage`
- **Responsive layout** for phones, tablets and desktops
- **Search-engine ready:** page titles and meta descriptions, `sitemap.xml`, `robots.txt` and schema.org structured data
- **Clear booking paths:** "Book", "Call / Text" and contact buttons on every page
- **Seven pages:** home, about, services, insurance receipts, breastfeeding resources, FAQ, and contact with service area
- **Careful wording:** content stays within the scope of lactation consulting and avoids medical language such as "diagnose" or "treat"

## Tech

HTML5 · CSS3 · vanilla JavaScript · no dependencies

## Structure

```
fangfanglinwebsiteupdated/
├── index.html          Home
├── about.html          About
├── services.html       Services
├── insurance.html      Insurance and receipts
├── resources.html      Breastfeeding articles
├── faq.html            Frequently asked questions
├── contact.html        Contact, booking and service area
├── sitemap.xml
├── robots.txt
└── assets/
    ├── css/style.css   Styles
    ├── js/site.js      Language toggle and scroll animations
    └── images/         Logo and photos
docs/screenshots/       Screenshots for this README
```

## Run Locally

```bash
cd fangfanglinwebsiteupdated
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Author

**Fangfang (Liora) Lin, IBCLC** · [fangfanglin.com](https://fangfanglin.com) · [GitHub](https://github.com/FOFOLN6)
