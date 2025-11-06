@echo off
REM Auravixia Therapy 2 - New Database Setup Script (Windows)
REM This script helps you set up the new Supabase database

echo.
echo ========================================
echo  Auravixia Therapy 2 - Database Setup
echo ========================================
echo.

REM Check if Supabase CLI is installed
where supabase >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] Supabase CLI not found
    echo Installing Supabase CLI...
    call npm install -g supabase
    if %ERRORLEVEL% EQU 0 (
        echo [SUCCESS] Supabase CLI installed successfully
    ) else (
        echo [ERROR] Failed to install Supabase CLI
        echo Please install manually: npm install -g supabase
        pause
        exit /b 1
    )
)

echo.
echo Step 1: Get your API keys
echo ----------------------------
echo 1. Go to: https://itdqbxvaiwspdbbooqpu.supabase.co
echo 2. Navigate to Settings -^> API
echo 3. Copy your 'anon public' key
echo.
set /p ANON_KEY="Enter your anon public key: "

if "%ANON_KEY%"=="" (
    echo [ERROR] Anon key is required
    pause
    exit /b 1
)

echo.
echo Step 2: Updating configuration files...
echo -------------------------------------------

REM Update .env file
if exist ".env" (
    powershell -Command "(Get-Content .env) -replace 'VITE_SUPABASE_PUBLISHABLE_KEY=.*', 'VITE_SUPABASE_PUBLISHABLE_KEY=\"%ANON_KEY%\"' | Set-Content .env"
    echo [SUCCESS] Updated .env file
) else (
    echo [ERROR] .env file not found
    pause
    exit /b 1
)

REM Update client.ts file
if exist "src\integrations\supabase\client.ts" (
    powershell -Command "(Get-Content src\integrations\supabase\client.ts) -replace 'const SUPABASE_PUBLISHABLE_KEY = .*', 'const SUPABASE_PUBLISHABLE_KEY = \"%ANON_KEY%\";' | Set-Content src\integrations\supabase\client.ts"
    echo [SUCCESS] Updated client.ts file
) else (
    echo [ERROR] client.ts file not found
    pause
    exit /b 1
)

echo.
echo Step 3: Linking to Supabase project...
echo ------------------------------------------
call supabase link --project-ref itdqbxvaiwspdbbooqpu

if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Successfully linked to Supabase project
) else (
    echo [ERROR] Failed to link to Supabase project
    echo You may need to login first: supabase login
    pause
    exit /b 1
)

echo.
echo Step 4: Running database migrations...
echo -------------------------------------------
call supabase db push

if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Database migrations completed
) else (
    echo [WARNING] Migration failed or already applied
    echo You can manually run migrations from the Supabase SQL Editor
)

echo.
echo Step 5: Initializing default sound therapy tracks...
echo --------------------------------------------------------

REM Create temporary SQL file
echo INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds, file_url) VALUES > %TEMP%\init_data.sql
echo ('binaural_beats', 'Deep Focus Binaural Beats', 'Enhance concentration and mental clarity', 1800, '/audio/brainwave-genius-wave.mp3'), >> %TEMP%\init_data.sql
echo ('brainwave', 'Genius Wave Activation', 'Activate your superbrain potential', 1800, '/audio/brainwave-genius-wave.mp3'), >> %TEMP%\init_data.sql
echo ('brainwave', 'Headache Relief Frequency', 'Natural pain relief through brainwave entrainment', 1200, '/audio/brainwave-headache-relief.mp3'), >> %TEMP%\init_data.sql
echo ('guided_imagery_music', 'Peaceful Journey', 'Guided visualization with therapeutic music', 1800, '/audio/guided-imagery.mp3'), >> %TEMP%\init_data.sql
echo ('guided_meditation', 'Mindful Relaxation', 'Deep meditation for stress relief', 1800, '/audio/guided-meditation.mp3'), >> %TEMP%\init_data.sql
echo ('mantra', 'Sacred Mantras', 'Traditional healing mantras', 1800, '/audio/guided-meditation.mp3'), >> %TEMP%\init_data.sql
echo ('rhythm_stabilizer', 'Rhythmic Balance', 'Stabilizing rhythmic patterns', 1800, '/audio/guided-meditation.mp3'), >> %TEMP%\init_data.sql
echo ('solfeggio', '528Hz Love Frequency', 'Ancient healing frequency for transformation', 1800, '/audio/solfeggio-frequencies.mp3'), >> %TEMP%\init_data.sql
echo ('sound_bath', 'Crystal Bowl Sound Bath', 'Immersive healing sound experience', 1800, '/audio/sound-bath.mp3') >> %TEMP%\init_data.sql
echo ON CONFLICT DO NOTHING; >> %TEMP%\init_data.sql

call supabase db execute --file %TEMP%\init_data.sql

if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] Default data initialized
) else (
    echo [WARNING] Could not initialize default data
    echo You can manually run the SQL from DATABASE_MIGRATION_GUIDE.md
)

echo.
echo Step 6: Deploying Edge Functions...
echo ---------------------------------------

REM Deploy phobia assessment function
echo Deploying phobia-assessment function...
call supabase functions deploy phobia-assessment
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] phobia-assessment deployed
) else (
    echo [WARNING] phobia-assessment deployment failed
)

REM Deploy generate report function
echo Deploying generate-report function...
call supabase functions deploy generate-report
if %ERRORLEVEL% EQU 0 (
    echo [SUCCESS] generate-report deployed
) else (
    echo [WARNING] generate-report deployment failed
)

REM Ask for Gemini API key
echo.
set /p HAS_GEMINI="Do you have a Gemini API key for skin analysis? (y/n): "

if /i "%HAS_GEMINI%"=="y" (
    set /p GEMINI_KEY="Enter your Gemini API key: "
    if not "!GEMINI_KEY!"=="" (
        call supabase secrets set GEMINI_API_KEY="!GEMINI_KEY!"
        echo Deploying skin-analysis function...
        call supabase functions deploy skin-analysis
        if %ERRORLEVEL% EQU 0 (
            echo [SUCCESS] skin-analysis deployed
        ) else (
            echo [WARNING] skin-analysis deployment failed
        )
    )
) else (
    echo [WARNING] Skipping skin-analysis deployment
    echo You can deploy it later with: supabase functions deploy skin-analysis
)

echo.
echo ==================
echo  Setup Complete!
echo ==================
echo.
echo Next steps:
echo 1. Install dependencies: npm install
echo 2. Start development server: npm run dev
echo 3. Visit http://localhost:8080
echo 4. Create a test account and try the features
echo.
echo For detailed information, see DATABASE_MIGRATION_GUIDE.md
echo.
echo [SUCCESS] Your new database is ready to use!
echo.
pause
