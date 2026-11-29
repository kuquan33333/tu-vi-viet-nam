import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'node_modules/@vladmandic/human/models');
const target = resolve(root, 'public/models/face-landmarker');
const MAX_ASSET_BYTES = 25 * 1024 * 1024;
const sourceCommit = 'd0c4c83155fd2325dbb4725ffcaf0ed0109f319c';
const assets = [
  { name: 'blazeface.json', bytes: 79038, gitBlobSha1: '1be76fe6535c09f3127bcee35a523a9d083609a1' },
  { name: 'blazeface.bin', bytes: 538928, gitBlobSha1: '86b4b3231cbb4f627d4f3c89ffdf8348e3a8a78d' },
  { name: 'facemesh.json', bytes: 95845, gitBlobSha1: 'e8dcef6a19ba2648a6af80da03927f222200e4d9' },
  { name: 'facemesh.bin', bytes: 1477958, gitBlobSha1: 'cc494de213e367bcc34d3c5e211b4b531037cd5e' },
];

await mkdir(target, { recursive: true });
const manifest = [];
for (const asset of assets) {
  const data = await readFile(resolve(source, asset.name));
  if (data.byteLength > MAX_ASSET_BYTES) throw new Error(`Face model asset exceeds 25 MiB: ${asset.name}`);
  if (data.byteLength !== asset.bytes) {
    throw new Error(`Face model asset size mismatch for ${asset.name}: expected ${asset.bytes}, got ${data.byteLength}`);
  }
  const gitBlobHash = createHash('sha1')
    .update(Buffer.from(`blob ${data.byteLength}\0`))
    .update(data)
    .digest('hex');
  if (gitBlobHash !== asset.gitBlobSha1) {
    throw new Error(`Face model source hash mismatch for ${asset.name}: expected ${asset.gitBlobSha1}, got ${gitBlobHash}`);
  }
  await writeFile(resolve(target, asset.name), data);
  manifest.push({
    name: asset.name,
    bytes: data.byteLength,
    sha1GitBlob: gitBlobHash,
    sha256: createHash('sha256').update(data).digest('hex'),
    source: `vladmandic/human@ ${sourceCommit}:models/${asset.name}`,
  });
}
await writeFile(resolve(target, 'manifest.json'), JSON.stringify({
  package: '@vladmandic/human',
  packageVersion: '3.3.6',
  modelSourceCommit: sourceCommit,
  models: manifest,
}, null, 2) + '\n');
await writeFile(resolve(target, 'THIRD_PARTY_NOTICES.txt'),
  'Face detection and face mesh model assets are derived from Google MediaPipe BlazeFace and FaceMesh.\n' +
  'The Human library documents that model assets inherit the original model source license.\n' +
  'See ../../../licenses/MEDIAPIPE-APACHE-2.0.txt and ../../../../licenses/HUMAN-MIT.txt.\n' +
  'Only BlazeFace detection and FaceMesh geometry assets are copied. Age, gender, emotion, race, identity, face embedding and recognition models are not copied or enabled.\n');
console.log(`Prepared ${manifest.length} verified local face model assets (${manifest.reduce((n, a) => n + a.bytes, 0)} bytes).`);