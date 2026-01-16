# How to Deploy Your Portfolio Website Online

## Option 1: GitHub Pages (Free & Easy) ⭐ Recommended

### Step 1: Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it (e.g., `arnav-patel-portfolio`)
4. Make it **Public** (required for free GitHub Pages)
5. Click "Create repository"

### Step 2: Install GitHub Pages Package
```bash
npm install
```

### Step 3: Update Repository Name in vite.config.js
If your repository name is NOT `arnav-patel-portfolio`, update the `base` path in `vite.config.js`:
- If repo name is `my-portfolio`, set `base: '/my-portfolio/'`
- If repo name is `arnav-patel-portfolio`, set `base: '/arnav-patel-portfolio/'`

### Step 4: Initialize Git and Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 5: Deploy to GitHub Pages
```bash
npm run deploy
```

### Step 6: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select **gh-pages** branch
4. Click **Save**

### Step 7: Access Your Website
Your website will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

**Note:** It may take 1-2 minutes for the site to be available after deployment.

---

## Option 2: Netlify (Easiest - Drag & Drop) 🚀

### Step 1: Build Your Website
```bash
npm run build
```

### Step 2: Deploy
1. Go to [Netlify.com](https://netlify.com) and sign up/login
2. Drag and drop the `dist` folder onto Netlify
3. Your site is live instantly!
4. You'll get a URL like: `https://random-name-123.netlify.app`

### Step 3: Custom Domain (Optional)
- In Netlify dashboard, go to **Domain settings**
- Add your custom domain

---

## Option 3: Vercel (Great for React) ⚡

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
vercel
```
Follow the prompts - it's super simple!

### Step 3: Access Your Site
You'll get a URL like: `https://your-project.vercel.app`

---

## Option 4: GitHub Actions (Automatic Deployment)

I can set up automatic deployment so every time you push code, it auto-deploys. Would you like me to set that up?

---

## Quick Comparison

| Platform | Ease | Free | Custom Domain | Auto-Deploy |
|----------|------|------|---------------|-------------|
| GitHub Pages | ⭐⭐⭐ | ✅ | ✅ | Manual |
| Netlify | ⭐⭐⭐⭐⭐ | ✅ | ✅ | ✅ |
| Vercel | ⭐⭐⭐⭐⭐ | ✅ | ✅ | ✅ |

**Recommendation:** Start with **Netlify** for the easiest experience, or **GitHub Pages** if you want everything in one place!
