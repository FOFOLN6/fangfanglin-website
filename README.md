[README.md](https://github.com/user-attachments/files/29850531/README.md)
# Fangfang Lin, IBCLC — Website

Bilingual (English / Mandarin) marketing website for Fangfang Lin, an
International Board Certified Lactation Consultant (IBCLC) providing
in-home breastfeeding and lactation support to families across Toronto,
the Greater Toronto Area, York Region, Durham Region, Peel Region, and
Halton Region.

Static HTML/CSS/JS site, no build step or dependencies required.

## Structure

```
index.html         Home
about.html          About Fangfang
services.html        Services offered
insurance.html       Insurance / receipt information
resources.html        Breastfeeding articles
faq.html             Frequently asked questions
contact.html          Contact / booking / service area
sitemap.xml, robots.txt
assets/
  css/style.css       Site styles
  js/site.js           Language toggle (EN/中文) + scroll animations
  images/               Logo and photos
```

## Local preview

No build tools needed — just serve the folder and open it in a browser:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Notes

- Language toggle is client-side (`assets/js/site.js`), switching
  between `.en` / `.zh` elements based on a `lang-en` / `lang-zh` class
  on `<body>`, persisted in `localStorage`.
- Content intentionally avoids clinical/medical-sounding language
  (e.g. "diagnose", "treat") to stay clearly scoped to lactation
  consulting rather than medical practice.
