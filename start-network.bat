@echo off
echo Starting Love Life Analyzer on port 8000...
echo.
echo Local access: http://localhost:8000
echo.
echo Finding your network IP...
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do (
    for /f "tokens=1" %%b in ("%%a") do (
        set localIP=%%b
        echo Network access: http://%%b:8000
        echo.
        echo Share this URL with devices on same network: http://%%b:8000
        echo.
        goto :start
    )
)

:start
echo Starting server...
npm run dev
pause
