#!/bin/bash

echo "🚀 Revis 2015 Website Setup Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp .env.example .env.local
    echo "✅ Created .env.local - Please edit it with your credentials"
    echo ""
    echo "⚠️  You need to configure the following in .env.local:"
    echo "   - STRIPE_SECRET_KEY"
    echo "   - NEXT_PUBLIC_STRIPE_PUBLIC_KEY"
    echo "   - SMTP credentials"
    echo "   - Stripe Price IDs"
    echo ""
else
    echo "✅ .env.local already exists"
    echo ""
fi

# Check if git is initialized
if [ ! -d .git ]; then
    echo "🔧 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: Revis 2015 website"
    echo "✅ Git repository initialized"
    echo ""
    echo "📝 Next steps for GitHub:"
    echo "   1. Create a new repository on GitHub.com"
    echo "   2. Run: git remote add origin YOUR_REPO_URL"
    echo "   3. Run: git push -u origin main"
    echo ""
else
    echo "✅ Git repository already initialized"
    echo ""
fi

echo "🎉 Setup complete!"
echo ""
echo "To run the development server:"
echo "   npm run dev"
echo ""
echo "To deploy to Vercel:"
echo "   1. Install Vercel CLI: npm i -g vercel"
echo "   2. Run: vercel"
echo "   3. Follow the prompts"
echo ""
echo "For detailed instructions, see:"
echo "   - README.md (English)"
echo "   - SETUP_BG.md (Bulgarian)"
echo ""
