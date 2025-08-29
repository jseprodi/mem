# Life Memorial Development Server Script
# This script starts the Next.js development server

Write-Host "Starting Life Memorial development server..." -ForegroundColor Green

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Dependencies not installed. Running setup first..." -ForegroundColor Yellow
    .\scripts\Setup-Dev.ps1
}

# Start the development server
Write-Host "`nStarting development server..." -ForegroundColor Cyan
Write-Host "The website will be available at: http://localhost:3000" -ForegroundColor Green
Write-Host "Default password: memorial2024" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray

npm run dev
