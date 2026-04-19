@echo off
color 0A
echo ========================================================
echo    CoinPredict AI — Starting All Services
echo ========================================================
echo.

:: Start Backend
echo [1/2] Starting Backend (FastAPI)...
start cmd /k "C: && cd C:\Users\user\Desktop\CoinPredictAI_new\backend && C:\Users\user\Desktop\CoinPredictAI_new\backend\venv\Scripts\python.exe -m uvicorn main:app --reload"

:: Small delay
timeout /t 5 /nobreak >nul

:: Start Frontend
echo [2/2] Starting Frontend (Next.js)...
start cmd /k "C: && cd C:\Users\user\Desktop\CoinPredictAI_new\frontend && npm run dev"

echo.
echo ========================================================
echo    Both services starting!
echo    Frontend  ->  http://localhost:3000
echo    Backend   ->  http://localhost:8000
echo ========================================================
echo.
pause