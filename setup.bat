@echo off
REM Website Cloner Extension - Setup Script (Batch)
REM This script downloads and sets up required libraries

echo.
echo ========================================
echo Website Cloner Extension - Setup Script
echo ========================================
echo.

REM Get current directory
set "SCRIPT_DIR=%CD%"
set "LIBS_DIR=%SCRIPT_DIR%\libs"
set "ICONS_DIR=%SCRIPT_DIR%\icons"

echo Script Directory: %SCRIPT_DIR%
echo.

REM Create libs directory if it doesn't exist
if not exist "%LIBS_DIR%" (
    echo Creating libs directory...
    mkdir "%LIBS_DIR%"
)

REM Create icons directory if it doesn't exist
if not exist "%ICONS_DIR%" (
    echo Creating icons directory...
    mkdir "%ICONS_DIR%"
)

echo.
echo Downloading JSZip library...
echo This may take a moment...
powershell -Command "Invoke-WebRequest -Uri 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js' -OutFile '%LIBS_DIR%\jszip.min.js'" 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] JSZip downloaded successfully
) else (
    echo [ERROR] Failed to download JSZip
    echo Please manually download from:
    echo https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js
)

echo.
echo Downloading FileSaver library...
powershell -Command "Invoke-WebRequest -Uri 'https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js' -OutFile '%LIBS_DIR%\filesaver.min.js'" 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] FileSaver downloaded successfully
) else (
    echo [ERROR] Failed to download FileSaver
    echo Please manually download from:
    echo https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js
)

echo.
echo ========================================
echo Setup completed!
echo ========================================
echo.
echo Next steps:
echo 1. Open Chrome and go to chrome://extensions/
echo 2. Enable 'Developer mode' ^(top-right corner^)
echo 3. Click 'Load unpacked'
echo 4. Select the website-cloner folder
echo 5. The extension is ready to use!
echo.
echo For more information, see README.md
echo.
pause

