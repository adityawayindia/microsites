@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 (
 echo Install Node.js 22.13 or newer and try again.
 pause
 exit /b 1
)
if not exist "model.gguf" goto setup
if not exist "runtime\llama-server.exe" goto setup
:launch
node -e "require('sharp');require.resolve('pdfjs-dist/legacy/build/pdf.mjs');require.resolve('word-extractor');require.resolve('tesseract.js');require.resolve('@tesseract.js-data/eng')" 2>nul
if errorlevel 1 (
 echo Installing local PDF, Word and image OCR readers...
 call npm ci --ignore-scripts --no-audit --no-fund
 if errorlevel 1 (
  pause
  exit /b 1
 )
)
powershell.exe -NoProfile -Command "try { $r=Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:4278/' -TimeoutSec 2; if($r.Content.Contains('Local AI extraction')){exit 0} }catch{}; exit 1"
if not errorlevel 1 (
 start "" "http://127.0.0.1:4278/"
 exit /b 0
)
echo Keep this window open while using local AI. Press Ctrl+C to stop.
start "" "http://127.0.0.1:4278/"
node server.mjs
if errorlevel 1 pause
exit /b
:setup
echo Qwen2.5-1.5B-Instruct and the Windows CPU runtime require a one-time download of about 1.15 GB.
choice /M "Download and verify these files"
if errorlevel 1 if not errorlevel 2 (
 powershell.exe -NoProfile -File "%~dp0setup.ps1"
 if errorlevel 1 (
  pause
  exit /b 1
 )
 goto launch
)

