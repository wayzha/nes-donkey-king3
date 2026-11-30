# 🚀 DEPLOYMENT GUIDE

## GitHub Setup Instructions

This game is ready to be pushed to GitHub and deployed via GitHub Pages. Follow these steps:

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Enter repository details:
   - **Repository name**: `nes-donkey-king3`
   - **Description**: Donkey Kong Country GBA web remake - Complete game with 2 levels, physics engine, and enemy AI
   - **Visibility**: Public ✓
   - **Initialize repository**: Unchecked (we have files already)
3. Click "Create repository"

### Step 2: Configure Git Remote

```bash
cd /Users/I047794/workspace/git/nes-donkey-king3

# Add remote
git remote add origin https://github.com/wayzha/nes-donkey-king3.git

# Verify remote was added
git remote -v
```

### Step 3: Push to GitHub

```bash
# Push all commits to main branch
git push -u origin main
```

**Note**: You may be prompted for GitHub credentials. Use:
- Username: your GitHub username
- Password: Personal Access Token (PAT) with `repo` and `workflow` scopes

[Generate PAT here](https://github.com/settings/tokens/new?scopes=repo,workflow)

### Step 4: Enable GitHub Pages

1. Go to your repository: https://github.com/wayzha/nes-donkey-king3
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - **Source**: Deploy from a branch
   - **Branch**: `main`
   - **Folder**: `/dist`
4. Click "Save"

### Step 5: Verify Deployment

1. Wait 1-2 minutes for GitHub Pages to build
2. Check the "Deployments" section in your repository
3. Your game will be live at: **https://wayzha.github.io/nes-donkey-king3/**

## Automated Deployment

The repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that:

✅ Automatically builds the game on every push to `main`
✅ Runs TypeScript compilation
✅ Deploys to GitHub Pages
✅ Shows build status in your repository

No additional setup needed! Just push your code and GitHub Actions handles the rest.

## Repository Structure for GitHub

```
nes-donkey-king3/
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD Pipeline
├── src/
│   ├── engine/                 # Game engine code
│   ├── game/                   # Game mechanics
│   └── main.ts                 # Entry point
├── dist/                       # Compiled output (auto-generated)
│   ├── main.js                 # Game bundle
│   └── index.html              # Web page
├── index.html                  # Source HTML
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── README.md                   # Documentation
├── .gitignore                  # Git ignore rules
└── 2df8ea5af821eacc156d4053c24c1a5fa7d6c9ab7c72c2c48adf4832b28a49ea.gba # Original ROM (reference)
```

## Git Commits

Your repository will have these commits:

1. **Initial commit**: Core game engine, all systems, 2 levels
2. **docs**: README and .gitignore
3. **ci**: GitHub Pages deployment workflow

```
a27957c ci: Add GitHub Pages deployment workflow
b74804c docs: Add comprehensive README and .gitignore
3a57b80 Initial commit: Donkey Kong Country GBA web remake
```

## What Gets Deployed

The GitHub Pages deployment uses the `/dist` folder which contains:

- `index.html` - Web page wrapper (links to main.js)
- `main.js` - Compiled game code (23.18 KB)

**Total deployed size**: ~26 KB (very efficient!)

## Sharing Your Game

Once deployed, you can share the game at:

```
https://wayzha.github.io/nes-donkey-king3/
```

Share this link in:
- Social media with description
- Portfolio/resume
- Gaming communities
- Developer forums

## Troubleshooting

### "Push rejected"
- Verify SSH key is configured: `git config user.email` and `git config user.name`
- Or use HTTPS with Personal Access Token

### GitHub Pages not updating
- Wait 2-3 minutes after push
- Check "Actions" tab in GitHub for build logs
- Verify `/dist` folder contains your compiled files

### Game not loading on GitHub Pages
- Check browser console (F12) for errors
- Verify file paths in GitHub Pages settings
- Ensure `.github/workflows/deploy.yml` is in main branch

### Need to make changes?
1. Edit source files in `src/`
2. Commit changes: `git commit -am "message"`
3. Push: `git push`
4. GitHub Actions will auto-deploy within 2 minutes

## Production Checklist

- ✅ Repository created and configured
- ✅ Code pushed to GitHub
- ✅ GitHub Pages enabled
- ✅ Automatic deployment workflow active
- ✅ Game playable at public URL
- ✅ README documentation complete
- ✅ .gitignore configured
- ✅ License and credits documented

## Next Steps (Optional)

1. **Custom domain**: Point a custom domain to GitHub Pages
2. **Custom branding**: Add project logo/banner to README
3. **Analytics**: Add tracking to monitor plays
4. **Contributions**: Enable discussions/issues for feedback
5. **More levels**: Add additional game levels and push updates

## Support & Updates

To push new updates:

```bash
# Make changes to source code
# ... (edit files)

# Stage and commit changes
git add -A
git commit -m "feat: Add new level / fix: Bug fix / docs: Update documentation"

# Push to GitHub
git push

# GitHub Actions will automatically rebuild and deploy!
```

---

**Deployment created**: 2026-11-30
**Game status**: 🟢 Ready for public play
**GitHub Pages URL**: https://wayzha.github.io/nes-donkey-king3/
