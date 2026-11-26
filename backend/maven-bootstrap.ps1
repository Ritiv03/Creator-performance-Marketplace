$ErrorActionPreference = 'Stop'
$dir = Join-Path $env:LOCALAPPDATA 'CreatorHub\maven'
$exe = Join-Path $dir 'apache-maven-3.9.11\bin\mvn.cmd'
if (!(Test-Path $exe)) {
  New-Item -ItemType Directory -Force $dir | Out-Null
  $url = 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.11/apache-maven-3.9.11-bin.zip'
  $zip = Join-Path $dir 'maven.zip'
  Invoke-WebRequest -UseBasicParsing $url -OutFile $zip
  $expected = (Invoke-WebRequest -UseBasicParsing ($url + '.sha512')).Content.Trim().Split(' ')[0]
  if ((Get-FileHash $zip -Algorithm SHA512).Hash -ne $expected) { throw 'Maven checksum mismatch' }
  Expand-Archive -Path $zip -DestinationPath $dir -Force
  Remove-Item $zip
}
