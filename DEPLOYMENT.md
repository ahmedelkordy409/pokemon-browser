# 🚀 Deployment Guide

## Option 1: Deploy to Vercel (Recommended)

### Method A: Using Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy the project:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

### Method B: Using Vercel Dashboard

1. Push your code to GitHub (see instructions below)
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and configure build settings
6. Click "Deploy"

## Option 2: Deploy to Netlify

### Using Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Login to Netlify:
```bash
netlify login
```

3. Deploy:
```bash
netlify deploy --prod
```

### Using Netlify Dashboard

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

## Option 3: Deploy to Cloudflare Pages

1. Push your code to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
3. Navigate to "Pages"
4. Click "Create a project"
5. Connect to GitHub and select your repository
6. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
7. Click "Save and Deploy"

## Creating a GitHub Repository

If you haven't pushed to GitHub yet:

```bash
# Create a new repository on GitHub (via web interface)
# Then add the remote and push:

git remote add origin https://github.com/YOUR_USERNAME/pokemon-browser.git
git branch -M main
git push -u origin main
```

Or using GitHub CLI (if installed):

```bash
gh repo create pokemon-browser --public --source=. --remote=origin
git push -u origin master
```

## Build Configuration

The project uses Vite with the following build settings:

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`
- **Node Version**: 18.x or higher (recommended 20.x+)

## Environment Variables

This project doesn't require any environment variables as it uses the public PokéAPI.

## Post-Deployment

After deployment, test the following:

- [ ] Pagination view works correctly
- [ ] Infinite scroll view loads more Pokémon
- [ ] Detail pages display correctly
- [ ] Navigation between views works
- [ ] Responsive design works on mobile/tablet
- [ ] Error states and retry functionality work
- [ ] Images load correctly

## Troubleshooting

### Build Fails

- Ensure Node.js version is 18.x or higher
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check build locally: `npm run build`

### Images Not Loading

- Check if the deployment platform allows external image requests
- PokéAPI uses HTTPS, ensure your deployment is also HTTPS

### Routing Issues

- Ensure the platform is configured for SPA (Single Page Application)
- Add a `_redirects` file for Netlify or `vercel.json` for Vercel if needed

## Success!

Once deployed, you'll have:
- 🔗 A live preview URL
- 🔗 A GitHub repository URL

Share both links as part of your submission!
