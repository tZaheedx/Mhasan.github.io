# Personal profile site — starter

Plain HTML/CSS/JS, no build step, no dependencies. Just edit and deploy.

## Files
- `index.html` — content and structure
- `styles.css` — all styling (design tokens at the top as CSS variables)
- `script.js` — footer year + the rotating "status line" text

## Customize
1. **Name, role, bio** — top of `index.html` inside `<header class="hero">`.
2. **Social links** — update the `href`s in `.social-row` (GitHub, LinkedIn, Twitter/X, Scholar, email).
3. **Status line** — edit the `STATUSES` array in `script.js` to whatever you're currently working on.
4. **Projects** — duplicate a `<article class="card">` block for each project; update tag, title, description, repo link.
5. **Research** — duplicate a `<li class="paper">` block per publication; update year, venue, title, authors, links.
6. **Colors/fonts** — all defined as CSS variables at the top of `styles.css` under `:root`, change once and it updates everywhere.
7. **Favicon / meta** — add a `<link rel="icon" ...>` and update the `<title>` and meta description in `<head>`.

## Preview locally
Just open `index.html` in a browser — no server needed. Or, for live-reload:
```
npx serve .
```

## Deploy for free (GitHub Pages — recommended)
1. Create a new GitHub repo, e.g. `yourusername.github.io` (using this exact name gives you a root domain).
2. Push these three files to the repo's `main` branch.
3. In the repo: **Settings → Pages → Source → Deploy from branch → main → / (root)**.
4. Your site is live at `https://yourusername.github.io` within a minute or two.

## Deploy alternative (Vercel/Netlify)
Drag-and-drop the folder into vercel.com/new or app.netlify.com/drop — both give you a free URL instantly and easy custom domain support later.

## Custom domain
Buy a domain (Namecheap, Porkbun, Cloudflare Registrar), then point it at GitHub Pages / Vercel / Netlify following their "custom domain" docs — usually just adding a CNAME/A record.
