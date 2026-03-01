@echo off
REM Salvage Corner - Manual Deployment Script (Windows)
REM This script updates inventory data from MongoDB and deploys to Railway

echo ================================================
echo   Salvage Corner Deployment Script
echo ================================================

REM Step 1: Export fresh data from MongoDB
echo.
echo Step 1: Exporting data from MongoDB...
echo ----------------------------------------
cd ..\salvageCorner-crawler

REM Run export scripts
echo Exporting featured cars...
python export_sample_data.py
if %errorlevel% neq 0 (
    echo [ERROR] Failed to export featured cars
    pause
    exit /b 1
)
echo [SUCCESS] Featured cars exported

echo.
echo Exporting full inventory...
python export_all_inventory.py
if %errorlevel% neq 0 (
    echo [ERROR] Failed to export inventory
    pause
    exit /b 1
)
echo [SUCCESS] Full inventory exported

REM Step 2: Go back to web directory
cd ..\salvagecorner-web

REM Step 3: Build the Next.js app
echo.
echo Step 2: Building Next.js application...
echo ----------------------------------------
call npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Build failed
    pause
    exit /b 1
)
echo [SUCCESS] Build completed

REM Step 4: Deploy to Railway
echo.
echo Step 3: Deploying to Railway...
echo ----------------------------------------
echo Make sure you're logged in to Railway CLI (railway login)
echo Press any key to continue or Ctrl+C to cancel...
pause > nul

railway up
if %errorlevel% neq 0 (
    echo [ERROR] Deployment failed
    pause
    exit /b 1
)

echo.
echo ================================================
echo [SUCCESS] Deployment complete!
echo Your website has been updated with the latest inventory data!
echo Your website should be live at your Railway URL shortly.
echo ================================================
pause