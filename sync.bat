@echo off
setlocal
echo.
echo =======================================================
echo Starting Git synchronization process...
echo =======================================================
echo.

REM Determine branch name
if "%1"=="" (
    set BRANCH_NAME=master
) else (
    set BRANCH_NAME=%1
)
echo Using branch: %BRANCH_NAME%
echo.

REM Check if 'origin' and 'github' remotes exist
git remote | findstr /i "origin" >nul || (
    echo Error: 'origin' remote is not set.
    pause
    exit /b 1
)
git remote | findstr /i "github" >nul || (
    echo Error: 'github' remote is not set.
    pause
    exit /b 1
)

REM Optional: Print current repo name
for /f %%i in ('git rev-parse --show-toplevel') do set REPO_NAME=%%~nxi
echo Working in repository: %REPO_NAME%
echo.

REM Pull with rebase
echo Pulling from 'origin' branch %BRANCH_NAME% with --rebase...
git pull origin %BRANCH_NAME% --rebase
if %errorlevel% neq 0 (
    echo.
    echo Error during git pull --rebase.
    pause
    exit /b 1
)

REM Push to github
echo.
echo Pushing branch %BRANCH_NAME% to 'github'...
git push github %BRANCH_NAME%
if %errorlevel% neq 0 (
    echo.
    echo Error pushing to GitHub.
    pause
    exit /b 1
)

REM Push to origin
echo.
echo Pushing branch %BRANCH_NAME% to 'origin'...
git push origin %BRANCH_NAME%
if %errorlevel% neq 0 (
    echo.
    echo Error pushing to origin.
    pause
    exit /b 1
)

echo.
echo =======================================================
echo All Git operations completed successfully!
echo =======================================================
echo.

pause
endlocal
exit /b
