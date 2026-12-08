// Right-sized versions of the article images, so cards don't decode 2000px photos or multi-MB PNGs.
// The article data keeps the original URLs; this only picks a smaller file for display.
const LOCAL = new Set(['goal4u-home', 'ziloplay-home', 'pnp']);

export function sizedImage(src: string, width: 720 | 1400): string {
  const local = /^\/([\w-]+)\.png$/.exec(src);
  if (local && LOCAL.has(local[1])) return `/img/${local[1]}-${width}.webp`;
  if (src.includes('images.unsplash.com')) {
    return src.replace(/([?&])w=\d+/, `$1w=${width}`).replace(/([?&])q=\d+/, '$1q=70');
  }
  return src;
}
