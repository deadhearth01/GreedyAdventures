/* ---------------------------------------------------------------------------
 * ImageKit loader for next/image.
 *
 * A custom loader is global: every <Image> in the app goes through it. Only
 * the photograph folders were uploaded to ImageKit, so anything else has to
 * pass through untouched rather than be pointed at a URL that does not exist.
 *
 * The untouched path returns `src` as-is instead of falling back to
 * /_next/image, because a custom loader is a declaration that the built-in
 * optimiser is not in play — relying on it here would work in dev and break
 * on a host that drops the route. The files that take this path are template
 * icons and flags of a few KB, so there is nothing to optimise anyway.
 *
 * NEXT_PUBLIC_ because the loader runs in the browser as well as on the
 * server. With the variable unset the whole site serves local files, which
 * keeps a fresh clone working before anyone has an ImageKit account.
 * ------------------------------------------------------------------------ */

const ENDPOINT = process.env.NEXT_PUBLIC_IMAGEKIT_URL;

// Kept in step with scripts/upload-imagekit.mjs — the folders actually uploaded.
const HOSTED = /^\/img\/(client|adventures|blog|editorial)\//;

export default function imagekitLoader({ src, width, quality }) {
  if (!ENDPOINT || !HOSTED.test(src)) return src;

  // f-auto lets ImageKit negotiate avif/webp per browser, which is why the
  // committed .webp twins stop earning their place once this is live.
  const tr = `w-${width},q-${quality || 75},f-auto`;
  return `${ENDPOINT.replace(/\/$/, "")}${src.replace(/^\/img/, "")}?tr=${tr}`;
}
