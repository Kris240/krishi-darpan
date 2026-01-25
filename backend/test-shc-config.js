const fs = require('fs');
const path = require('path');

// Test script to check SHC upload functionality
console.log('🧪 Testing SHC Upload Configuration...');

// Check if backend files exist
const backendFiles = [
  './models/User.js',
  './models/SoilHealthCard.js', 
  './routes/shc.js',
  './middleware/auth.js',
  './server.js'
];

console.log('\n📁 Checking backend files:');
backendFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`   ${exists ? '✅' : '❌'} ${file}`);
});

// Check if .env file exists
const envExists = fs.existsSync('./.env');
console.log(`\n🔧 Environment file: ${envExists ? '✅ .env exists' : '❌ .env missing'}`);

if (envExists) {
  const envContent = fs.readFileSync('./.env', 'utf8');
  const hasMongoUri = envContent.includes('MONGODB_URI');
  const hasJwtSecret = envContent.includes('JWT_SECRET');
  
  console.log(`   ${hasMongoUri ? '✅' : '❌'} MONGODB_URI configured`);
  console.log(`   ${hasJwtSecret ? '✅' : '❌'} JWT_SECRET configured`);
}

// Check package.json dependencies
const packageExists = fs.existsSync('./package.json');
if (packageExists) {
  const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
  const deps = packageJson.dependencies || {};
  
  console.log('\n📦 Required dependencies:');
  const requiredDeps = ['express', 'mongoose', 'multer', 'jsonwebtoken', 'bcrypt'];
  requiredDeps.forEach(dep => {
    const installed = deps[dep] ? '✅' : '❌';
    console.log(`   ${installed} ${dep}`);
  });
}

console.log('\n🚀 To start backend server: node server.js');
console.log('🔍 Check logs above for any missing dependencies or configuration issues');