# yogesh-pant.np — Portfolio

Personal portfolio of **Yogesh Pant**, AI/ML Engineer. Plain HTML/CSS/JS — no build step.

```
index.html      all content (edit text here)
style.css       theme + layout (colors at the top in :root)
script.js       menu, scroll animations, project filters, typing effect
assets/         profile.jpeg (your photo) + Yogesh_Pant_Resume.pdf
CNAME           custom domain for GitHub Pages
```

## Edit
- **Photo:** replace `assets/profile.jpeg` (square, ≥512×512).
- **Résumé:** replace `assets/Yogesh_Pant_Resume.pdf`.
- **Add a project:** copy an `<article class="project">` block in `index.html`. `data-tags` controls the filter buttons (`agents`, `video`, `ml`, `personal`).
- **Colors:** change `--accent` / `--accent-2` in `style.css`.
- **Preview locally:** `python3 -m http.server 8000` then open http://localhost:8000

## Deploy to GitHub Pages
1. Create a public repo on GitHub named **`Yogeshpanta.github.io`** (your username + `.github.io`).
2. Push:
   ```bash
   git remote add origin git@github.com:Yogeshpanta/Yogeshpanta.github.io.git
   git push -u origin main
   ```
3. Repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main` / `(root)`.
   Site is live at https://yogeshpanta.github.io within a minute or two.

## Custom domain (yogesh-pant.np)
1. Register the domain (for .np: https://register.com.np).
2. At the domain's DNS provider add:
   | Type  | Name | Value |
   |-------|------|-------|
   | A     | @    | 185.199.108.153 |
   | A     | @    | 185.199.109.153 |
   | A     | @    | 185.199.110.153 |
   | A     | @    | 185.199.111.153 |
   | CNAME | www  | yogeshpanta.github.io |
3. Settings → Pages → Custom domain: `yogesh-pant.np` → Save, then tick **Enforce HTTPS** once the certificate is issued.

If you end up with a different domain (e.g. `yogeshpant.com.np`), update `CNAME` and the `https://yogesh-pant.np/` URLs in the `<head>` of `index.html`.
