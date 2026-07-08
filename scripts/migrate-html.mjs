import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const projectRoot = path.join(root, '..');

function extractStyle(html) {
  const match = html.match(/<style>([\s\S]*?)<\/style>/);
  return match ? match[1].trim() : '';
}

function extractBodySection(html, startMarker, endMarker) {
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker, start);
  if (start === -1 || end === -1) return '';
  return html.slice(start, end);
}

function htmlToJsx(html) {
  let jsx = html;

  // Remove HTML comments (keep JSX comments for section markers)
  jsx = jsx.replace(/<!--([\s\S]*?)-->/g, (_, content) => {
    const trimmed = content.trim();
    if (!trimmed || trimmed.startsWith('!')) return '';
    return `{/* ${trimmed.replace(/\*\//g, '')} */}`;
  });

  // Convert inline styles to JSX objects
  jsx = jsx.replace(/\sstyle="([^"]*)"/g, (_, styleStr) => {
    const props = styleStr.split(';').filter(Boolean).map((rule) => {
      const colonIdx = rule.indexOf(':');
      if (colonIdx === -1) return null;
      const key = rule.slice(0, colonIdx).trim();
      const camelKey = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      const value = rule.slice(colonIdx + 1).trim();
      return `${camelKey}: '${value.replace(/'/g, "\\'")}'`;
    }).filter(Boolean);
    return ` style={{ ${props.join(', ')} }}`;
  });

  jsx = jsx.replace(/\sclass=/g, ' className=');
  jsx = jsx.replace(/\sfor=/g, ' htmlFor=');
  jsx = jsx.replace(/\stabindex=/g, ' tabIndex=');

  // Self-close void elements
  jsx = jsx.replace(/<(img|br|hr|input|meta|link)([^>]*?)>/g, (match, tag, attrs) => {
    if (match.endsWith('/>')) return match;
    return `<${tag}${attrs} />`;
  });

  // Fix image paths for Vite public folder
  jsx = jsx.replace(/src="images\//g, 'src="/images/');
  jsx = jsx.replace(/url\('images\//g, "url('/images/");
  jsx = jsx.replace(/url\("images\//g, 'url("/images/');
  jsx = jsx.replace(/background-image:url\('\/images\//g, "backgroundImage: 'url('/images/");

  // Fix inline background-image in style objects (from shotwrap)
  jsx = jsx.replace(
    /style=\{\{ backgroundImage: 'url\('\/images\/([^']+)'\)' \}\}/g,
    "style={{ backgroundImage: \"url('/images/$1')\" }}"
  );

  // Convert &nbsp; and common entities in text - JSX handles most HTML entities in text nodes
  jsx = jsx.replace(/&nbsp;/g, '\u00A0');
  jsx = jsx.replace(/&middot;/g, '·');
  jsx = jsx.replace(/&amp;/g, '&');

  // Convert index.html links to React Router paths
  jsx = jsx.replace(/href="index\.html#([^"]+)"/g, 'href="/#$1"');
  jsx = jsx.replace(/href="index\.html"/g, 'href="/"');
  jsx = jsx.replace(/href="rises-io-highlights-V3\.html"/g, 'href="/highlights"');

  return jsx.trim();
}

function wrapPage(name, content, imports = '') {
  return `${imports}
export default function ${name}() {
  return (
    <>
${content.split('\n').map((line) => (line ? `      ${line}` : '')).join('\n')}
    </>
  );
}
`;
}

// Extract CSS
const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
const highlightsHtml = fs.readFileSync(path.join(projectRoot, 'rises-io-highlights-V3.html'), 'utf8');

const indexCss = extractStyle(indexHtml);
const highlightsCssFull = extractStyle(highlightsHtml);

// Highlights page has shared + page-specific CSS in one block
// Extract highlights-only section (after HIGHLIGHTS-PAGE-ONLY marker)
const hlOnlyMatch = highlightsCssFull.match(/\/\* ====== HIGHLIGHTS-PAGE-ONLY STYLE ====== \*\/([\s\S]*)/);
const highlightsOnlyCss = hlOnlyMatch ? hlOnlyMatch[1].trim() : '';

// Use highlights shared CSS as base (it's a superset) for site.css, merge index-specific if needed
// Index has .highlights-cta, highlights has .highlights - use combined approach:
// site.css = shared from index + merge highlights shared portion
const sharedFromHighlights = highlightsCssFull.split('/* ====== HIGHLIGHTS-PAGE-ONLY STYLE ====== */')[0]
  .replace(/@import url\([^)]+\);\s*/g, '')
  .replace(/\/\* ====== SHARED SITE STYLE \(kept identical to index\.html\) ====== \*\/\s*/g, '')
  .trim();

// Prefer index CSS as site.css since it's the canonical home page, add highlights-cta from index
fs.writeFileSync(path.join(root, 'src/styles/site.css'), indexCss);
fs.writeFileSync(path.join(root, 'src/styles/highlights.css'), highlightsOnlyCss);

// Extract home page content (between nav and footer)
const homeContent = extractBodySection(
  indexHtml,
  '<!-- ============ HERO ============ -->',
  '<footer>'
);
fs.writeFileSync(
  path.join(root, 'src/pages/HomePage.jsx'),
  wrapPage('HomePage', htmlToJsx(homeContent))
);

// Extract highlights page content (between nav and footer)
const hlContent = extractBodySection(
  highlightsHtml,
  '<!-- ============ HERO ============ -->',
  '<footer>'
);
fs.writeFileSync(
  path.join(root, 'src/pages/HighlightsPage.jsx'),
  wrapPage('HighlightsPage', htmlToJsx(hlContent))
);

console.log('Migration files generated successfully.');
console.log('- src/styles/site.css');
console.log('- src/styles/highlights.css');
console.log('- src/pages/HomePage.jsx');
console.log('- src/pages/HighlightsPage.jsx');
