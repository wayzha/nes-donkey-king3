#!/bin/bash
# GitHub Deployment Script
# This script automates the GitHub push and Pages setup

set -e

echo "╔════════════════════════════════════════════════╗"
echo "║   Donkey Kong Web Game - GitHub Deployment    ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Check if username is provided
if [ -z "$1" ]; then
    echo "❌ Error: GitHub username not provided"
    echo "Usage: ./deploy.sh <github-username>"
    echo "Example: ./deploy.sh wayzha"
    exit 1
fi

USERNAME=$1
REPO_NAME="nes-donkey-king3"
REPO_URL="https://github.com/$USERNAME/$REPO_NAME.git"

echo "👤 GitHub Username: $USERNAME"
echo "📦 Repository: $REPO_NAME"
echo "🔗 Repository URL: $REPO_URL"
echo ""

# Check git is configured
echo "✓ Checking git configuration..."
if ! git config user.email > /dev/null; then
    echo "❌ Git user.email not configured"
    echo "Run: git config --global user.email 'your-email@example.com'"
    exit 1
fi

if ! git config user.name > /dev/null; then
    echo "❌ Git user.name not configured"
    echo "Run: git config --global user.name 'Your Name'"
    exit 1
fi

echo "✓ Git is configured"
echo ""

# Check if remote already exists
if git remote get-url origin > /dev/null 2>&1; then
    echo "⚠️  Remote 'origin' already exists"
    read -p "Remove and reconfigure? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
        echo "✓ Removed existing remote"
    else
        echo "Skipping remote setup"
        exit 1
    fi
fi

# Add remote
echo "Adding remote origin..."
git remote add origin "$REPO_URL"
echo "✓ Remote added"
echo ""

# Push to GitHub
echo "Pushing to GitHub..."
git push -u origin main
echo "✓ Code pushed successfully"
echo ""

echo "╔════════════════════════════════════════════════╗"
echo "║          Manual GitHub Pages Setup            ║"
echo "╚════════════════════════════════════════════════╝"
echo ""
echo "⚠️  Next: Enable GitHub Pages manually"
echo ""
echo "1. Go to: https://github.com/$USERNAME/$REPO_NAME"
echo "2. Settings → Pages"
echo "3. Source: Deploy from a branch"
echo "4. Branch: main"
echo "5. Folder: /dist"
echo "6. Click Save"
echo ""
echo "⏳ Wait 2-3 minutes, then visit:"
echo "🌐 https://$USERNAME.github.io/$REPO_NAME/"
echo ""
echo "✨ Your game will be live!"
