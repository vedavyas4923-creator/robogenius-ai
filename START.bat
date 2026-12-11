@echo off
setlocal
title ROBOGENIUS AI - Launcher
cd /d "%~dp0"

echo.
echo  ==========================================
echo          ROBOGENIUS AI - STARTUP
echo  ==========================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or is not on PATH.
  echo.
  echo Install the Node.js LTS version from:
  echo https://nodejs.org/
  echo.
  echo After installation, close and reopen this window,
  echo then double-click START.bat again.
  pause
  exit /b 1
)

for /f "tokens=1" %%v in ('node -p "process.versions.node"') do set NODE_VERSION=%%v
echo Node.js version: %NODE_VERSION%
echo.

if not exist ".env" (
  if exist ".env.example" (
    copy ".env.example" ".env" >nul
    echo Created .env from .env.example.
    echo.
    echo JARVIS AI needs an API key to answer questions.
    echo The website can open without one, but AI chat will not work yet.
    echo Add your provider key to the .env file when you have one.
    echo.
    start "" notepad.exe "%CD%\.env"
    echo Close Notepad when you have finished editing .env.
    pause
  ) else (
    echo [ERROR] .env.example is missing.
    pause
    exit /b 1
  )
)

if not exist "node_modules" (
  echo Installing project dependencies. This may take a few minutes...
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] Dependency installation failed.
    echo Check your internet connection and try START.bat again.
    pause
    exit /b 1
  )
)

echo.
echo Starting the ROBOGENIUS AI website and backend...
echo The browser will open at http://localhost:5173
echo Keep this window open while using the website.
echo Press Ctrl+C in this window to stop the website.
echo.

start "" cmd /c "timeout /t 5 /nobreak >nul & start http://localhost:5173"
call npm run dev

echo.
echo ROBOGENIUS AI has stopped.
pause
