@echo off
echo ====================================================
echo   Pushing EcoTrade Project to GitHub
echo ====================================================
echo.
echo URL: https://github.com/nithin-rentala/ecotrade
echo.

git init
git add .
git commit -m "Initial commit: EcoTrade - Full Stack MERN Plastic Recovery Platform"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/nithin-rentala/ecotrade.git

echo.
echo Pushing to GitHub...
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
