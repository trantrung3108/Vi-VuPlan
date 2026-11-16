@echo off
cd /d "%~dp0"
set PYTHONPATH=backend
set PY=python
if exist "venv\Scripts\python.exe" set PY=venv\Scripts\python

start "Backend API 5001" cmd /k "%PY% backend\api.py"
start "AI Server 8000" cmd /k "%PY% -m uvicorn app:app --app-dir backend --host 0.0.0.0 --port 8000 --reload"