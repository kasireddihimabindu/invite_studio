/* ========================================
   INVITE STUDIO — Asset & Base URL Resolver
   ======================================== */

export function resolvePublicPath(path: string): string {
  if (!path) return '';

  if (
    /^(https?:)?\/\//i.test(path) ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');

  return `${normalizedBase}${normalizedPath}`;
}