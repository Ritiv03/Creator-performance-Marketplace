@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0maven-bootstrap.ps1"
if errorlevel 1 exit /b 1
call "%LOCALAPPDATA%\CreatorHub\maven\apache-maven-3.9.11\bin\mvn.cmd" %*
exit /b %errorlevel%
