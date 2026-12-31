@echo off
rem Doble clic para armar el calendario: junta lo que hay en la carpeta "dias" (ver README.md)
chcp 65001 >nul
cd /d "%~dp0"
rem Buscar Node: primero en el PATH y, si esta ventana no lo ve, en las carpetas donde lo deja el instalador
set "NODE="
where node >nul 2>nul && set "NODE=node"
if not defined NODE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE=%LOCALAPPDATA%\Programs\nodejs\node.exe"

rem Guardar en ESC el caracter de escape, que es con lo que se pintan los textos de esta ventana
for /f %%e in ('echo prompt $E^| cmd') do set "ESC=%%e"

rem Armar el calendario, o explicar qué hacer si de verdad no está Node
if not defined NODE (
    echo.
    echo  %ESC%[91m── FALTA NODE.JS ───────────────────────────────────────────%ESC%[0m
    echo.
    echo    %ESC%[91m( X ^)  No encuentro Node.js, el programa que arma el calendario.%ESC%[0m
    echo.
    echo    1^) Bajalo de %ESC%[97mhttps://nodejs.org%ESC%[0m e instalalo.
    echo    2^) Volvé a hacer doble clic en armar.bat.
    echo.
    echo    %ESC%[90mSi ya lo tenés instalado, reiniciá la compu y probá de nuevo.%ESC%[0m
    echo.
) else (
    "%NODE%" herramienta\armar.js
)

rem Dejar la ventana abierta hasta que termines de leer
echo    %ESC%[90mCuando termines de leer, apretá cualquier tecla para cerrar la ventana.%ESC%[0m
pause >nul
