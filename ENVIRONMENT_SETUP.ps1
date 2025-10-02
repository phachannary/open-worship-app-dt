# Open Worship App - Environment Setup Script
# This script sets up the development environment for the Open Worship App

param(
    [switch]$SkipChecks,
    [switch]$InstallDependencies,
    [switch]$BuildOnly,
    [switch]$RunDev
)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   Open Worship App - Environment Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if command exists
function Test-Command($cmdname) {
    return [bool](Get-Command -Name $cmdname -ErrorAction SilentlyContinue)
}

# Function to check version
function Test-Version($command, $minVersion) {
    try {
        $version = & $command --version 2>$null
        if ($version -match '\d+\.\d+\.\d+') {
            $currentVersion = [version]($version -replace '[^\d\.]', '')
            $requiredVersion = [version]$minVersion
            return $currentVersion -ge $requiredVersion
        }
        return $false
    }
    catch {
        return $false
    }
}

# Environment checks
if (-not $SkipChecks) {
    Write-Host "Checking development environment..." -ForegroundColor Yellow
    
    # Check Node.js
    if (-not (Test-Command "node")) {
        Write-Host "❌ Node.js not found!" -ForegroundColor Red
        Write-Host "Please install Node.js v18.16.0 or higher from https://nodejs.org/" -ForegroundColor Red
        exit 1
    }
    
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion" -ForegroundColor Green
    
    # Check .NET
    if (-not (Test-Command "dotnet")) {
        Write-Host "❌ .NET 8.0 not found!" -ForegroundColor Red
        Write-Host "Installing .NET 8.0 SDK..." -ForegroundColor Yellow
        winget install Microsoft.DotNet.SDK.8 --source winget
        refreshenv
    }
    
    if (Test-Command "dotnet") {
        $dotnetVersion = dotnet --version
        Write-Host "✓ .NET $dotnetVersion" -ForegroundColor Green
    }
    
    # Check Git
    if (-not (Test-Command "git")) {
        Write-Host "❌ Git not found!" -ForegroundColor Red
        Write-Host "Please install Git from https://git-scm.com/" -ForegroundColor Red
        exit 1
    }
    
    $gitVersion = git --version
    Write-Host "✓ $gitVersion" -ForegroundColor Green
    
    # Check Git Bash
    if (-not (Test-Path "C:\Program Files\Git\bin\bash.exe")) {
        Write-Host "⚠️  Git Bash not found!" -ForegroundColor Yellow
        Write-Host "Some build scripts may not work properly." -ForegroundColor Yellow
    } else {
        Write-Host "✓ Git Bash available" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "Environment check completed!" -ForegroundColor Green
    Write-Host ""
}

# Install dependencies
if ($InstallDependencies -or -not (Test-Path "node_modules")) {
    Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
    npm install --ignore-scripts
    Write-Host "✓ Dependencies installed" -ForegroundColor Green
    Write-Host ""
}

# Build .NET components
if (-not (Test-Path "extra-work\bin-helper\dist") -or $BuildOnly) {
    Write-Host "Building .NET components..." -ForegroundColor Yellow
    if (Test-Path "C:\Program Files\Git\bin\bash.exe") {
        & "C:\Program Files\Git\bin\bash.exe" "extra-work/bin-helper/build.sh"
        Write-Host "✓ .NET build completed" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Skipping .NET build (Git Bash not available)" -ForegroundColor Yellow
    }
    Write-Host ""
}

# Run development server
if ($RunDev) {
    Write-Host "Starting development server..." -ForegroundColor Yellow
    Write-Host "The application will be available at: https://localhost:3000/" -ForegroundColor Cyan
    Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Cyan
    Write-Host ""
    npm run vite:dev
}

# Show available commands
if (-not $RunDev) {
    Write-Host "Available commands:" -ForegroundColor Cyan
    Write-Host "  npm run vite:dev    - Start web development server" -ForegroundColor White
    Write-Host "  npm run dev         - Start full Electron app" -ForegroundColor White
    Write-Host "  npm run build       - Build for production" -ForegroundColor White
    Write-Host "  npm run lint        - Run linting" -ForegroundColor White
    Write-Host ""
    Write-Host "To start development, run: npm run vite:dev" -ForegroundColor Green
} 