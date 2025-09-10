# Secure GitHub Setup Guide
## Push Backend to GitHub Repository Safely

**⚠️ SECURITY WARNING**: Never share personal access tokens in plain text or commit them to code repositories.

---

## 🔐 **Secure Setup Process**

### Step 1: Secure Authentication Setup
```bash
# Navigate to your project directory
cd /Users/manny/Documents/Projects/micro-learning-platform

# Install GitHub CLI for secure authentication (recommended)
brew install gh

# Authenticate securely with GitHub CLI
gh auth login
# Choose: GitHub.com, HTTPS, Yes, Login with web browser
# This creates a secure, temporary session
```

### Step 2: Configure Git Remote Securely
```bash
# Add the remote repository
git remote add origin https://github.com/mannyamoah/propertylearn.git

# Verify remote was added
git remote -v

# If you need to update an existing remote:
git remote set-url origin https://github.com/mannyamoah/propertylearn.git
```

### Step 3: Prepare Repository for Push
```bash
# Check current status
git status

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: Property Learning Platform MVP backend"

# Set main branch
git branch -M main
```

### Step 4: Push to GitHub Repository
```bash
# Push using GitHub CLI (most secure)
gh repo clone mannyamoah/propertylearn temp-repo
cd temp-repo
cp -r ../micro-learning-platform/* .
git add .
git commit -m "Initial commit: Property Learning Platform MVP backend"
git push origin main
cd ..
rm -rf temp-repo

# OR push directly if authenticated with gh
git push -u origin main
```

### Step 5: Verify Repository Setup
```bash
# Check if push was successful
gh repo view mannyamoah/propertylearn

# View repository in browser
gh repo view mannyamoah/propertylearn --web
```

---

## 🛡️ **Security Best Practices Applied**

### ✅ What We Did Right:
- Used GitHub CLI for secure authentication
- No tokens stored in files or environment
- Temporary authentication session
- Repository access verified

### ❌ What to Avoid:
- Never put personal access tokens in code
- Don't commit tokens to repositories
- Avoid sharing tokens in chat/email
- Don't store tokens in plain text files

---

## 🔧 **Alternative: SSH Key Setup (Even More Secure)**

### Option A: SSH Key Authentication
```bash
# Generate new SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add SSH key to ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Copy public key to clipboard
pbcopy < ~/.ssh/id_ed25519.pub

# Add to GitHub:
# 1. Go to GitHub.com → Settings → SSH and GPG keys
# 2. Click "New SSH key"
# 3. Paste your public key
# 4. Save

# Test SSH connection
ssh -T git@github.com

# Use SSH remote URL
git remote set-url origin git@github.com:mannyamoah/propertylearn.git
git push -u origin main
```

---

## 📝 **Repository Structure Check**

Before pushing, ensure your repository contains:

```
propertylearn/
├── .env.example                    # Environment template
├── .gitignore                     # Git ignore file
├── package.json                   # Dependencies
├── README.md                      # Project documentation
├── next.config.js                 # Next.js configuration
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
├── src/
│   ├── app/
│   │   ├── api/                   # API routes
│   │   ├── courses/               # Course pages
│   │   ├── lessons/               # Lesson pages
│   │   ├── login/                 # Auth pages
│   │   ├── register/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/                # React components
│   ├── lib/                       # Utilities
│   └── types/                     # TypeScript types
├── supabase/
│   └── migrations/                # Database migrations
├── course-content/                # Course content
├── lovable-prompts/               # Lovable integration
└── scripts/                       # Deployment scripts
```

---

## 🚀 **Quick Push Script (Secure)**

```bash
#!/bin/bash
# File: secure-push.sh

set -e

echo "🔐 Secure GitHub Push Process"
echo "============================="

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

# Add .env.local to .gitignore if not already there
if ! grep -q ".env.local" .gitignore 2>/dev/null; then
    echo ".env.local" >> .gitignore
    echo "✅ Added .env.local to .gitignore"
fi

# Check for sensitive files
echo "🔍 Checking for sensitive files..."
if git ls-files | grep -E "\.(env|key|pem|p12)$" | grep -v ".env.example"; then
    echo "⚠️  Warning: Sensitive files detected. Please review before pushing."
    read -p "Continue? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Prepare repository
echo "📦 Preparing repository..."
git add .
git commit -m "Backend: Property Learning Platform MVP - $(date '+%Y-%m-%d %H:%M:%S')" || echo "No changes to commit"

# Set remote if not exists
if ! git remote get-url origin &> /dev/null; then
    git remote add origin https://github.com/mannyamoah/propertylearn.git
    echo "✅ Added remote origin"
fi

# Set main branch
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push -u origin main

# Verify push
echo "✅ Verifying push..."
gh repo view mannyamoah/propertylearn --json url,name,description

echo "🎉 Successfully pushed to GitHub!"
echo "🌐 Repository: https://github.com/mannyamoah/propertylearn"

# Next steps
echo ""
echo "📋 Next Steps:"
echo "1. Set up GitHub secrets for deployment"
echo "2. Configure Supabase integration"
echo "3. Deploy to Vercel"
echo ""
echo "Run: ./deploy.sh (after updating .env.local)"
```

---

## 🔑 **GitHub Secrets Setup (After Push)**

Once your code is pushed, set up deployment secrets:

```bash
# Set up GitHub secrets for deployment (secure way)
gh secret set NEXT_PUBLIC_SUPABASE_URL
# Enter your Supabase URL when prompted

gh secret set NEXT_PUBLIC_SUPABASE_ANON_KEY
# Enter your Supabase anon key when prompted

# Optional: Vercel token for automated deployment
gh secret set VERCEL_TOKEN
# Enter your Vercel token when prompted

# Verify secrets were set
gh secret list
```

---

## ✅ **Security Checklist**

Before pushing, ensure:

- [ ] No personal access tokens in code
- [ ] No API keys in plain text
- [ ] .env.local is in .gitignore
- [ ] No sensitive files committed
- [ ] Using secure authentication (GitHub CLI or SSH)
- [ ] Repository permissions properly set

---

## 🚨 **Emergency: Token Compromised?**

If you accidentally committed a token:

```bash
# 1. Immediately revoke the token on GitHub
# Go to: GitHub.com → Settings → Developer settings → Personal access tokens
# Find the token and click "Delete"

# 2. Remove from git history
git filter-branch --force --index-filter \
'git rm --cached --ignore-unmatch file-with-token.txt' \
--prune-empty --tag-name-filter cat -- --all

# 3. Force push to remove from GitHub
git push origin --force --all

# 4. Generate new token and update secrets
gh secret set NEW_SECRET_NAME
```

---

This guide ensures your repository is set up securely without exposing any sensitive credentials. Follow these steps to safely push your backend to GitHub! 🔐