/** Installs the resolve hook. Used as: node --import ./scripts/_register.mjs <script> */
import { register } from "node:module";
register("./_esm-loader.mjs", import.meta.url);
