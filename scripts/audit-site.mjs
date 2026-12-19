import fs from 'fs';
import path from 'path';

const validRoutes = new Set([
  '/', '/about', '/academics', '/facilities', '/faculty',
  '/infrastructure', '/principal-message', '/vision-mission',
  '/admissions', '/apply', '/gallery', '/events', '/achievements', '/news',
  '/contact', '/faq', '/privacy', '/terms'
]);

const redirects = {
  '/privacy-policy': '/privacy',
  '/terms-and-conditions': '/terms'
};

const internalLinks = new Set();
const brokenLinks = [];

function checkDir(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (!['.next', 'node_modules', '.git', 'EduNova_Stage_03_2E_Screenshots'].includes(f)) {
        checkDir(full);
      }
    } else if (f.endsWith('.tsx') || f.endsWith('.ts')) {
      const text = fs.readFileSync(full, 'utf8');
      const hrefMatches = text.match(/href=["'](\/[^"'#\s]*)["']/g);
      if (hrefMatches) {
        hrefMatches.forEach(m => {
          const url = m.slice(6, -1);
          if (
            url.startsWith('/api') ||
            url.startsWith('/admin') ||
            url.startsWith('/images') ||
            url.startsWith('/_next') ||
            url.startsWith('/favicon')
          ) {
            return;
          }
          internalLinks.add(url);
          if (!validRoutes.has(url) && !redirects[url]) {
            brokenLinks.push({ file: full, link: url });
          }
        });
      }
    }
  }
}

checkDir('src');
console.log('Internal links found (' + internalLinks.size + ' unique):');
console.log(Array.from(internalLinks).sort());

console.log('\nBroken links found (' + brokenLinks.length + '):');
if (brokenLinks.length > 0) {
  console.table(brokenLinks);
} else {
  console.log('No broken internal links found!');
}
