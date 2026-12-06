# How this project works (so you can explain it to clients)

Read this before you talk to clients. If someone asks "how did you build your site?", these are your answers.

## 1. What kind of website is this?
A **static website**: plain HTML files (the content and structure), one CSS file (the look) and one small JavaScript file (the mobile menu). There's no WordPress, database or server code.

**Why that's good, and a selling point:** it's very fast, nearly impossible to hack, free to host, and any developer can edit it.

## 2. How the pieces fit
- **HTML** (`index.html` and the other pages): headings, text, buttons and forms. Open any file and you'll recognise the text you see on the site.
- **CSS** (`css/style.css`): colours, fonts and layout. The brand colours are set once at the top (`--ink`, `--accent`, and so on) and used everywhere, so changing one value restyles the whole site.
- **Responsive design:** the `@media (max-width:820px)` rules switch the menu and layout for phones.
- **JavaScript** (`js/main.js`): opens and closes the menu on phones, and keeps the footer year current.

## 3. SEO built in (explain this to every client)
- Each page has its own **title** and **meta description**: what Google shows in search results.
- **Canonical links** tell Google which address is the main copy of each page.
- **Structured data** (the `application/ld+json` script) describes the business and the blog posts to search engines.
- **sitemap.xml** lists every page, and **robots.txt** points search engines to it.
- **Blog articles** answer real questions small business owners search for. Each one brings in visitors and links to the contact page.
- Fast loading and mobile-friendly layout both help rankings.

## 4. Hosting and deployment
- The code lives on **GitHub** (version history, backup, and a public portfolio).
- **Vercel** hosts it for free and redeploys automatically whenever a change is pushed to GitHub.

## 5. The contact form
Static sites have no server to receive form data, so the form sends submissions to **Formspree**, which emails them to you. After someone submits, they're sent to `thanks.html`.

## 6. The email sequence
`brand/email-sequence.md` is a 5-email "nurture" sequence. When a lead comes in, an email tool sends these automatically over 12 days to build trust, then stops when the person replies. You'd sell this as part of a "launch package".

## 7. How to pitch this as a client project
"I deliver a complete small-business launch: brand basics, a fast multi-page website, SEO setup, starter blog articles and an automated welcome email sequence. My own site is a live example."

## 8. Things to practise
1. Change a colour in `css/style.css`, push, and watch the site update.
2. Edit a sentence on `services.html`.
3. Add a new blog post by copying an existing one in `blog/` and changing the text, then add it to `blog/index.html` and `sitemap.xml`.

Once you can do these three, you can confidently take small website edit jobs.
