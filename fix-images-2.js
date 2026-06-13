const fs = require('fs');

function replaceInFile(filePath, replacements) {
  let content = fs.readFileSync(filePath, 'utf8');
  for (const [find, replace] of replacements) {
    content = content.replace(find, replace);
  }
  fs.writeFileSync(filePath, content);
}

// Fix Programs
replaceInFile('src/app/programs/page.tsx', [
  ['https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2070&auto=format&fit=crop', 'https://loremflickr.com/2070/800/water,nature?lock=1']
]);

// Fix Stories
replaceInFile('src/app/stories/page.tsx', [
  ['https://images.unsplash.com/photo-1607584108849-0d12eeb87d9a?q=80&w=1000&auto=format&fit=crop', 'https://loremflickr.com/1000/1000/indian,woman?lock=2'],
  ['https://images.unsplash.com/photo-1617855365440-5e665eb8eb3b?q=80&w=1000&auto=format&fit=crop', 'https://loremflickr.com/1000/1000/student,girl?lock=3']
]);

// Fix Gallery
replaceInFile('src/app/gallery/page.tsx', [
  ['https://images.unsplash.com/photo-1518398092300-56c1f0163351?q=80&w=1000&auto=format&fit=crop', 'https://loremflickr.com/1000/800/community,people?lock=4'],
  ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop', 'https://loremflickr.com/1000/1200/education,rural?lock=5'],
  ['https://images.unsplash.com/photo-1509099836639-181fc41b2aa7?q=80&w=1000&auto=format&fit=crop', 'https://loremflickr.com/1000/900/nature,planting?lock=6']
]);

console.log('Images fixed');
