@echo off
chcp 65001 >nul
cd /d "%~dp0"
"%~dp0node.exe" uninstaller.mjs %*
echo.
pause
