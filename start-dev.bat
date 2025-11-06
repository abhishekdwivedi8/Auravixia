@echo off
echo ========================================
echo Auravixia Therapy 2 - Development Server
echo ========================================
echo.

REM Kill any process using port 8081
echo Checking for processes on port 8081...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8081') do (
    echo Killing process %%a on port 8081...
    taskkill /F /PID %%a >nul 2>&1
)

echo.
echo Starting development server on http://localhost:8081
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npm run dev
