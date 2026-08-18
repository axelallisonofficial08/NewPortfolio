# Axel Matthew Allison — Portfolio

A minimal, developer-focused portfolio site built with plain HTML/CSS/JS — no build step, no frameworks.

## Files

- `index.html` — page structure & content
- `style.css` — all styling (design tokens at the top)
- `script.js` — mobile nav toggle + scroll-reveal animation
- `assets/profile.jpg` — hero photo
- `Axel_CV_fix.pdf` — resume, linked from the nav bar

## Still to customize

1. Add your real GitHub URL in the Contact section's social links.
2. Add live-site / source links to each project entry if you have them
   (currently they're text-only since the CV doesn't list repo URLs).
3. If you rename your resume file, update the `href` on the nav "resume" link
   in `index.html` to match.

Colors, fonts, and spacing all live as CSS variables at the top of `style.css` under `:root` if you want to tweak the look.

## Launch it on GitHub Pages

1. Create a new GitHub repository (public).
2. Push these three files (`index.html`, `style.css`, `script.js`) to the repo's root — or to a `main` branch.
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch".
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. Wait a minute or two — your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

If you want it at `https://<your-username>.github.io/` directly (no repo name in the URL), name the repository exactly `<your-username>.github.io`.
