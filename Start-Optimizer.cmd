@echo off
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
 echo Install Node.js LTS from https://nodejs.org/ and then start this file again.
 pause
 exit /b 1
)
node.exe local.mjs
if errorlevel 1 pause
