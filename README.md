# Arnav Patel - Portfolio Website

A stunning 3D portfolio website showcasing Arnav Patel's skills, projects, education, and personal information.

## Features

- 🎨 **3D Background Effects** - Interactive Three.js powered 3D starfield background
- ✨ **Modern UI/UX** - Beautiful, responsive design with smooth animations
- 🚀 **Smooth Scrolling** - Seamless navigation between sections
- 📱 **Fully Responsive** - Works perfectly on all devices
- 🎯 **Interactive Elements** - Hover effects and 3D card animations

## Technologies Used

- **React** - UI framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Animation library
- **Vite** - Build tool
- **CSS3** - Styling with modern features

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Hero section with introduction
│   ├── Skills.jsx        # Skills showcase
│   ├── Projects.jsx      # Projects display
│   ├── Education.jsx     # Education timeline
│   ├── About.jsx         # About me section
│   └── Navigation.jsx    # Navigation bar
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## Sections

1. **Hero** - Introduction and main call-to-action
2. **Skills** - Technical skills with animated cards
3. **Projects** - Showcase of major projects
4. **Education** - Academic journey timeline
5. **About** - Personal traits and interests

## Customization

You can easily customize the content by editing the respective component files:
- Personal information: `src/components/Hero.jsx`
- Skills: `src/components/Skills.jsx`
- Projects: `src/components/Projects.jsx`
- Education: `src/components/Education.jsx`
- About: `src/components/About.jsx`

## Deployment

### Quick Deploy Options

**Option 1: GitHub Pages (Free)**
```bash
npm install
npm run deploy
```
Then enable GitHub Pages in repository settings.

**Option 2: Netlify (Easiest)**
1. Run `npm run build`
2. Drag the `dist` folder to [Netlify.com](https://netlify.com)
3. Done! Your site is live.

**Option 3: Vercel**
```bash
npm install -g vercel
vercel
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## Live Website

🌐 **Your portfolio will be available at:**
- GitHub Pages: `https://YOUR_USERNAME.github.io/REPO_NAME/`
- Netlify: `https://YOUR_PROJECT.netlify.app`
- Vercel: `https://YOUR_PROJECT.vercel.app`

## License

This project is open source and available for personal use.
