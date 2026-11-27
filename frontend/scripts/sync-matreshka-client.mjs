import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkg = join(root, "node_modules", "@matreshka", "client-browser");
const out = join(root, "browser");
const overlay = join(root, "overlay");

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(pkg, out, { recursive: true });
await mkdir(join(out, "assets"), { recursive: true });
await cp(
  join(root, "matreshka.config.json"),
  join(out, "assets", "config.json"),
);
await cp(overlay, out, { recursive: true });
