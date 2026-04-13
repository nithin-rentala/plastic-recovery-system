@echo off
echo ====================================================
echo   EcoTrade GitHub Push Automation Script
echo ====================================================
echo.
echo This script will help you push the entire project to your GitHub account (nithin-rentala).
echo Make sure you have created an empty repository on GitHub first!
echo.

set /p REPO_URL="Enter your new GitHub Repository URL (e.g., https://github.com/nithin-rentala/ecotrade): "

if "%REPO_URL%"=="" (
    echo ❌ Error: Repository URL cannot be empty.
    pause
    exit /b
)

echo.
echo ➔ Initializing Git repository...
git init

echo ➔ Adding all project files...
git add .

echo ➔ Committing files...
git commit -m "Initial commit: full-stack EcoTrade platform"

echo ➔ Setting main branch...
git branch -M main

echo ➔ Adding remote origin...
git remote remove origin 2>nul
git remote add origin "%REPO_URL%"

echo.
echo ➔ Pushing to GitHub...
git push -u origin main

echo.
echo ====================================================
if %ERRORLEVEL% EQU 0 (
    echo ✅ Successfully pushed the project to GitHub!
) else (
    echo ❌ An error occurred while pushing to GitHub. 
    echo Please ensure you are logged into Git/GitHub on your computer.
)
echo ====================================================
pause
