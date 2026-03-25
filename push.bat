@echo off
cd /d C:\Users\ASUS\tracker-2
echo.
echo === PUSHING TRACKER-2 UPDATES ===
echo.
git add .
git commit -m "update %date% %time%"
git push
echo.
echo === DONE! Changes live in ~60 seconds ===
echo.
pause
