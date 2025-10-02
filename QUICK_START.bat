@echo off
echo ========================================
echo    Open Worship App - Quick Start
echo ========================================
echo.

REM Check if we're in the correct directory
if not exist "package.json" (
    echo ERROR: package.json not found!
    echo Please run this script from the project root directory.
    echo.
    pause
    exit /b 1
)

echo Checking environment...
echo.

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js v18.16.0 or higher.
    echo.
    pause
    exit /b 1
) else (
    echo ✓ Node.js found
)

REM Check .NET
dotnet --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: .NET 8.0 not found!
    echo Please install .NET 8.0 SDK.
    echo.
    pause
    exit /b 1
) else (
    echo ✓ .NET found
)

REM Check Git Bash
if not exist "C:\Program Files\Git\bin\bash.exe" (
    echo WARNING: Git Bash not found!
    echo Some build scripts may not work properly.
    echo.
) else (
    echo ✓ Git Bash found
)

echo.
echo Environment check completed!
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing npm dependencies...
    npm install --ignore-scripts
    echo.
)

REM Check if build files exist
if not exist "extra-work\bin-helper\dist" (
    echo Building .NET components...
    "C:\Program Files\Git\bin\bash.exe" "extra-work/bin-helper/build.sh"
    echo.
)

echo Starting development server...
echo.
echo The application will be available at:
echo https://localhost:3000/
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the development server
npm run vite:dev

pause 