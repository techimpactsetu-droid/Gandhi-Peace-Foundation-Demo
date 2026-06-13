const fs = require('fs');

const files = [
  'src/app/about/page.tsx',
  'src/app/contact/page.tsx',
  'src/app/donate/page.tsx',
  'src/app/events/page.tsx',
  'src/app/focus-areas/page.tsx',
  'src/app/gallery/page.tsx',
  'src/app/programs/page.tsx',
  'src/app/research/page.tsx',
  'src/app/stories/page.tsx',
  'src/app/volunteer/page.tsx'
];

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/<motion\.p([\s\S]*?)<\/p>/g, '<motion.p$1</motion.p>');
  fs.writeFileSync(f, content);
});

let footer = fs.readFileSync('src/components/Footer.tsx', 'utf8');
footer = footer.replace(
  'import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";',
  'import { Mail, Phone, MapPin, Globe } from "lucide-react";'
);
footer = footer.replace(/<Facebook className="w-5 h-5" \/>/g, '<Globe className="w-5 h-5" />');
footer = footer.replace(/<Twitter className="w-5 h-5" \/>/g, '<Globe className="w-5 h-5" />');
footer = footer.replace(/<Instagram className="w-5 h-5" \/>/g, '<Globe className="w-5 h-5" />');
footer = footer.replace(/<Linkedin className="w-5 h-5" \/>/g, '<Globe className="w-5 h-5" />');
fs.writeFileSync('src/components/Footer.tsx', footer);
console.log('Fixed');
