# Makoto Sato Homepage

This repository contains the personal academic homepage of **Makoto Sato (佐藤 誠人)**.
It is a static site built from a customized HTML/CSS template and is intended to be
published with GitHub Pages.

## Local Preview

The site is a static website, so the easiest way to preview it locally is to run a
simple HTTP server from the repository root.

```bash
cd /Users/makolon/Codes/makolon.github.io
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

`index.html` is the homepage.

Opening `index.html` directly in a browser may work, but using a local server is the
recommended way to preview the site as a webpage.

## Deployment

This repository is named `makolon.github.io`, so it can be published directly as a
GitHub Pages user site.

Expected public URL:

```text
https://makolon.github.io/
```

Typical deployment flow:

```bash
git add .
git commit -m "Update homepage"
git push origin main
```

After pushing, confirm the GitHub Pages settings in the repository:

1. Open **GitHub repository settings**
2. Go to **Pages**
3. Set the source to **Deploy from a branch**
4. Select **main** and **/(root)**
5. Save and wait for the deployment to finish

If GitHub Pages is already enabled for `main`, pushing to `main` is usually enough.

## Main Files

- `index.html`: homepage content, internal links, and primary SEO metadata
- `research/index.html`: research overview page for crawlable topic-specific content
- `publications/index.html`: publication listing page with dedicated metadata
- `cv/index.html`: biography and CV page with PDF download link
- `contact/index.html`: contact and collaboration page
- `css/style.css`: site styling and custom profile layout
- `images/makoto-sato-profile.jpg`: profile photo used on the homepage
- `files/makoto-sato-cv.pdf`: downloadable CV

## Editing Notes

- Update text content in `index.html`
- Update styles in `css/style.css`
- Replace the profile photo by overwriting `images/makoto-sato-profile.jpg`
- Replace the CV by overwriting `files/makoto-sato-cv.pdf`

## Credits

The site is based on a Colorlib template and keeps template attribution in the
rendered page footer.
