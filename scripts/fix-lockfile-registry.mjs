#!/usr/bin/env node
// Rewrites internal Wix npm registry URLs in package-lock.json to the public
// npm registry, so the example installs outside the Wix network.
// Integrity hashes are unchanged: the tarballs are identical.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PUBLIC_REGISTRY = 'https://registry.npmjs.org/';
const INTERNAL_REGISTRY = /https?:\/\/npm\.dev\.wixpress\.com\/(?:api\/npm\/npm-repos\/)?/g;

const lockPath = join(dirname(fileURLToPath(import.meta.url)), '..', 'package-lock.json');
if (!existsSync(lockPath)) process.exit(0);

const original = readFileSync(lockPath, 'utf8');
const matches = original.match(INTERNAL_REGISTRY);
if (!matches) process.exit(0);

writeFileSync(lockPath, original.replace(INTERNAL_REGISTRY, PUBLIC_REGISTRY));
console.log(`fix-lockfile-registry: rewrote ${matches.length} internal registry URL(s) in package-lock.json to ${PUBLIC_REGISTRY}`);
