# Life Memorial Website Development Setup Script
# This script sets up the development environment for the Next.js memorial website

Write-Host "Setting up Life Memorial development environment..." -ForegroundColor Green

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "npm is not available. Please ensure Node.js is properly installed." -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to install dependencies. Please check the error messages above." -ForegroundColor Red
    exit 1
}

Write-Host "Dependencies installed successfully!" -ForegroundColor Green

# Create .env.local file if it doesn't exist
if (-not (Test-Path ".env.local")) {
    Write-Host "Creating .env.local file..." -ForegroundColor Yellow
    @"
# Environment variables for Life Memorial
NEXT_PUBLIC_APP_NAME=Life Memorial
NEXT_PUBLIC_APP_DESCRIPTION=A digital memorial celebrating life, memories, and connections
"@ | Out-File -FilePath ".env.local" -Encoding UTF8
    Write-Host ".env.local file created!" -ForegroundColor Green
}

# Create photos directory for sample images
if (-not (Test-Path "public/photos")) {
    Write-Host "Creating photos directory..." -ForegroundColor Yellow
    New-Item -ItemType Directory -Path "public/photos" -Force | Out-Null
    Write-Host "Photos directory created at public/photos/" -ForegroundColor Green
}

Write-Host "`nSetup complete! You can now run the development server:" -ForegroundColor Green
Write-Host "  npm run dev" -ForegroundColor Cyan
Write-Host "`nThe website will be available at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Default password: memorial2024" -ForegroundColor Yellow
Write-Host "`nHappy developing!" -ForegroundColor Green
