# Valentine Ask — Deployment

This is a simple static site. You can deploy it via GitHub Pages, Netlify, or Vercel.

Quick local test:

```bash
# serve from project folder
python -m http.server 8000
# open http://localhost:8000
```

Deploy to GitHub Pages (recommended):

1. Create a new GitHub repository and push this project to it.

```bash
git init
git add .
git commit -m "Initial"
git branch -M main
git remote add origin git@github.com:YOUR_USER/YOUR_REPO.git
git push -u origin main
```

2. The included GitHub Actions workflow (\.github/workflows/deploy.yml) will deploy the repository root to GitHub Pages when you push to `main` or `master`.

Notes:
- If your repo is private, make sure GitHub Pages is allowed for the repo or use an alternative (Netlify/Vercel).
- For Netlify: drag-and-drop the project folder into the Netlify Sites dashboard, or connect your GitHub repo.
- For Vercel: run `vercel` CLI or connect the GitHub repo in the Vercel dashboard.

Files to check:
- [index.html](index.html)
- [style.css](style.css)
- [script.js](script.js)
