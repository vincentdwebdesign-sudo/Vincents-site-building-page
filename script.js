
const $ = id => document.getElementById(id);

let photos = [];
let generated = {
  html: "",
  css: "",
  js: "",
  readme: ""
};

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function getData() {
  return {
    name: $("siteName").value.trim() || "Your Business",
    tagline: $("tagline").value.trim(),
    description: $("description").value.trim(),
    about: $("about").value.trim(),
    services: $("serviceList").value
      .split(",")
      .map(x => x.trim())
      .filter(Boolean),
    contact: $("contact").value.trim(),
    button: $("buttonText").value.trim() || "Contact us",
    accent: $("accent").value,
    background: $("background").value,
    theme: $("theme").value
  };
}

// PHOTO UPLOAD SYSTEM

function renderPhotoGrid() {
  $("photoCount").textContent =
    `${photos.length} photo${photos.length === 1 ? "" : "s"}`;

  $("photoGrid").innerHTML = photos.map((p, i) => `
    <div class="photo-thumb">
      <img src="${p.data}" alt="${escapeHTML(p.name)}">
      <button class="remove-photo"
        data-remove="${i}">×</button>
    </div>
  `).join("");

  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      photos.splice(Number(btn.dataset.remove), 1);
      renderPhotoGrid();
      buildSite();
    });
  });
}

// UPLOAD MULTIPLE IMAGES

$("photoInput").addEventListener("change", async e => {
  const files = [...e.target.files];

  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;

    if (file.size > 8 * 1024 * 1024) {
      alert(`${file.name} is larger than 8 MB.`);
      continue;
    }

    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;

      reader.readAsDataURL(file);
    });

    photos.push({
      name: file.name,
      data
    });
  }

  renderPhotoGrid();
  buildSite();
  e.target.value = "";
});

// GENERATE WEBSITE CONTENT

function siteAssets(d) {
  const gallery = photos.map((p, i) => `
    <figure class="photo-card">
      <img src="${p.data}" alt="${escapeHTML(p.name)}">
      <figcaption>${escapeHTML(d.name)} · Photo ${i + 1}</figcaption>
    </figure>
  `).join("");

  const services = d.services.map((s, i) => `
    <article class="service-card">
      <span class="service-number">0${i + 1}</span>
      <h3>${escapeHTML(s)}</h3>
      <p>Thoughtful, dependable service tailored to your needs.</p>
    </article>
  `).join("");

  return { gallery, services };
}

// CREATE WEBSITE FILES

function createSiteFiles(d) {
  const { gallery, services } = siteAssets(d);

  const siteHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHTML(d.name)}</title>
<link rel="stylesheet" href="styles.css">
</head>

<body>

<header class="site-header">
<a class="logo" href="#">${escapeHTML(d.name)}</a>
<a class="nav-contact" href="#contact">Contact</a>
</header>

<main>

<section class="hero">
<div class="hero-copy">
<p class="kicker">WELCOME TO ${escapeHTML(d.name.toUpperCase())}</p>
<h1>${escapeHTML(d.tagline)}</h1>
<p class="hero-description">${escapeHTML(d.description)}</p>
<a class="cta" href="#contact">${escapeHTML(d.button)}</a>
</div>

<div class="hero-art">
${photos[0]
  ? `<img src="${photos[0].data}" alt="${escapeHTML(photos[0].name)}">`
  : `<div class="photo-placeholder">
      <span>✦</span>
      <p>Add your business photos</p>
    </div>`}
</div>
</section>

<section class="about section" id="about">
<p class="kicker">WHO WE ARE</p>
<h2>Here for the work that matters.</h2>
<p>${escapeHTML(d.about)}</p>
</section>

<section class="services section" id="services">
<p class="kicker">WHAT WE DO</p>
<h2>Our services</h2>
<div class="service-grid">
${services || "<p>Add your services.</p>"}
</div>
</section>

${photos.length ? `
<section class="gallery section">
<p class="kicker">A CLOSER LOOK</p>
<h2>Our work</h2>
<div class="gallery-grid">
${gallery}
</div>
</section>
` : ""}

