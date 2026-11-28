# Stryon Labs (fictional demo site)

A made-up AI automation agency, used as the demo audit target for Growth Audit AI. Plain static HTML and CSS, deployed on Vercel. Not a real business.

## How it's built
- `build.js` generates every page (`index.html`, `services/`, `pricing/`, `about/`, `blog/`, `case-studies/`), plus `favicon.svg` and `robots.txt`.
- Change content, nav or layout in `build.js`, then run `node build.js .` (Node, no dependencies). Never hand-edit the generated HTML: the next build overwrites it.
- Shared styles: `styles.css`.

## Rules
- The site is deliberately imperfect (no testimonials, no social profiles, small blog) so the audit has something to find. Don't "fix" those gaps unless asked; they change the sample report.
- Pages are `noindex` on purpose so the fictional company never shows up in search.
- Contact uses `hello@stryonlabs.example` (a domain that can never receive mail). Never add real people, companies, emails or phone numbers.
- After a change: rebuild, open the changed pages, and check nothing else changed in the diff.
