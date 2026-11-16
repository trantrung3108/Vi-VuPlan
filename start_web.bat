@echo off
title VivuPlan - Web Server (Port 8080)
cd /d "%~dp0"
if exist "venv\Scripts\python.exe" (
    venv\Scripts\python.exe -m http.server 8080 --bind 127.0.0.1
) else (
    python -m http.server 8080 --bind 127.0.0.1
)
