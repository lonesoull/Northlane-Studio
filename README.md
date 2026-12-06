# Northlane Studio — website

The website and brand kit for Northlane Studio: websites, web apps and automation for small businesses in the US, UK, Australia and India.

- Plain HTML, CSS and a little JavaScript. There's no build step, so you can edit any `.html` file directly.
- Brand guide: [`brand/brand-guide.md`](brand/brand-guide.md)
- Welcome email sequence: [`brand/email-sequence.md`](brand/email-sequence.md)
- How it all works, in plain English: [`HOW-IT-WORKS.md`](HOW-IT-WORKS.md)

## Hosting: Netlify (free, commercial use allowed)
1. Sign up at netlify.com with GitHub.
2. Choose **Add new project → Import an existing project → GitHub → Northlane-Studio**.
3. Leave the build command and publish directory empty, then click **Deploy**.
4. Go to **Site configuration → Change site name** and set it to `northlane-studio`, giving `northlane-studio.netlify.app`.
Each push to GitHub redeploys the site automatically.

## Contact form (Netlify Forms, free)
The form in `contact.html` uses Netlify Forms, so there's nothing to install.
1. In Netlify, open **Forms** and click **Enable form detection**, then redeploy once (Deploys → Trigger deploy).
2. Submissions appear under **Forms → contact**. To get emails, go to **Forms → Form notifications → Add notification → Email notification**.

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
