Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# Starta Vite 
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm --prefix frontend run dev"

# Starta backend parallellt
.venv\Scripts\Activate.ps1
Set-Location backend
$env:PYTHONPATH = "src;src\susearch"
python -m susearch