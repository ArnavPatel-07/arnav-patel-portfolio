# 📖 Complete Step-by-Step Deployment Guide

Follow these steps carefully to deploy your portfolio website online.

---

## 🎯 Method 1: Netlify (EASIEST - Recommended for Beginners)

### Step 1: Build Your Website
Open PowerShell/Terminal in your project folder (`E:\Project2`) and run:

```bash
npm run build
```

**What happens:** This creates a `dist` folder with all your website files ready for deployment.

**Expected output:** You should see "Build completed" message.

---

### Step 2: Create Netlify Account
1. Go to **[https://www.netlify.com](https://www.netlify.com)**
2. Click **"Sign up"** (top right)
3. Choose **"Sign up with GitHub"** (easiest) OR use email
4. Complete the signup process

---

### Step 3: Deploy Your Website
1. After logging in, you'll see the Netlify dashboard
2. Look for **"Sites"** section
3. Find the area that says **"Want to deploy a new site without connecting to Git?"**
4. You'll see a box that says **"Drag and drop your site output folder here"**
5. **Open File Explorer** and navigate to `E:\Project2\dist`
6. **Drag the entire `dist` folder** into that box on Netlify
7. Wait 10-30 seconds...

**🎉 SUCCESS!** Your website is now live!

---

### Step 4: Get Your Website URL
1. Netlify will give you a random URL like: `https://amazing-cupcake-123.netlify.app`
2. Click on it to see your live website!
3. You can share this URL with anyone

---

### Step 5: Customize Your URL (Optional)
1. In Netlify dashboard, click on your site
2. Go to **"Site settings"** → **"Change site name"**
3. Change it to something like: `arnav-patel-portfolio`
4. Your new URL: `https://arnav-patel-portfolio.netlify.app`

---

## 🎯 Method 2: GitHub Pages (If You Want Everything on GitHub)

### Step 1: Update Repository Name
1. Open `vite.config.js` in your code editor
2. Find line 6: `const repositoryName = 'arnav-patel-portfolio'`
3. **Change it to your actual GitHub repository name** (you'll create this in next step)
4. Save the file

**Example:** If your repo will be named `my-portfolio`, change it to:
```javascript
const repositoryName = 'my-portfolio'
```

---

### Step 2: Create GitHub Account (If You Don't Have One)
1. Go to **[https://github.com](https://github.com)**
2. Click **"Sign up"**
3. Choose username, email, password
4. Verify your email

---

### Step 3: Create New Repository
1. After logging in, click the **"+"** icon (top right)
2. Click **"New repository"**
3. **Repository name:** `arnav-patel-portfolio` (or any name you like)
4. **Description:** "My 3D Portfolio Website"
5. **Make sure it's PUBLIC** (required for free GitHub Pages)
6. **DO NOT** check "Initialize with README"
7. Click **"Create repository"**

---

### Step 4: Initialize Git and Push Code
Open PowerShell in `E:\Project2` and run these commands **one by one**:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "Initial commit - Portfolio website"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```
**⚠️ IMPORTANT:** Replace `YOUR_USERNAME` with your GitHub username and `YOUR_REPO_NAME` with your repository name!

**Example:** If username is `arnav123` and repo is `portfolio`, it would be:
```bash
git remote add origin https://github.com/arnav123/portfolio.git
```

```bash
git push -u origin main
```

**What happens:** You'll be asked to login to GitHub. Follow the prompts.

---

### Step 5: Deploy to GitHub Pages
Run this command:

```bash
npm run deploy
```

**What happens:** 
- Builds your website
- Creates a `gh-pages` branch
- Pushes it to GitHub

**Expected output:** "Published" message at the end.

---

### Step 6: Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **"Settings"** tab (top menu)
3. Scroll down to **"Pages"** (left sidebar)
4. Under **"Source"**, select **"Deploy from a branch"**
5. Branch: Select **"gh-pages"**
6. Folder: Select **"/ (root)"**
7. Click **"Save"**

---

### Step 7: Access Your Website
1. Wait 1-2 minutes
2. Your website will be at:
   ```
   https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
   ```

**Example:** If username is `arnav123` and repo is `portfolio`:
```
https://arnav123.github.io/portfolio/
```

---

## 🔄 Automatic Deployment (GitHub Actions)

If you used GitHub Pages method, I've already set up automatic deployment!

**How it works:**
- Every time you push code to GitHub, it automatically deploys
- No need to run `npm run deploy` again
- Just push your changes and wait 1-2 minutes

**To update your website:**
```bash
git add .
git commit -m "Updated portfolio"
git push
```

---

## ✅ Verification Checklist

After deployment, check:

- [ ] Website loads without errors
- [ ] All sections are visible (Hero, Skills, Projects, Education, About)
- [ ] Navigation works (clicking menu items scrolls smoothly)
- [ ] 3D background is visible
- [ ] Website works on mobile (test on phone)
- [ ] All your information is correct

---

## 🐛 Troubleshooting

### Problem: "npm run build" fails
**Solution:** Make sure you ran `npm install` first

### Problem: GitHub Pages shows 404
**Solution:** 
1. Check repository name in `vite.config.js` matches your GitHub repo name
2. Make sure repository is PUBLIC
3. Wait 2-3 minutes and refresh

### Problem: Website shows blank page
**Solution:**
1. Check browser console for errors (F12)
2. Make sure `base` path in `vite.config.js` matches your repo name
3. Try clearing browser cache

### Problem: "gh-pages" command not found
**Solution:** Run `npm install` again

### Problem: Git push fails
**Solution:**
1. Make sure you're logged into GitHub
2. Check your repository URL is correct
3. Try: `git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git`

---

## 📱 Testing Your Live Website

After deployment, test these:

1. **Desktop:** Open on your computer browser
2. **Mobile:** Open on your phone browser
3. **Share:** Send the link to friends/family
4. **Speed:** Check loading speed (should be fast!)

---

## 🎨 Updating Your Website Later

### If Using Netlify:
1. Make changes to your code
2. Run `npm run build`
3. Drag the new `dist` folder to Netlify again

### If Using GitHub Pages:
1. Make changes to your code
2. Run:
   ```bash
   git add .
   git commit -m "Updated content"
   git push
   ```
3. Wait 1-2 minutes - it auto-deploys!

---

## 💡 Pro Tips

1. **Bookmark your live URL** - Easy to share!
2. **Add to resume** - Include your portfolio link
3. **Update regularly** - Add new projects as you complete them
4. **Test on different devices** - Make sure it looks good everywhere

---

## 🆘 Need Help?

If you get stuck at any step:
1. Check the error message carefully
2. Make sure you followed each step exactly
3. Try the troubleshooting section above
4. Common issues are usually:
   - Wrong repository name
   - Forgot to make repo public
   - Didn't wait long enough for deployment

---

## 🎉 You're Done!

Your portfolio website is now live on the internet! Share it with the world! 🌍
