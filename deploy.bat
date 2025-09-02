@echo off
SETLOCAL

:: --- CONFIGURE HERE ---
SET "USERNAME=mikey-g-type"
SET "REPO=m-life-services"
SET "BRANCH=main"
:: -----------------------

echo Deploying GitHub Pages for %REPO%...

:: Navigate to project folder (optional if script runs here)
:: cd /d C:\path\to\your\project

:: Initialize git if needed
git init

:: Add all changes
git add .

:: Commit changes
git commit -m "Deploy site %DATE% %TIME%" >nul 2>&1

:: Add remote (replace if already exists)
git remote remove origin >nul 2>&1
git remote add origin https://github.com/%USERNAME%/%REPO%.git

:: Push to GitHub
git branch -M %BRANCH%
git push -u origin %BRANCH%

:: Print the GitHub Pages URL
echo.
echo Your GitHub Pages URL should be:
echo https://%USERNAME%.github.io/%REPO%/
echo.
pause
ENDLOCAL
