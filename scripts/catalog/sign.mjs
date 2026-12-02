// Signs catalog/catalog.json with Ed25519 → catalog/catalog.json.sig (base64).
// The private key comes from env CATALOG_SIGNING_KEY (PKCS#8 PEM, or the PEM
// body as one base64 line) or from --key <file>.
//
//   CATALOG_SIGNING_KEY="$(cat signing/catalog-private.pem)" node scripts/catalog/sign.mjs
import crypto from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'catalog/catalog.json');

export function loadPrivateKey(text) {
  let pem = text.trim();
  if (!pem.includes('BEGIN')) pem = `-----BEGIN PRIVATE KEY-----\n${pem.replace(/\s+/g, '')}\n-----END PRIVATE KEY-----\n`;
  return crypto.createPrivateKey(pem);
}

export function sign(bytes, key) {
  return crypto.sign(null, bytes, key).toString('base64');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const keyArg = process.argv.indexOf('--key');
  const text = keyArg > 0 ? readFileSync(process.argv[keyArg + 1], 'utf8') : process.env.CATALOG_SIGNING_KEY;
  if (!text) {
    console.error('CATALOG_SIGNING_KEY is not set (or pass --key <file>)');
    process.exit(1);
  }
  const bytes = readFileSync(file);
  writeFileSync(file + '.sig', sign(bytes, loadPrivateKey(text)) + '\n');
  console.log(`signed ${file}`);
}