<section class="contact section" id="contact">
<p class="kicker">LET'S CONNECT</p>
<h2>Ready to get started?</h2>
<p>${escapeHTML(d.contact)}</p>
<a class="cta" href="mailto:hello@example.com">
${escapeHTML(d.button)}
</a>
</section>

</main>

<footer>
<span>${escapeHTML(d.name)}</span>
<span>Made with care.</span>
</footer>

<script src="script.js"><\/script>
</body>
</html>`;

  const siteCSS = `
:root {
  --accent: ${d.accent};
  --bg: ${d.background};
  --ink: #20251f;
  --muted: #687166;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: Arial, sans-serif;
}

.site-header {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 7%;
  border-bottom: 1px solid #00000012;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  color: var(--ink);
  text-decoration: none;
}

.nav-contact {
  color: var(--ink);
  text-decoration: none;
}

.hero {
  padding: 85px 7%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 55px;
  align-items: center;
}

.kicker {
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: bold;
  color: var(--accent);
}

h1, h2, h3 {
  letter-spacing: -1px;
}

.hero h1 {
  font-size: clamp(42px, 6vw, 76px);
  line-height: 1.04;
}

.hero-description,
.about p,
.contact p {
  line-height: 1.8;
  color: var(--muted);
}

.cta {
  display: inline-block;
  margin-top: 18px;
  padding: 14px 22px;
  background: var(--accent);
  color: white;
  text-decoration: none;
  border-radius: 5px;
}

.hero-art {
  height: 360px;
  border-radius: 10px;
  overflow: hidden;
  background: #e6e9e0;
}

.hero-art img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-placeholder {
  height: 100%;
  display: grid;
  place-content: center;
  text-align: center;
}

.section {
  padding: 75px 9%;
}

.section h2 {
  font-size: 40px;
}

.services {
  background: #eef0e9;
}

.service-grid,
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.service-card {
  background: var(--bg);
  padding: 27px;
  border-radius: 8px;
}

.service-card p {
  color: var(--muted);
  line-height: 1.7;
}

.photo-card {
  margin: 0;
}

.photo-card img {
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  border-radius: 7px;
}

.photo-card figcaption {
  padding-top: 8px;
  font-size: 11px;
}

.contact {
  background: #20271f;
  color: white;
}

.contact p {
  color: #d2d9cf;
}

footer {
  padding: 25px 7%;
  display: flex;
  justify-content: space-between;
}

@media(max-width:700px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .service-grid,
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
`;

  const siteJS = `
// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
`;

  const readme = `
# ${d.name}

Responsive business website.

## Files

- index.html
- styles.css
- script.js

## Publishing

Upload all files to your GitHub repository.

Enable GitHub Pages under Settings > Pages.
`;

  return {
    html: siteHTML,
    css: siteCSS,
    js: siteJS,
    readme
  };
}

// BUILD WEBSITE PREVIEW

function buildSite() {
  const d = getData();

  generated = createSiteFiles(d);

  $("sitePreview").srcdoc = generated.html;

  $("browserFrame").classList.toggle(
    "mobile",
    document.querySelector(".device.active")
      ?.dataset.device === "mobile"
  );
}

// DOWNLOAD FILES

function download(name, content, type = "text/plain") {
  const blob = new Blob([content], { type });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download = name;
  a.click();

  URL.revokeObjectURL(url);
}

$("buildButton").addEventListener("click", buildSite);
$("buildTop").addEventListener("click", buildSite);

$("downloadHtml").addEventListener("click", () => {
  if (!generated.html) buildSite();
  download("index.html", generated.html, "text/html");
});

$("downloadCss").addEventListener("click", () => {
  if (!generated.css) buildSite();
  download("styles.css", generated.css, "text/css");
});

$("downloadJs").addEventListener("click", () => {
  if (!generated.js) buildSite();
  download("script.js", generated.js, "text/javascript");
});

$("downloadReadme").addEventListener("click", () => {
  if (!generated.readme) buildSite();
  download("README.md", generated.readme);
});

// DESKTOP AND MOBILE PREVIEW

document.querySelectorAll(".device").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".device").forEach(b => {
      b.classList.remove("active");
    });

    btn.classList.add("active");

    $("browserFrame").classList.toggle(
      "mobile",
      btn.dataset.device === "mobile"
    );
  });
});

// INITIALIZE BUILDER

buildSite();
