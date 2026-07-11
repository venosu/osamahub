@echo off
REM ===== OsamaHub deploy: build, commit, push to main (Render auto-deploys) =====
setlocal

cd /d "%~dp0"

echo.
echo === Building site ===
call npm run build
if errorlevel 1 (
  echo.
  echo Build failed - not pushing.
  pause
  exit /b 1
)

echo.
set "MSG=%*"
if "%MSG%"=="" set /p "MSG=Commit message: "
if "%MSG%"=="" set "MSG=Update site"

echo.
echo === Committing and pushing ===
git add -A
git commit -m "%MSG%"
if errorlevel 1 (
  echo Nothing to commit ^(or commit failed^).
)

git push origin main
if errorlevel 1 (
  echo.
  echo Push failed.
  pause
  exit /b 1
)

echo.
echo === Done. Render will redeploy shortly. ===
pause
