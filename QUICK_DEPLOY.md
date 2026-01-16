# 🚀 Quick Deployment Guide

## Easiest Method: Netlify (Recommended for Beginners)

### Steps:
1. **Build your website:**
   ```bash
   npm run build
   ```

2. **Go to [Netlify.com](https://netlify.com)** and sign up/login (free)

3. **Drag & Drop:**
   - Drag the `dist` folder onto Netlify
   - Your site is live instantly! 🎉

4. **Get your URL:**
   - You'll get: `https://your-random-name.netlify.app`
   - You can customize it in settings

---

## GitHub Pages Method

### Step 1: Update Repository Name
Edit `vite.config.js` line 6:
```javascript
const repositoryName = 'your-repo-name' // Change this!
```

### Step 2: Create GitHub Repository
1. Go to GitHub.com → New Repository
2. Name it (e.g., `arnav-patel-portfolio`)
3. Make it **Public**
4. Create it

### Step 3: Push to GitHub
```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 4: Deploy
```bash
npm run deploy
```

### Step 5: Enable Pages
1. Go to your repo → **Settings** → **Pages**
2. Source: **gh-pages** branch
3. Save

### Step 6: Access
Your site: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

---

## Automatic Deployment (GitHub Actions)

If you pushed to GitHub, the GitHub Action will auto-deploy on every push to `main` branch!

Just make sure:
1. Repository is **Public**
2. Go to **Settings** → **Pages** → Select **gh-pages** branch

---

## Which Method Should I Use?

- **Netlify**: Fastest, easiest, no Git needed
- **GitHub Pages**: Free, good if you already use GitHub
- **Vercel**: Great for React apps, automatic deployments

**Recommendation:** Start with **Netlify** - it's the easiest! 🎯
