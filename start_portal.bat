@echo off
title ADCETProject Hub - Intranet & Web Server
cd /d "%~dp0"
echo ================================================================
echo       ADCETProject Hub - Centralized Intranet Server
echo ================================================================
echo Starting Node.js server with live dynamic synchronization...
start "" "http://localhost:8000/dashboard.html"
node server.js
pause
