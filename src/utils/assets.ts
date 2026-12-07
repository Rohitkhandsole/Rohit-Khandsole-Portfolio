/**
 * Resolves a static file inside `public/` so it works identically on root domains
 * (Vercel, Netlify, localhost) and GitHub Pages repository subpaths.
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  if (base === './' || base === '.') {
    return `./${clean}`;
  }
  return `${base.replace(/\/+$/, '')}/${clean}`;
}
