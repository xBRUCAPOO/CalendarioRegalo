@echo off
rem Doble clic para armar el calendario: junta lo que hay en la carpeta "dias" (ver README.md)
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
    echo Falta Node.js: instalalo desde https://nodejs.org y volve a probar.
) else (
    node herramienta\armar.js
)
echo.
pause
