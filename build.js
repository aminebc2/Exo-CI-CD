const fs = require('fs');

fs.mkdirSync('dist', { recursive: true });

fs.writeFileSync(
  'dist/index.html',
  '<h1>Build réussi !</h1>'
);

console.log('Build terminé avec succès !');