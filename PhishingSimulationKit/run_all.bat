@echo off
taskkill /IM ngrok.exe /F >nul 2>&1

:: STEP 1: Start ngrok
echo [*] --- STEP 1: Starting ngrok on port 8080 ---
set NGROK_EXE="C:\ProgramData\chocolatey\lib\ngrok\tools\ngrok.exe"
start "" cmd /k %NGROK_EXE% http 8080
timeout /t 6

:: STEP 2: Compile all Java files
echo [*] --- STEP 2: Compiling Java project ---
if not exist bin mkdir bin
javac -cp "lib/jakarta.mail-1.6.7.jar;lib/jakarta.activation-1.2.2.jar" -d bin src\*.java

if %errorlevel% neq 0 (
    echo [❌] Compilation failed.
    pause
    exit /b
) else (
    echo [✅] Compilation successful.
)

:: STEP 3: Start PhishingTracker in new terminal
echo [*] --- STEP 3: Launching Tracker ---
start "" cmd /k "java -cp bin;lib/jakarta.mail-1.6.7.jar;lib/jakarta.activation-1.2.2.jar PhishingTracker"
timeout /t 3

:: STEP 4: Ask user if they want to add a new email
set /p ADD_EMAIL=Do you want to add a new email before sending? (Y/N): 
if /i "%ADD_EMAIL%"=="Y" (
    java -cp bin EmailManager
)

:: STEP 5: Send emails using PhishingSimulator
echo [*] --- STEP 4: Sending phishing emails ---
java -cp bin;lib/jakarta.mail-1.6.7.jar;lib/jakarta.activation-1.2.2.jar PhishingSimulator

echo [✅] All steps completed successfully!
pause
