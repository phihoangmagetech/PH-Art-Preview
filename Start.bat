@echo off
rem Pixel Hoppers - Art Preview: starts the local server (server.ps1) and opens the preview in the browser.
rem Close the window that opens to stop it.
rem Opened from inside a .zip, Windows copies only this file to a temp folder: server.ps1 is not next to it.
echo %~dp0 | find /i ".zip" >nul && goto zipped
if not exist "%~dp0server.ps1" goto zipped
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
goto :eof

:zipped
echo.
echo   Tool dang duoc mo tu BEN TRONG file .zip nen khong chay duoc.
echo.
echo   Cach sua:
echo     1. Dong cua so nay.
echo     2. Chuot phai vao file PH-Art-Preview.zip, chon "Extract All..." (Giai nen).
echo     3. Vao thu muc vua giai nen, nhay dup Start.bat.
echo.
echo   File mau / model phai sua trong thu muc da giai nen, khong sua trong file zip.
echo.
pause
