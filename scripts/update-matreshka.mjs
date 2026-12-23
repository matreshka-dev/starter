#!/usr/bin/env node
/**
 * Обновляет Matreshka до одной версии client-bff-protocol:
 * - backend: @matreshka/bff + @matreshka/client-bff-protocol
 * - backend: @matreshka/gateway — последняя версия, чей client-bff-protocol
 *   принимает этот контракт; @matreshka/gateway-bff-protocol — dist-tag
 *   gateway-bff-protocol-* на той же сборке bff
 * - frontend: @matreshka/client-browser (postinstall синкает browser/)
 *
 * Usage:
 *   node scripts/update-matreshka.mjs           # latest protocol с npm
 *   node scripts/update-matreshka.mjs 0.8.0     # конкретная версия контракта
 */
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const backend = join(root, "backend");
const frontend = join(root, "frontend");

const protocolArg = process.argv[2];
const protocol =
  protocolArg ??
  execFileSync("npm", ["view", "@matreshka/client-bff-protocol", "version"], {
    encoding: "utf8",
  }).trim();

if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(protocol)) {
  console.error(`Invalid protocol version: ${protocol}`);
  process.exit(1);
}

const tag = `client-bff-protocol-${protocol}`;
const bffVersion = npmView(`@matreshka/bff@${tag}`, "version");
const gatewayProtocol = gatewayProtocolForBff(bffVersion);
const gatewayVersion = latestGatewayForClientProtocol(protocol);

if (!gatewayProtocol) {
  console.error(
    `No gateway-bff-protocol dist-tag on @matreshka/bff@${bffVersion}`,
  );
  process.exit(1);
}

if (!gatewayVersion) {
  console.error(
    `No @matreshka/gateway release depends on client-bff-protocol ${protocol}`,
  );
  process.exit(1);
}

console.log(`client-bff-protocol: ${protocol} (bff ${bffVersion})`);
console.log(
  `gateway-bff-protocol: ${gatewayProtocol} (gateway ${gatewayVersion})`,
);

function npmView(spec, field) {
  return execFileSync("npm", ["view", spec, field], {
    encoding: "utf8",
  }).trim();
}

function npmViewJson(spec, field) {
  return JSON.parse(
    execFileSync("npm", ["view", spec, field, "--json"], {
      encoding: "utf8",
    }).trim(),
  );
}

function parseSemver(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(version);
  if (!match) return null;
  return match.slice(1, 4).map(Number);
}

function compareSemver(a, b) {
  const left = parseSemver(a);
  const right = parseSemver(b);
  for (let i = 0; i < 3; i++) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return 0;
}

/** range — зависимость gateway (`^0.14.0`); version — выбранный контракт. */
function rangeAccepts(range, version) {
  if (range === version) return true;
  const caret = /^\^(\d+)\.(\d+)\.(\d+)$/.exec(range);
  const target = parseSemver(version);
  if (!caret || !target) return false;
  const [major, minor, patch] = caret.slice(1).map(Number);
  const [targetMajor, targetMinor, targetPatch] = target;
  if (targetMajor !== major) return false;
  if (major === 0) {
    return targetMinor === minor && targetPatch >= patch;
  }
  if (targetMinor !== minor) return targetMinor > minor;
  return targetPatch >= patch;
}

function gatewayProtocolForBff(version) {
  const tags = npmViewJson("@matreshka/bff", "dist-tags");
  const prefix = "gateway-bff-protocol-";
  const matches = Object.entries(tags)
    .filter(([name, tagged]) => name.startsWith(prefix) && tagged === version)
    .map(([name]) => name.slice(prefix.length))
    .filter((candidate) => parseSemver(candidate));
  matches.sort(compareSemver);
  return matches.at(-1);
}

function latestGatewayForClientProtocol(clientProtocol) {
  const published = npmViewJson("@matreshka/gateway", "versions");
  const versions = (Array.isArray(published) ? published : [published])
    .filter((version) => parseSemver(version))
    .sort(compareSemver)
    .reverse();

  for (const version of versions) {
    const deps = npmViewJson(`@matreshka/gateway@${version}`, "dependencies");
    const range = deps?.["@matreshka/client-bff-protocol"];
    if (typeof range === "string" && rangeAccepts(range, clientProtocol)) {
      return version;
    }
  }
  return undefined;
}

function npmInstall(cwd, packages) {
  console.log(`\n→ ${cwd}`);
  console.log(`  npm install ${packages.join(" ")}`);
  execFileSync("npm", ["install", ...packages], { cwd, stdio: "inherit" });
}

npmInstall(backend, [
  `@matreshka/bff@${tag}`,
  `@matreshka/client-bff-protocol@${protocol}`,
  `@matreshka/gateway@${gatewayVersion}`,
  `@matreshka/gateway-bff-protocol@${gatewayProtocol}`,
]);

npmInstall(frontend, [`@matreshka/client-browser@${tag}`]);

console.log("\nDone.");
