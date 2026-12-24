import {readFileSync} from 'node:fs';
const version=JSON.parse(readFileSync('package.json','utf8')).version;
if(version==='129.0.0')await import('./check-release-surfaces-v1290.mjs');
else if(version==='129.5.0')await import('./check-source-alignment-v1295.mjs');
else if(version==='130.0.0')await import('./check-source-alignment-v1300.mjs');
else if(version==='130.1.0')await import('./check-source-alignment-v1301.mjs');
else if(version==='130.2.0')await import('./check-source-alignment-v1302.mjs');
else if(version==='131.0.0')await import('./check-source-alignment-v1310.mjs');
else throw Error('Unsupported standalone release: '+version);
