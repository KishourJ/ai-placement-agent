# start.ps1 - Starts both the FastAPI backend and React frontend
# Run this from the workspace root: .\start.ps1

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  AI Placement Agent - Starting Up..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Start FastAPI backend in a new PowerShell window
Write-Host "[1/2] Starting FastAPI backend on http://localhost:8000 ..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; .\venv\Scripts\python -m uvicorn server:app --reload --port 8000"

# Wait briefly to let the backend start
Start-Sleep -Seconds 2

# Start Vite React frontend in another new PowerShell window
Write-Host "[2/2] Starting React frontend on http://localhost:5173 ..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm run dev"

# Wait for Vite to spin up, then open the browser
Start-Sleep -Seconds 3
Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host "   Backend API : http://localhost:8000" -ForegroundColor White
Write-Host "   API Docs    : http://localhost:8000/docs" -ForegroundColor White
Write-Host "   Frontend    : http://localhost:5173" -ForegroundColor White
Write-Host ""

# Automatically open the app in the default browser
Start-Process "http://localhost:5173"

Write-Host "Opening http://localhost:5173 in your browser..." -ForegroundColor Cyan
Write-Host ""
