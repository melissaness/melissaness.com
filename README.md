# melissaness.com

A minimal static landing page: plain HTML, CSS and JS with no build step.

```
index.html   page content
styles.css   styles (light + dark via prefers-color-scheme)
script.js    theme toggle, copy-email button, footer year
assets/      headshot
favicon.svg
vercel.json  Vercel static settings
```

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Hosted on Vercel, connected to this GitHub repo. Every push to `main` deploys to
production. In Vercel the framework preset is "Other", with no build command and the root directory as output.
