@echo off
title Sree Sai Telesystems - Website Server
cd /d "%~dp0"
echo Starting Sree Sai Telesystems Local Server on http://localhost:8080 ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
