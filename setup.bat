@echo off
echo 🚀 Setting up Portfolio Builder...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Create .env file for server
echo 📝 Creating environment file for server...
if not exist "server\.env" (
    copy "server\env.example" "server\.env"
    echo ✅ Created server\.env file
    echo ⚠️  Please update server\.env with your MongoDB connection string and JWT secret
) else (
    echo ✅ server\.env already exists
)

REM Install server dependencies
echo 📦 Installing server dependencies...
cd server
call npm install
cd ..

REM Install client dependencies
echo 📦 Installing client dependencies...
cd client
call npm install
cd ..

echo.
echo 🎉 Setup complete!
echo.
echo To run the application:
echo 1. Update server\.env with your MongoDB connection string
echo 2. Start the server: cd server ^&^& npm run dev
echo 3. Start the client: cd client ^&^& npm start
echo.
echo The application will be available at:
echo - Frontend: http://localhost:3000
echo - Backend: http://localhost:5000
echo.
echo Happy coding! 🚀
pause 