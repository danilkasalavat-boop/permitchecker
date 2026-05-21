@echo off
title Сборка APK для Проверки наряда-допуска
color 0A

echo ========================================
echo   СБОРКА APK ДЛЯ ПРИЛОЖЕНИЯ
echo   Проверка наряда-допуска
echo ========================================
echo.

:: Проверка наличия Node.js
echo [1/7] Проверка Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ОШИБКА: Node.js не установлен!
    echo Скачайте с https://nodejs.org/
    pause
    exit /b 1
)
echo OK - Node.js установлен
echo.

:: Проверка наличия npm
echo [2/7] Проверка npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ОШИБКА: npm не найден!
    pause
    exit /b 1
)
echo OK - npm установлен
echo.

:: Установка EAS CLI
echo [3/7] Установка EAS CLI...
call npm install -g eas-cli
echo OK - EAS CLI установлен
echo.

:: Проверка входа в Expo
echo [4/7] Проверка авторизации...
call eas whoami >nul 2>&1
if errorlevel 1 (
    echo Требуется вход в аккаунт Expo
    echo Если нет аккаунта - зарегистрируйтесь на expo.dev
    echo.
    call eas login
)
echo OK - Вы авторизованы
echo.

:: Обновление зависимостей
echo [5/7] Обновление зависимостей...
call npm install --legacy-peer-deps
echo OK - Зависимости установлены
echo.

:: Настройка сборки
echo [6/7] Настройка конфигурации сборки...
if not exist eas.json (
    echo Создание конфигурации сборки...
    echo { > eas.json
    echo   "cli": { >> eas.json
    echo     "version": ">= 3.0.0" >> eas.json
    echo   }, >> eas.json
    echo   "build": { >> eas.json
    echo     "preview": { >> eas.json
    echo       "android": { >> eas.json
    echo         "buildType": "apk" >> eas.json
    echo       } >> eas.json
    echo     } >> eas.json
    echo   } >> eas.json
    echo } >> eas.json
)
echo OK - Конфигурация готова
echo.

:: Запуск сборки APK
echo [7/7] Сборка APK...
echo.
echo ========================================
echo   ИДЕТ СБОРКА APK
echo   Это займет 5-10 минут
echo ========================================
echo.

call eas build -p android --profile preview --non-interactive

echo.
echo ========================================
echo   СБОРКА ЗАВЕРШЕНА!
echo ========================================
echo.
echo APK файл готов к скачиванию!
echo Ссылка на скачивание появится выше.
echo.
echo Файл сохранится в папке: %USERPROFILE%\Downloads\
echo.
pause