@echo off
title VivuPlan - Web Lo Trinh Du Lich Thong Minh
cd /d "%~dp0"
echo ========================================================
echo        DANG KHOI DONG VIVUPLAN
echo ========================================================
echo.
start "VivuPlan Backend API" "%~dp0start_backend.bat"
start "VivuPlan Web Server" "%~dp0start_web.bat"
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:8080/index.html"
echo Da mo web va khoi dong backend.
echo Giu mo hai cua so VivuPlan Backend API va VivuPlan Web Server.
echo Neu can dung ung dung, dong hai cua so nay.
pause
