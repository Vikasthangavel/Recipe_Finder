const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Recipe Finder App Setup...\n');

const projectDir = path.join(__dirname);
console.log('📁 Project Directory:', projectDir);

// Check if all required files exist
const requiredFiles = [
  'package.json',
  'db.json',
  'src/App.tsx',
  'src/types/index.ts',
  'src/services/recipeService.ts',
  'src/components/SearchBar.tsx',
  'src/components/RecipeCard.tsx',
  'src/components/RecipeList.tsx',
  'src/components/RecipeDetails.tsx',
  'src/components/Pagination.tsx',
  'src/pages/Home.tsx',
  'src/pages/RecipeDetailPage.tsx'
];

console.log('📋 Checking required files:');
requiredFiles.forEach(file => {
  const filePath = path.join(projectDir, file);
  const exists = fs.existsSync(filePath);
  console.log(`${exists ? '✅' : '❌'} ${file}`);
});

// Check package.json scripts
console.log('\n📜 Checking package.json scripts:');
try {
  const packageJson = JSON.parse(fs.readFileSync(path.join(projectDir, 'package.json'), 'utf8'));
  const scripts = packageJson.scripts || {};
  
  ['start', 'server', 'dev'].forEach(script => {
    console.log(`${scripts[script] ? '✅' : '❌'} ${script}: ${scripts[script] || 'Not found'}`);
  });
} catch (error) {
  console.log('❌ Error reading package.json');
}

console.log('\n🎉 Setup verification complete!');
console.log('\n🚀 To start the application:');
console.log('   1. npm run server (in one terminal)');
console.log('   2. npm start (in another terminal)');
console.log('   3. Or use: npm run dev (runs both concurrently)');
