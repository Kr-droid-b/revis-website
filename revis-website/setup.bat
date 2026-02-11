@echo off
echo ====================================
echo  Revis 2015 Website Setup Script
echo ====================================
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

:: Install dependencies
echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo [OK] Dependencies installed successfully
echo.

:: Create .env.local if it doesn't exist
if not exist .env.local (
    echo Creating .env.local file...
    copy .env.example .env.local
    echo [OK] Created .env.local
    echo.
    echo [WARNING] You need to configure the following in .env.local:
    echo    - STRIPE_SECRET_KEY
    echo    - NEXT_PUBLIC_STRIPE_PUBLIC_KEY
    echo    - SMTP credentials
    echo    - Stripe Price IDs
    echo.
) else (
    echo [OK] .env.local already exists
    echo.
)

:: Check if git is initialized
if not exist .git (
    echo Initializing Git repository...
    git init
    git add .
    git commit -m "Initial commit: Revis 2015 website"
    echo [OK] Git repository initialized
    echo.
    echo Next steps for GitHub:
    echo    1. Create a new repository on GitHub.com
    echo    2. Run: git remote add origin YOUR_REPO_URL
    echo    3. Run: git push -u origin main
    echo.
) else (
    echo [OK] Git repository already initialized
    echo.
)

echo ====================================
echo  Setup Complete!
echo ====================================
echo.
echo To run the development server:
echo    npm run dev
echo.
echo To deploy to Vercel:
echo    1. Install Vercel CLI: npm i -g vercel
echo    2. Run: vercel
echo    3. Follow the prompts
echo.
echo For detailed instructions, see:
echo    - README.md (English)
echo    - SETUP_BG.md (Bulgarian)
echo.
pause
