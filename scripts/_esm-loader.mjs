/**
 * Node ESM resolve hook.
 *
 * The catalog modules are written for Next's bundler, which resolves
 * extensionless relative imports ("./_helpers"). Plain Node does not. These
 * scripts run outside Next, so this hook adds the extension when the first
 * attempt fails. It also understands the "@/" alias from jsconfig.json.
 */
import { pathToFileURL } from "node:url";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    return next(pathToFileURL(path.join(ROOT, specifier.slice(2))).href, context);
  }
  try {
    return await next(specifier, context);
  } catch (error) {
    if (specifier.startsWith(".") && !path.extname(specifier)) {
      return next(`${specifier}.js`, context);
    }
    throw error;
  }
}
