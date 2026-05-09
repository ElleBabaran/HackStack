@echo off
echo ===================================================
echo Clearing Temporary Files to free up space...
echo ===================================================

echo Deleting Temp files...
del /q /f /s %TEMP%\* >nul 2>&1

echo Deleting NPM Cache...
del /q /f /s %LOCALAPPDATA%\npm-cache\* >nul 2>&1
rmdir /q /s %LOCALAPPDATA%\npm-cache\ >nul 2>&1

echo.
echo ===================================================
echo Installing HackStack Dependencies...
echo ===================================================
set "PATH=C:\Program Files\nodejs;%PATH%"
call npm install --legacy-peer-deps

echo.
echo ===================================================
echo Starting HackStack MVP...
echo ===================================================
call npm run dev
pause
