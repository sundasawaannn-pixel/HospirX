# MediSphere - Start All Servers
Write-Host "Starting MediSphere..." -ForegroundColor Cyan

$root = Get-Location

# Start Backend
Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit -Command cd '$root\backend'; npm run dev"

Start-Sleep 2

# Start Frontend  
Write-Host "Starting Frontend..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit -Command cd '$root\frontend'; npm run dev"

Start-Sleep 2

# Start Dashboard
Write-Host "Starting Dashboard..." -ForegroundColor Magenta
Start-Process powershell -ArgumentList "-NoExit -Command cd '$root\dashboard'; npm run dev"

Write-Host ""
Write-Host "All servers started!" -ForegroundColor Green
Write-Host "Backend:   http://localhost:5000" -ForegroundColor Gray
Write-Host "Frontend:  http://localhost:5173" -ForegroundColor Gray
Write-Host "Dashboard: http://localhost:5174" -ForegroundColor Gray
