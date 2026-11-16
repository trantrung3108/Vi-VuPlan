@echo off
title VivuPlan - Backend API (Port 5001)
cd /d "%~dp0"
echo ========================================================
echo        DANG KHOI DONG BACKEND API VIVUPLAN (CONG 5001)
echo ========================================================
echo.
if exist "venv\Scripts\python.exe" (
    venv\Scripts\python backend\api.py
) else (
    python backend\api.py
)
pause
