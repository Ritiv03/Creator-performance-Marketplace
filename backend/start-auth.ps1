$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not $env:JWT_SECRET) {
    $path = Join-Path $PSScriptRoot '.jwt-secret.local'
    if (-not (Test-Path $path)) {
        $bytes = New-Object byte[] 32
        $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
        try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
        [IO.File]::WriteAllText($path, [Convert]::ToBase64String($bytes))
    }
    $env:JWT_SECRET = (Get-Content $path -Raw).Trim()
}
& .\mvnw.cmd spring-boot:run
exit $LASTEXITCODE
