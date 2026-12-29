# Saai Boopathy | Portfolio

Personal site of Saai Boopathy, GTM engineer. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages at [saaiboopathy.in](https://saaiboopathy.in).

## Structure

```
index.html              Home
about/index.html        Career, education and tools
projects/index.html     What I built and why
resources/index.html    Searchable resource library
404.html                Page not found
assets/
  css/
    main.css            Loads the stylesheets below, in order
    tokens.css          Colours for light and dark mode
    base.css            Type, buttons and shared layout
    *.css               One file per section
  js/
    main.js             Starts every module
    modules/            One file per feature
  fonts/  images/
robots.txt              Asks search engines to stay out
CNAME                   Custom domain
```

`assets/css/style.css`, `assets/js/script.js`, `asset-manifest.txt`, `favicon.ico`, `assets/images/companies/` and `assets/images/profile/` belong to the previous design and are no longer used.

## Run it locally

Links start with `/`, so open the site through a local server:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Common edits

- **Colours:** `assets/css/tokens.css`
- **Background ribbon:** `assets/js/modules/flow-background.js`
- **Pitch light, size and trail:** `assets/js/modules/hero-pitch.js`
- **Touchline notes:** `assets/js/modules/coach.js`
- **Contact form:** the form in `index.html`, sent through Formspree
- **Header and footer:** repeated in each HTML page, so change them in all five

## Search engines

The site is kept out of search. To open it up, change `Disallow: /` to `Allow: /` in `robots.txt` and remove the `robots` meta tag from each page.
