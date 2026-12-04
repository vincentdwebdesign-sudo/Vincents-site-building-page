Mellow Web Forge
A lightweight, browser-based website builder that creates responsive business websites and exports GitHub-ready files.
Run it
Open index.html in a modern browser. No build tools or installation are required.
Features
- Edit business name, headline, description, about text, services, and contact details
- Choose a style, accent color, and background color
- Upload multiple JPG, PNG, GIF, or WebP photos (up to 8 MB each)
- Preview the generated website on desktop or mobile
- Export index.html, styles.css, script.js, and README.md
- Uploaded photos are embedded directly into the exported index.html
Publish the builder itself with GitHub Pages
Upload the four app files to the root of a GitHub repository. In Settings → Pages, select Deploy from a branch, choose main and /(root), then save.
Notes
- This is a client-side builder. Your project details and photos are processed in your browser; there is no account or cloud storage.
- Exported photos are embedded as data URLs in index.html. Large numbers of high-resolution photos can make that file large.
- The generated contact button uses a placeholder email (hello@example.com). Replace it in the exported index.html before publishing.
- Google Fonts are loaded from Google Fonts when internet access is available; the site remains usable with system font fallbacks.
