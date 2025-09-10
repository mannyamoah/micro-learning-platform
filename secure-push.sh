#!/bin/bash
# Secure GitHub Push Script
set -e

echo "🔐 Secure GitHub Push Process"
echo "============================="

# Check if GitHub CLI is available
if ! command -v gh &> /dev/null; then
    echo "📦 Installing GitHub CLI..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install gh
    else
        echo "❌ Please install GitHub CLI manually: https://cli.github.com/"
        exit 1
    fi
fi

# Check if GitHub CLI is authenticated
if ! gh auth status &> /dev/null; then
    echo "🔑 Please authenticate with GitHub CLI..."
    gh auth login
fi

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Not in project root directory"
    exit 1
fi

# Ensure .gitignore exists and has necessary entries
echo "📝 Updating .gitignore..."
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Next.js
/.next/
/out/

# Production
/build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Local env files
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Vercel
.vercel

# Supabase
supabase/.temp
supabase/.env

# IDE
.vscode/
.idea/

# Security
*.key
*.pem
*.p12
.secrets/

# Logs
logs
*.log
EOF

# Check for sensitive files that shouldn't be committed
echo "🔍 Checking for sensitive files..."
SENSITIVE_FILES=$(git ls-files | grep -E "\.(env|key|pem|p12)$" | grep -v ".env.example" || true)
if [ ! -z "$SENSITIVE_FILES" ]; then
    echo "⚠️  Warning: Sensitive files detected:"
    echo "$SENSITIVE_FILES"
    echo "These files will be removed from tracking..."
    
    # Remove sensitive files from git tracking
    echo "$SENSITIVE_FILES" | xargs git rm --cached
    
    read -p "Continue with push? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Prepare repository
echo "📦 Preparing repository..."
git add .

# Check if there are changes to commit
if git diff --staged --quiet; then
    echo "📝 No changes to commit"
else
    git commit -m "Backend: Property Learning Platform MVP - $(date '+%Y-%m-%d %H:%M:%S')"
    echo "✅ Changes committed"
fi

# Set remote if not exists
if ! git remote get-url origin &> /dev/null; then
    git remote add origin https://github.com/mannyamoah/propertylearn.git
    echo "✅ Added remote origin"
else
    # Update remote URL to ensure it's correct
    git remote set-url origin https://github.com/mannyamoah/propertylearn.git
    echo "✅ Updated remote origin"
fi

# Set main branch
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub..."
if git push -u origin main; then
    echo "✅ Successfully pushed to GitHub!"
else
    echo "❌ Push failed. Trying to handle conflicts..."
    
    # If there are conflicts, try to pull and merge
    if git pull origin main --allow-unrelated-histories; then
        echo "🔄 Merged remote changes, pushing again..."
        git push -u origin main
    else
        echo "❌ Unable to resolve conflicts automatically"
        echo "Please resolve conflicts manually and run: git push -u origin main"
        exit 1
    fi
fi

# Verify push
echo "✅ Verifying repository..."
if gh repo view mannyamoah/propertylearn --json url,name,description > /dev/null 2>&1; then
    gh repo view mannyamoah/propertylearn --json url,name,description
    echo "🎉 Repository verified successfully!"
else
    echo "⚠️  Repository exists but may need permissions check"
fi

echo ""
echo "🌐 Repository URL: https://github.com/mannyamoah/propertylearn"
echo ""
echo "📋 Next Steps:"
echo "1. ✅ Code pushed to GitHub"
echo "2. 🔑 Set up GitHub secrets for deployment"
echo "3. 🗄️ Configure Supabase integration"
echo "4. 🚀 Deploy to Vercel"
echo ""
echo "Ready for next phase: Supabase setup and deployment!"
echo ""
echo "Run next:"
echo "  ./scripts/deploy-database.sh (after setting up Supabase)"
echo "  ./deploy.sh (for full deployment)"