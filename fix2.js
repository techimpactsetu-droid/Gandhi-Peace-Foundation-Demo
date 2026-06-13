const fs = require('fs');

const files = [
  'src/app/about/page.tsx',
  'src/app/contact/page.tsx',
  'src/app/donate/page.tsx',
  'src/app/events/page.tsx',
  'src/app/programs/page.tsx',
  'src/app/stories/page.tsx'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let original = content;
  content = content.replace(/<p([^>]*)>([^<]*)<\/motion\.p>/g, '<p$1>$2</p>');
  if (original !== content) {
    fs.writeFileSync(f, content);
    console.log('Fixed', f);
  }
});
