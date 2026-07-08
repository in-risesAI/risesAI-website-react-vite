import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const homePage = path.join(__dirname, '../src/pages/HomePage.jsx');

let content = fs.readFileSync(homePage, 'utf8');
content = content.replace(/src="\/images\/([^"]+)"/g, "src={asset('images/$1')}");
if (!content.includes("import { asset }")) {
  content = "import { asset } from '../utils/assets';\n\n" + content;
}
fs.writeFileSync(homePage, content);
console.log('Fixed HomePage image paths');
