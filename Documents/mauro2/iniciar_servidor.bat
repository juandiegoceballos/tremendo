@echo off
echo ===================================
echo Sistema de Gestion de Membresias
echo ===================================
echo.

cd backend

echo Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no esta instalado
    echo.
    echo Por favor instala Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js detectado correctamente
echo.

echo Verificando dependencias...
if not exist "node_modules\" (
    echo Instalando dependencias...
    call npm install
    echo.
)

echo Iniciando servidor...
echo.
echo Servidor corriendo en: http://localhost:8080
echo Frontend disponible en: http://localhost:8080/modulos/modulo1.html
echo.
echo Presiona Ctrl+C para detener el servidor
echo.

node server.js

pause
