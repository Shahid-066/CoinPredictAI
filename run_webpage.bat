@echo off
color 0A
echo ========================================================
echo Starting Premium Scrollytelling Experience
echo ========================================================
echo.

cd frontend

if not exist out\ (
    echo [INFO] Static build not found. Running Next.js build...
    call npm run build
) else (
    echo [INFO] Static build found.
)

echo.
echo [SUCCESS] Serving your local webpage!
echo Open your browser and go to the link shown below:
echo.

call npx serve@latest out
pause
