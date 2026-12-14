# Windows setup
Extract the ZIP to your Developer directory. Open PowerShell in the extracted project root (not system32).

```powershell
npm.cmd -v
git status
cd frontend
npm.cmd install
npm.cmd run dev
```
Open http://localhost:3000. Stop with Ctrl+C. Then run `npm.cmd run lint`, `npm.cmd run typecheck` and `npm.cmd run build`.
If port 3000 is occupied, use the URL printed by Next.js. npm.cmd avoids PowerShell script execution policy issues. Internet is required for the initial install. Keep the generated package-lock.json and commit it. No lockfile is supplied because the package registry was unreachable in the creation environment; build and browser checks are pending locally.

From the project root, `git add .` and `git commit -m "chore: initialize creator marketplace frontend"` will save changes after installation. Configure your own Git identity if needed. A local Git repository is included; no remote is configured.
