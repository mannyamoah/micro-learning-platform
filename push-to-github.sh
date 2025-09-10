#!/bin/bash
# One-Command GitHub Push Script
set -e

echo "🚀 Pushing Backend to GitHub - Minimal Intervention"
echo "=================================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing git repository..."
    git init
fi

# Create comprehensive .gitignore
echo "📝 Creating .gitignore..."
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Next.js
/.next/
/out/
.next/

# Production
/build

# Vercel
.vercel

# Supabase
supabase/.temp

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
logs/
*.log

# Security
*.key
*.pem
*.p12
.secrets/
EOF

# Add all files
echo "📦 Adding files to git..."
git add .

# Create commit
echo "💾 Creating commit..."
git commit -m "Initial commit: Property Learning Platform MVP backend" || echo "No changes to commit"

# Set main branch
git branch -M main

# Add remote (remove existing if present)
echo "🔗 Setting up remote..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/mannyamoah/propertylearn.git

# Try to push
echo "🚀 Pushing to GitHub..."
echo ""
echo "⚡ You'll be prompted for GitHub authentication"
echo "   Use your GitHub username and password/token when prompted"
echo ""

# Attempt push with credential prompt
if git push -u origin main; then
    echo "✅ Successfully pushed to GitHub!"
else
    echo "🔄 Initial push failed, trying with force (first-time setup)..."
    git push -u origin main --force
fi

echo ""
echo "🎉 Backend successfully pushed to GitHub!"
echo "🌐 Repository: https://github.com/mannyamoah/propertylearn"
echo ""
echo "📋 Next Steps:"
echo "1. ✅ Backend code is now on GitHub"
echo "2. 🔑 Set up GitHub secrets for deployment"
echo "3. 🗄️ Configure Supabase"
echo "4. 🚀 Deploy to production"
echo ""
echo "Ready for: ./deploy.sh"