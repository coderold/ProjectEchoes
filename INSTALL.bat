@echo off
echo ========================================
echo Echoes of Bathala - Installation Script
echo ========================================
echo.

echo Cleaning up old files...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
if exist package-lock.json del /q package-lock.json

echo.
echo Installing dependencies...
echo This may take 2-3 minutes...
echo.

call npm install

if %errorlevel% neq 0 (
    echo.
    echo Installation failed! Trying alternative method...
    echo.
    call npm install --force
)

echo.
echo ========================================
echo Installation complete!
echo ========================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo.
pause
