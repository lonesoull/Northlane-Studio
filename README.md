# Northlane Studio — website

The website and brand kit for Northlane Studio: websites, web apps and automation for small businesses in the US, UK, Australia and India.

- Plain HTML, CSS and a little JavaScript. There's no build step, so you can edit any `.html` file directly.
- Brand guide: [`brand/brand-guide.md`](brand/brand-guide.md)
- Welcome email sequence: [`brand/email-sequence.md`](brand/email-sequence.md)
- How it all works, in plain English: [`HOW-IT-WORKS.md`](HOW-IT-WORKS.md)

## Put it live for free (Vercel), about 5 minutes
1. Sign up at vercel.com and choose **Continue with GitHub**.
2. Click **Add New → Project** and import `lonesoull/northlane-studio`.
3. Framework preset: **Other**. Leave every other setting as it is and click **Deploy**.
4. Your site goes live at `northlane-studio.vercel.app`, or a similar address. Each push to GitHub updates it automatically.

If Vercel gives you a different address, find and replace `northlane-studio.vercel.app` in every file.

## Make the contact form work (free)
1. Sign up at formspree.io and create a form. Use an email address you check daily.
2. Copy the form ID: the part after `/f/` in the address they give you.
3. In `contact.html`, replace `YOUR_FORM_ID` with that ID.

## Things you still need to fill in
- `[Your name]` placeholders in `brand/email-sequence.md`
- Your name and photo on `about.html`, if you'd like (recommended: people hire people)
- Social profile links in the footer, once you've claimed the handles

## Structure
```
index.html, services.html, work.html, about.html, contact.html, thanks.html, 404.html
blog/            5 SEO articles + blog index
css/style.css    all styling, with brand colours at the top
js/main.js       mobile menu
assets/          logo and favicon
brand/           brand guide and email sequence
sitemap.xml, robots.txt   help search engines find the pages
```
