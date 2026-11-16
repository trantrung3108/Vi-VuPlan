@echo off
title VivuPlan - AI Server (FastAPI Port 8000)
cd /d "%~dp0"
echo ========================================================
echo        DANG KHOI DONG AI SERVER VIVUPLAN (CONG 8000)
echo ========================================================
echo.
set PYTHONPATH=backend
if exist "venv\Scripts\python.exe" (
    venv\Scripts\python -m uvicorn app:app --app-dir backend --host 0.0.0.0 --port 8000 --reload
) else (
    python -m uvicorn app:app --app-dir backend --host 0.0.0.0 --port 8000 --reload
)
pause
