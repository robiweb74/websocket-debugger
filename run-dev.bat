@echo off
echo Starting WebSocket Debugger...
echo.
echo This will start both the backend (Rust) and frontend (Next.js)
echo Backend: ws://localhost:8080/ws
echo Frontend: http://localhost:3000
echo.
echo Press Ctrl+C to stop both services
echo.

npm run dev
