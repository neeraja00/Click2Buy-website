@echo off
echo ========================================================
echo   Starting Click2Buy Full Stack Platform
echo   - Backend Server: http://localhost:8000
echo   - Client Store:   http://localhost:5173
echo   - Admin Panel:    http://localhost:5174
echo ========================================================
cd /d "%~dp0"
npm run dev
pause
