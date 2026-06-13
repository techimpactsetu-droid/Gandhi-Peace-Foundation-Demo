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
  ['1541888009623-2882a13ccad1', '1469571486292-0ba58a3f068b']
]);

// Fix Stories
replaceInFile('src/app/stories/page.tsx', [
  ['1531123414708-5369b0e271eb', '1607584108849-0d12eeb87d9a'],
  ['1588513715878-65126848149e', '1617855365440-5e665eb8eb3b']
]);

// Fix Gallery
replaceInFile('src/app/gallery/page.tsx', [
  ['1541888009623-2882a13ccad1', '1518398092300-56c1f0163351'],
  ['1593113544331-5915d5ce9204', '1488521787991-ed7bbaae773c'],
  ['1603514088927-14f17ee0cd26', '1509099836639-181fc41b2aa7']
]);

console.log('Images fixed');
