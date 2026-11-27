@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js chua duoc cai dat. Tai tai https://nodejs.org
  pause
  exit /b
)
if not exist node_modules (
  echo Dang cai dat lan dau, vui long doi...
  call npm install --no-audit --no-fund
)
start "" http://localhost:3000/cua-hang
call npm run dev
pause
