@echo off
REM Lance le portfolio en local. Double-cliquer sur ce fichier, puis ouvrir http://localhost:3000
cd /d "%~dp0"
set "PATH=C:\Users\hp\tools\node;%PATH%"
if not exist node_modules call npm install
echo.
echo Site disponible sur http://localhost:3000  (admin : http://localhost:3000/keystatic)
echo Pour arreter : fermer cette fenetre ou Ctrl+C
echo.
start "" http://localhost:3000
call npm run dev
pause
