# Anuj Gusain · Full Stack Developer

Extract the entire folder and open index.html. No installation or build is needed. Keep the directory structure intact. For consistent theme storage across pages and realistic HTTP testing, run `python -m http.server 8000` inside this folder and visit http://localhost:8000/. Stop with Ctrl+C. File URLs can have separate local storage per document.

## Content and design

- The source for employment, skills, education, contact details, project descriptions and metrics is Anuj_Gusain_Resume.pdf. Confirm the figures and dates before sharing. The PDF contains a phone number and a prior portfolio address. Replace assets/documents/resume.pdf with a public copy if needed.
- Edit index.html directly. Section IDs are navigation targets. Keep the same IDs or update every matching link across HTML files. Search all HTML for the name, email and profile URLs to update repeated header, footer, social links, download names and structured data. The contact form uses the first email link in #contact as its recipient.
- Copy a .job article for a new role, newest first. Edit .tags spans for skills. Copy a .grid article for smaller work or certificates in a new section with an h2. Include credential verification or project links only when confirmed. Remove optional sections without content and remove their navigation links.
- Copy a .project in #projects and one matching projects/*.html file. Change the slug, headings, descriptions, category, dates, stack, flow, case study, link labels and metadata including JSON-LD. Update previous and next links on neighboring pages and add the URL to sitemap.xml. Categories use comma and space separators in data-category. Search indexes visible card copy. No JS registration needed.
- Flow graphics are conceptual diagrams. To add a screenshot, place a compressed WebP in assets, link the thumbnail to the full image and provide meaningful alt text, width, height and loading="lazy". Prefix relative asset paths with ../ inside projects. Replace assets/stack.svg using the same viewBox or update the homepage dimensions.
- Edit css/site.css tokens in :root and the light theme block together. Check contrast, focus outlines and reduced motion. The two local Latin Inter subsets are distributed with assets/OFL.txt. js/theme.js runs before painting. js/main.js handles navigation, filters, validation and motion. Core content and direct links remain available without scripting.

## Email

The form validates input and opens a mailto draft. The visitor sends it. Long drafts may exceed mail client limits and some devices lack a handler. Direct email is available alongside the form. There is no database or analytics.

For real delivery, replace the location.href assignment in form.onsubmit with an asynchronous POST to your own HTTPS endpoint using FormData. Validate again on the server, rate limit submissions and keep provider credentials server-side. Disable the submit button during the request and restore it in finally. Update the status region only according to the endpoint result. Preserve text on error and keep the email fallback. Update the button label and privacy disclosure before launch.

## Deploy

1. Review the PDF, all claims and external destinations. Choose a public base URL. Replace https://example.com/ throughout sitemap.xml with the full URL including any repository prefix and trailing slash. Add absolute canonical and og:url tags per page plus an absolute og:image link to a real sharing image. Add a Sitemap directive with its absolute address to the domain root robots.txt.
2. For GitHub Pages, commit this directory's contents with index.html at the publishing root and select that branch and folder in Pages settings. For Netlify, Vercel or Cloudflare Pages, select static hosting, no build command, and publish the folder containing index.html. On a traditional host copy the same files to the document root. Avoid SPA rewrites. Configure unknown paths to serve 404.html with HTTP 404. For subdirectory deployment change base.href in 404.html from / to the repository prefix with both leading and trailing slashes.
3. To connect a domain, add it in the host dashboard, copy its specified DNS records to your DNS provider and wait for verification and TLS. Set one preferred hostname, redirect alternatives, update metadata and check HTTPS. Enable nosniff, Referrer-Policy and a framing policy where supported. Allow the small 404 base script by hash if adding a restrictive CSP.
4. Check direct deep links and downloads after deployment. Keep a previous deployment or Git commit for rollback.

## Verification

Chrome preview checks covered homepage horizontal overflow in frames of 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels, mobile menu opening and Escape, theme switching, category filtering, empty search, project navigation and empty form validation. Local checks covered JS syntax, internal links, fragment targets, structured JSON and SVG/XML parsing. Browser extension messages were excluded. No Lighthouse scores were measured.

Before public launch, repeat the following in Chrome, Edge, Firefox, Safari, Android Chrome and iOS Safari.

- Test portrait, landscape, zoom at 200%, reduced motion, both themes, reload and storage blocked. Check for clipped text, image scaling, docked navigation and anchor offsets.
- Tab from the skip link through navigation, filters and form. Verify focus return after Escape, menu closure, back-to-top, project cycling, category and technology combinations, search reset and screen reader feedback.
- Check external profiles and PDF viewing and download on devices. Test invalid email, whitespace, special characters and a valid draft with a configured mail app. No email is sent automatically.
- Inspect the console and network for errors. Check missing images, nested 404 routes, disabled JS and slow connections. Validate HTML, structured data, social previews, robots and sitemap. Run mobile and desktop Lighthouse and an accessibility audit on the final origin.
