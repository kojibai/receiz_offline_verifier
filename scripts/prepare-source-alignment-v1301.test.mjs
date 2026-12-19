import assert from 'node:assert/strict';
import test from 'node:test';
import {enumerateReleaseFamily,projectApplication,buildInputPlan} from './prepare-source-alignment-v1301.mjs';
test('complete future family enumeration retains additional compatibility/governance/receipt records',()=>{const names=Array.from({length:16},(_,i)=>'docs/releases/v130.1.0-'+i+'.md');names.push('docs/releases/v130.1.0-package-publication-receipt.json','docs/releases/v130.1.0-governance.json','docs/releases/v129.0.0.md','docs/releases/v129.50.0.md');assert.equal(enumerateReleaseFamily(names).length,18);});
test('duplicate and unsafe release inputs refuse',()=>{assert.throws(()=>enumerateReleaseFamily(['docs/releases/v130.1.0.md','docs/releases/v130.1.0.md']),/duplicate/);assert.throws(()=>enumerateReleaseFamily(['docs/releases/v130.1.0/../private.txt']),/unsafe/);});
test('canonical verifier and Studio remain byte-identical even when labels are requested',()=>{for(const name of ['offline-verifier.html','offline-record-seal.html']){const original=Buffer.from('<head><script>const schema="receiz.v95";</script>v95.0.0');const result=projectApplication('public/'+name,original,'130.1.0',true);assert.equal(result.bytes,original);assert.deepEqual(result.adjustments,[]);}});
test('Sports changes only exact footer and worker epoch while preserving carried schema and other JavaScript',()=>{const source='<a href="https://github.com/kojibai/receiz_offline_verifier">v95.0.0</a>\n<script>const OFFLINE_STANDALONE_SW_VERSION = "95.0.0-official-release-v1"; const schema="receiz.v95";const carried="v95.0.0";</script>';const projected=projectApplication('public/offline-sports-card-verifier.html',Buffer.from(source),'130.1.0',true);assert.equal(projected.adjustments.length,2);let reversed=projected.bytes.toString();for(const row of [...projected.adjustments].reverse())reversed=reversed.replace(row.after,row.before);assert.equal(reversed,source);assert(projected.bytes.includes('const carried="v95.0.0"'));});
test('distribution labels require explicit opt-in and unknown Sports slots refuse',()=>{const bytes=Buffer.from('source');assert.equal(projectApplication('public/offline-sports-card-verifier.html',bytes).bytes,bytes);assert.throws(()=>projectApplication('public/offline-sports-card-verifier.html',bytes,'130.1.0',true),/slot is unknown/);});
test('Settlement adds distribution metadata without changing body or verification JavaScript',()=>{const source='<head><title>Settlement</title></head><body><script>const version="wire-v95";</script></body>';const out=projectApplication('public/offline-settlement.html',Buffer.from(source),'130.1.0',true);assert.equal(out.adjustments.length,1);assert.equal(out.bytes.toString().replace(out.adjustments[0].after,out.adjustments[0].before),source);});
test('null or symbolic source coordinates refuse before accessing any repository',()=>{for(const commit of [null,'HEAD','PENDING_QUALIFIED_SOURCE'])assert.throws(()=>buildInputPlan('/no-repository',commit),/qualified source commit/);});

test('documentation projection preserves current release navigation and held governance authority',async()=>{
 const {projectDocumentationIndex,projectSourceAlignment}=await import('./prepare-source-alignment-v1301.mjs');
 const previous='# Receiz Docs\n\nThis directory is for `v129.0.0`.\n\n## Start Here\n\n- [old](releases/v129.0.0.md)\n';
 const index=projectDocumentationIndex(previous,'129.0.0');
 assert(index.includes('(releases/v130.1.0.md)'));
 assert(index.includes('(source-alignment.md)'));
 assert(index.indexOf('(releases/v130.1.0.md)')<index.indexOf('## Historical releases'));
 assert(index.includes('(releases/v129.0.0.md)'));
 const governance='## Current governance authority\n\nDesignated owner, local custody and offline Kai succession.\n';
 const projected=projectSourceAlignment({upstreamCommit:'a'.repeat(40),releaseRecords:Array(16),sourceBookSha256:'b'.repeat(64)},'# Old\n\n'+governance);
 assert(projected.endsWith(governance));
 assert.throws(()=>projectSourceAlignment({upstreamCommit:'a'.repeat(40),releaseRecords:[],sourceBookSha256:'b'.repeat(64)},'# Missing'),/governance/);
});

import {execFileSync} from 'node:child_process';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {checkSourceTag,verifyMirrorSource} from './prepare-source-alignment-v1301.mjs';

test('published source rejects absent or conflicting tags and arbitrary mirror commits',t=>{
 const cwd=mkdtempSync(join(tmpdir(),'standalone-tag-'));
 t.after(()=>rmSync(cwd,{recursive:true,force:true}));
 const git=(...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
 git('init','--quiet');
 git('-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','--no-gpg-sign','--allow-empty','-qm','fixture');
 const head=git('rev-parse','HEAD');
 assert.throws(()=>checkSourceTag(cwd,head),/tag is absent/);
 assert.throws(()=>checkSourceTag(cwd,head,true),/tag is absent/);
 assert.throws(()=>verifyMirrorSource(cwd,head),/unexpected mirror source/);
 git('-c','tag.gpgsign=false','tag','v130.1.0',head);
 checkSourceTag(cwd,head);
 for(const prepare of [true,false])assert.throws(()=>checkSourceTag(cwd,'0'.repeat(40),prepare),/must match release tag/);
});
