import "./style.css";

document.querySelector("#app").innerHTML = `
<div class="page-bg" aria-hidden="true"></div>

<header class="site-header">
  <a class="brand" href="#top" aria-label="PaperCrop home">
    <img src="/logo.png" alt="PaperCrop logo" />
    <span>PaperCrop</span>
  </a>
  <a class="btn btn-small" href="#pricing">Get the App</a>
</header>

<main>
  <section class="section hero" id="top">
    <div class="hero-copy">
      <p class="kicker">Scan. Crop. Create.</p>
      <h1>Turn rough captures into clean documents in seconds.</h1>
      <p class="lead">
        PaperCrop helps you crop and enhance documents, sketch ideas, make QR codes, and organize
        multi-page workspaces from one fast mobile workflow — processed on your device.
      </p>
      <div class="cta-row">
        <a class="btn" href="#pricing">Get the App</a>
        <a class="btn btn-ghost" href="#features">See Features</a>
      </div>
      <div class="platform-strip" role="list" aria-label="Supported platforms">
        <span role="listitem">iOS</span>
        <span role="listitem">Android</span>
        <span role="listitem">On-device processing</span>
      </div>
    </div>

    <div class="hero-visual" aria-label="PaperCrop preview">
      <div class="hero-image-shell">
        <img src="/1.png" alt="Cropped and enhanced document preview" />
      </div>
      <div class="hero-chip chip-top">Auto edge detection</div>
      <div class="hero-chip chip-bottom">High-quality export</div>
    </div>
  </section>

  <section class="section comparisons" id="features">
    <div class="section-heading">
      <p class="eyebrow">Feature Highlights</p>
      <h2>Built to crop, sketch, and organize.</h2>
    </div>

    <div class="compare-grid">
      <article class="compare-card">
        <h3>Smart crop and enhancement</h3>
        <p>Go from manual framing to cleaner, readable scans with one quick pass.</p>
        <div class="clip-compare" style="--clip-delay: 0s">
          <img class="clip-base" src="/2.png" alt="Document image before smart crop" />
          <img class="clip-top" src="/1.png" alt="Document image after smart crop and enhancement" />
          <span class="clip-divider" aria-hidden="true"></span>
          <span class="label before">Before</span>
          <span class="label after">After</span>
        </div>
      </article>

      <article class="compare-card">
        <h3>Drawing and markup</h3>
        <p>Sketch ideas, annotate photos, and keep everything in a shareable workspace.</p>
        <div class="clip-compare" style="--clip-delay: 1.1s">
          <img class="clip-base" src="/4.png" alt="Sketch markup before finishing" />
          <img class="clip-top" src="/3.png" alt="Finished sketch ready to share" />
          <span class="clip-divider" aria-hidden="true"></span>
          <span class="label before">Before</span>
          <span class="label after">After</span>
        </div>
      </article>
    </div>

    <div class="feature-grid">
      <article>
        <h3>Auto-crop documents</h3>
        <p>Detect edges fast and frame pages with better alignment.</p>
      </article>
      <article>
        <h3>Document enhancement</h3>
        <p>Improve clarity and readability for notes, forms, and records.</p>
      </article>
      <article>
        <h3>Drawing and markup</h3>
        <p>Sketch ideas and annotate photos with a simple on-device pad.</p>
      </article>
      <article>
        <h3>QR code tools</h3>
        <p>Create and work with QR codes alongside your scans and sketches.</p>
      </article>
      <article>
        <h3>Multi-page workspaces</h3>
        <p>Organize pages and export as images or PDF when you are ready.</p>
      </article>
      <article>
        <h3>On-device privacy</h3>
        <p>Cropping, filters, and most processing stay on your phone.</p>
      </article>
    </div>
  </section>

  <section class="section how" id="how-it-works">
    <div class="section-heading">
      <p class="eyebrow">How It Works</p>
      <h2>Three steps to a finished result.</h2>
    </div>
    <div class="step-grid">
      <article>
        <span>1</span>
        <h3>Capture or Upload</h3>
        <p>Start with a document photo, existing image, or a blank sketch pad.</p>
      </article>
      <article>
        <span>2</span>
        <h3>Crop, Filter, or Draw</h3>
        <p>Apply smart crop and filters, mark up pages, or add a QR code.</p>
      </article>
      <article>
        <span>3</span>
        <h3>Save and Share</h3>
        <p>Export polished pages from your workspace as images or PDF.</p>
      </article>
    </div>
  </section>

  <section class="section pricing" id="pricing">
    <div class="pricing-card">
      <p class="eyebrow">Free to use</p>
      <h2>Document tools that stay on your device.</h2>
      <p>
        PaperCrop is free to use for cropping, drawing, QR tools, and multi-page workspaces.
        Optional one-time support payments help keep the app going — no subscription required.
      </p>
      <ul>
        <li>Smart crop, filters, and edge detection</li>
        <li>Drawing, QR tools, and PDF export</li>
        <li>On-device processing with straightforward privacy</li>
      </ul>
      <div class="cta-row">
        <a class="btn btn-ghost" href="https://play.google.com/store" target="_blank" rel="noreferrer">Open Play Store</a>
      </div>
    </div>
  </section>
</main>

<footer class="site-footer">
  <div>
    <a class="brand" href="#top" aria-label="PaperCrop home">
      <img src="/logo.png" alt="PaperCrop logo" />
      <span>PaperCrop</span>
    </a>
    <p>Scan smarter. Crop cleaner. Create faster.</p>
  </div>
  <div class="footer-links">
    <a href="/privacy-policy.html">Privacy Policy</a>
    <a href="/terms-and-conditions.html">Terms and Conditions</a>
  </div>
  <p class="copyright">&copy; ${new Date().getFullYear()} PaperCrop. All rights reserved.</p>
</footer>
`;
