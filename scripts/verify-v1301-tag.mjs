import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkSourceTag, TARGET_RELEASE } from './prepare-source-alignment-v1301.mjs';
import './check-source-alignment-v1301.mjs';

const repository = process.argv[2];
assert(repository, 'Supply the path to the local Receiz repository');
const { upstreamCommit } = JSON.parse(readFileSync(new URL('./v1301-source-pin.json', import.meta.url)));
checkSourceTag(repository, upstreamCommit);
console.log('Verified Receiz v' + TARGET_RELEASE + ' against ' + upstreamCommit);
