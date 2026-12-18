Change index.html
Find the existing Features section. Day 11 contains three complete <article class="feature-card"> elements inside the grid.
Replace the contents of the grid with an empty container:
<div class="feature-grid" id="featureGrid"></div>

<!-- 
    Bugs in File 1 that File 2 doesn't have

    <script href="js\main.js"> should be <script src="js/main.js">. <script> only understands src, so the browser never loads your JS. That means renderFeatures() never runs, and since featureGrid is empty in the HTML, the Services section is blank. The footer year is also empty and no buttons work.

    event.target,tagName in main.js uses a comma instead of a dot. The comma operator evaluates event.target, then looks for a variable named tagName, which doesn't exist, so it throws a ReferenceError on click. The callback also needs the event parameter. File 2 has the correct version:
    javascript
    mobileMenu.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {

    <h3 class="feature-title> is missing its closing quote in renderFeatures. The attribute value runs until the next quote, so the title gets trapped inside the class attribute and the description ends up inside the <h3>.

    id="menu-btn" in the HTML doesn't match getElementById("menuBtn") in the JS. The lookup returns null, and your if (menuBtn) guard skips it silently, so the hamburger does nothing and there's no error. File 2 uses menuBtn in both.

    Both CTA buttons have id="ctaBtn". IDs must be unique, and getElementById only returns the first match. The second should be id="callBtn", as in File 2, or "Call Us" is never wired up.

    class="container cta inner" should be cta-inner. With the space, it's two separate classes, so the flex layout in .cta-inner never applies, and the element picks up .cta padding and background a second time.

    CSS has .sections-title but the HTML uses section-title. The heading style never applies.

    Backslashes in paths (css\style.css, assets\images\hero.jpg, js\main.js) should be forward slashes. Backslashes may work locally on Windows but fail on a real web server or GitHub Pages.

    renderFeaturesMap has class="features-text" (extra "s"). It's never called, so it's harmless for now, but you should only call one render function. renderFeatures uses appendChild, while the map version overwrites innerHTML.

    The call button message is missing a space. "Call us at" + phone gives "Call us at(555)...", and there's no else fallback like File 2 has. 
-->