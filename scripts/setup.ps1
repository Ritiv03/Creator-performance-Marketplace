$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
docker compose -p creatorhub -f infrastructure/docker-compose.yml up -d --wait
if ($LASTEXITCODE -ne 0) { throw 'Docker startup failed' }
Set-Location backend
& .\mvnw.cmd clean test
if ($LASTEXITCODE -ne 0) { throw 'Maven tests failed' }
Write-Host 'Start backend with backend/start-auth.ps1 in a separate terminal.'
