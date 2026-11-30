# ⚡ Quick Deployment Reference

## One-Command Deployment Setup

```bash
# After creating empty repo on GitHub (https://github.com/new)
# Named: nes-donkey-king3 (Public, blank)

# Add remote
git remote add origin https://github.com/wayzha/nes-donkey-king3.git

# Push to GitHub
git push -u origin main
```

## GitHub Pages Configuration

**Repository Settings → Pages:**
- Source: Deploy from a branch
- Branch: main
- Folder: /dist
- Save

**Wait 2-3 minutes**, then visit:
```
https://wayzha.github.io/nes-donkey-king3/
```

## What Gets Deployed

The `/dist` folder contains:
- `main.js` - Compiled game (22.64 KB)
- `index.html` - Game page

**Total deployed: ~25 KB** ✨

## Automatic Updates

After initial setup, every push to `main` automatically:
1. ✅ Runs GitHub Actions
2. ✅ Compiles TypeScript
3. ✅ Deploys to GitHub Pages
4. ✅ Game updates within 2 minutes

## CI/CD Status

GitHub Actions workflow handles:
- Install dependencies (bun)
- Compile TypeScript → JavaScript
- Build game bundle
- Deploy to Pages

See: `.github/workflows/deploy.yml`

## Play the Game

Once deployed:
```
https://wayzha.github.io/nes-donkey-king3/
```

Share this URL to let others play your game! 🎮

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Push fails | Verify SSH key or use HTTPS + Personal Access Token |
| Pages not updating | Check "Actions" tab for build logs |
| Game won't load | Ensure `/dist` folder has files, check console (F12) |
| Want changes live | Edit src/, commit, push - auto-deploys in 2 min |

## First-Time Setup Checklist

- [ ] Create repo at github.com/new
- [ ] Clone or add remote
- [ ] Push main branch
- [ ] Enable Pages in Settings
- [ ] Wait 2 minutes
- [ ] Visit https://wayzha.github.io/nes-donkey-king3/
- [ ] 🎉 Game is live!
