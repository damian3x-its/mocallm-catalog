// Checks catalog/catalog.json.sig against the public key the MocaLLM app ships with.
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PUBKEY = `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEASvE6yI279eD6RnUPMAOFdoLVCn60rOHI98Aqruta/OA=
-----END PUBLIC KEY-----
`;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const file = path.join(root, 'catalog/catalog.json');
const bytes = readFileSync(file);
const sig = Buffer.from(readFileSync(file + '.sig', 'utf8').trim(), 'base64');
const ok = crypto.verify(null, bytes, crypto.createPublicKey(PUBKEY), sig);
JSON.parse(bytes.toString('utf8'));
console.log(ok ? 'signature OK' : 'signature does NOT match');
process.exit(ok ? 0 : 1);
