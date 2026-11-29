/**
 * Insère une transformation Cloudinary dans une URL `.../image/upload/...`
 * pour servir une vignette légère (format auto, qualité auto) au lieu de l'original.
 * Si l'URL n'est pas une URL Cloudinary, elle est renvoyée telle quelle.
 */
export function cloudinaryThumb(url: string, width: number, height?: number): string {
  if (!url || !url.includes("/image/upload/")) return url;
  const dims = height ? `c_fill,g_auto,w_${width},h_${height}` : `c_limit,w_${width}`;
  return url.replace("/image/upload/", `/image/upload/${dims},f_auto,q_auto,dpr_2.0/`);
}

