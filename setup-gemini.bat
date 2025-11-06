@echo off
echo ========================================
echo Gemini AI Skin Analysis - Setup Script
echo ========================================
echo.

echo This script will help you configure Gemini AI for skin analysis.
echo.

echo Step 1: Get your Gemini API Key
echo --------------------------------
echo 1. Visit: https://makersuite.google.com/app/apikey
echo 2. Sign in with your Google account
echo 3. Click "Create API Key"
echo 4. Copy the API key (starts with AIza...)
echo.

set /p GEMINI_KEY="Enter your Gemini API Key: "

if "%GEMINI_KEY%"=="" (
    echo.
    echo ERROR: No API key provided!
    echo Please run the script again and enter your API key.
    pause
    exit /b 1
)

echo.
echo Step 2: Configure Supabase
echo ---------------------------
echo.

echo Checking if Supabase CLI is installed...
where supabase >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo WARNING: Supabase CLI is not installed!
    echo.
    echo Please install it first:
    echo   npm install -g supabase
    echo.
    echo Then run this script again.
    pause
    exit /b 1
)

echo Supabase CLI found!
echo.

echo Logging in to Supabase...
supabase login

echo.
echo Linking to your project...
supabase link --project-ref itdqbxvaiwspdbbooqpu

echo.
echo Setting Gemini API key as secret...
supabase secrets set GEMINI_API_KEY=%GEMINI_KEY%

echo.
echo Deploying skin-analysis function...
supabase functions deploy skin-analysis

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Your Gemini AI skin analysis is now configured!
echo.
echo Next steps:
echo 1. Start your app: npm run dev
echo 2. Navigate to Light Therapy / Skin Analysis
echo 3. Upload an image and click "Analyze Skin"
echo.
echo For detailed documentation, see: GEMINI_SETUP_GUIDE.md
echo.

pause
