@echo off
echo ====================================================
echo   Pushing EcoTrade Project to GitHub
echo   Target: https://github.com/nithin-rentala/plastic-recovery-system
echo ====================================================
echo.

:: Update remote to the new repository
git remote remove origin 2>nul
git remote add origin https://github.com/nithin-rentala/plastic-recovery-system.git

:: Stage all files
git add .

:: Commit (will skip if nothing new to commit)
git commit -m "Initial commit: EcoTrade - Full Stack MERN Plastic Recovery Platform"

:: Ensure we're on main branch
git branch -M main

:: Push to GitHub
git push -u origin main

echo.
echo ====================================================
echo SCRIPT HAS FINISHED RUNNING.
echo PLEASE SCROLL UP TO SEE IF THERE WERE ANY RED ERRORS.
echo.
echo If it says 'git push failed' or 'Authentication failed',
echo you need to log into GitHub!
echo ====================================================
pause
