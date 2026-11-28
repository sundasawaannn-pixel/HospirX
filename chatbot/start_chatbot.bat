@echo off
echo ========================================
echo Starting MediSphere Chatbot Service
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Python installation...
python --version
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    pause
    exit /b 1
)

echo.
echo Installing/Checking dependencies...
pip install -r requirements.txt

echo.
echo ========================================
echo Starting Chatbot API Server...
echo ========================================
echo Server will run on http://localhost:5001
echo Press Ctrl+C to stop the server
echo.

python app.py

pause
