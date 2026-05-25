import fs from 'fs';
const dirs = ['components', 'screens', 'navigation', 'services', 'store', 'hooks', 'api', 'workout', 'nutrition', 'ai', 'community', 'challenges', 'utils'];
dirs.forEach(d => fs.mkdirSync('src/' + d, { recursive: true }));
console.log('Directories created');
