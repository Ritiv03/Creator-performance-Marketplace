# Backend foundation — Windows
Extract the archive into the existing project root (the directory containing frontend and backend). No existing homepage or Git files are replaced. Review files before running scripts.

From the project root in PowerShell:

```powershell
docker info
docker compose -f infrastructure/docker-compose.yml up -d --wait
docker compose -f infrastructure/docker-compose.yml ps
cd backend
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
```
The Windows launcher is a custom Maven bootstrap, not the official Maven Wrapper. It downloads Maven 3.9.11 and checks its SHA512 against the repository checksum. The shell launcher requires installed Maven. Internet access is required. The launcher uses a process-only PowerShell policy bypass for its local bootstrap script.

In another terminal:
```powershell
Invoke-RestMethod http://localhost:8080/api/v1/health
Invoke-RestMethod http://localhost:8080/actuator/health
```
Open http://localhost:8080/swagger-ui/index.html. Start the existing frontend using npm.cmd run dev from frontend and visit http://localhost:3000/backend-status. Click Check connection. Use localhost, not 127.0.0.1, for the frontend origin.

The API health route checks process connectivity; Actuator checks database and Redis too. Flyway creates platform_metadata on first startup. No authentication or business entities yet. Local-only default credentials and loopback bindings are for development, never production. If changing DB_PASSWORD, set it in the shell for both Compose and Java before initial database creation. Existing MySQL volumes retain their initial credentials.

Stop backend with Ctrl+C. From root: docker compose -f infrastructure/docker-compose.yml stop. Do not use down -v unless intentionally deleting local data.

If ports are occupied, inspect Get-NetTCPConnection -LocalPort 3306,6379,8080. If Docker is unreachable, start Docker Desktop. If Maven fails, check network and JAVA_HOME. Do not proceed to authentication until tests and both health checks pass.

Versions selected: Spring Boot 3.5.8, springdoc 2.8.14, Maven 3.9.11, Redis 7.4, MySQL 8.4. Dependency resolution and runtime tests were not possible in the generation environment.
