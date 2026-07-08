/** Resolve a public-folder path for both local dev and GitHub Pages subpath deploys. */
export function asset(path) {
  const normalized = path.replace(/^\//, '');
  return `${import.meta.env.BASE_URL}${normalized}`;
}
