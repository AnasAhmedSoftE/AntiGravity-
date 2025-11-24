# PowerShell Script to Update .env file for PostgreSQL

$envPath = ".\.env"
$line1 = 'DATABASE_URL="postgresql://postgres:postgres@localhost:5432/wedding_db?schema=public"'
$line2 = "PORT=3001"
$line3 = 'JWT_SECRET="supersecretkey"'
$newContent = $line1 + "`r`n" + $line2 + "`r`n" + $line3

Write-Host "Updating .env file..." -ForegroundColor Yellow
$newContent | Out-File -FilePath $envPath -Encoding UTF8 -NoNewline
Write-Host "Success! .env file updated" -ForegroundColor Green
Write-Host ""
Write-Host "New DATABASE_URL: postgresql://postgres:postgres@localhost:5432/wedding_db?schema=public" -ForegroundColor Cyan
