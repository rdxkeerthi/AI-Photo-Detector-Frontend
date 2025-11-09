# AI Photo Detector - Setup Script for Windows
# Run this script in PowerShell to set up and deploy the website

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "AI Photo Detector - Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Check if Firebase CLI is installed
Write-Host "Checking Firebase CLI installation..." -ForegroundColor Yellow
try {
    $firebaseVersion = firebase --version
    Write-Host "✓ Firebase CLI is installed: $firebaseVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Firebase CLI is not installed!" -ForegroundColor Yellow
    Write-Host "Installing Firebase CLI..." -ForegroundColor Yellow
    npm install -g firebase-tools
    Write-Host "✓ Firebase CLI installed successfully!" -ForegroundColor Green
}

Write-Host ""

# Firebase Login
Write-Host "Logging into Firebase..." -ForegroundColor Yellow
Write-Host "A browser window will open. Please login with your Google account." -ForegroundColor Cyan
firebase login

Write-Host ""

# Deploy Firestore Rules
Write-Host "Deploying Firestore security rules..." -ForegroundColor Yellow
firebase deploy --only firestore:rules

Write-Host ""

# Deploy Storage Rules
Write-Host "Deploying Storage security rules..." -ForegroundColor Yellow
firebase deploy --only storage:rules

Write-Host ""

# Deploy Website
Write-Host "Deploying website to Firebase Hosting..." -ForegroundColor Yellow
firebase deploy --only hosting

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "✓ Deployment Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your website is now live at:" -ForegroundColor Cyan
Write-Host "https://ai-photo-detector.web.app" -ForegroundColor White
Write-Host "https://ai-photo-detector.firebaseapp.com" -ForegroundColor White
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Go to Firebase Console: https://console.firebase.google.com/" -ForegroundColor White
Write-Host "2. Enable Firestore Database (if not already enabled)" -ForegroundColor White
Write-Host "3. Enable Storage (if not already enabled)" -ForegroundColor White
Write-Host "4. Enable Authentication > Email/Password" -ForegroundColor White
Write-Host "5. Create an admin user in Authentication > Users" -ForegroundColor White
Write-Host ""
Write-Host "For detailed instructions, see DEPLOYMENT_GUIDE.md" -ForegroundColor Cyan
Write-Host ""
