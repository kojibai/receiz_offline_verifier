const fs=require('node:fs'), {execFileSync}=require('node:child_process'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{createHash}=require('node:crypto');
const source=require('node:path').resolve(process.argv[2]);
const pw=require(require.resolve('playwright-core',{paths:[source]}));
const tmp=fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'receiz-verify-'));
const sha=b=>createHash('sha256').update(b).digest('hex'),tag=JSON.parse(fs.readFileSync('source-alignment.json')), read=p=>execFileSync('git',['show',tag.upstreamCommit+':'+p],{cwd:source,maxBuffer:16*1024*1024});
const file=process.cwd()+'/apps/offline-verifier.html',verifierSha256=sha(fs.readFileSync(file)),sourceCommit=tag.upstreamCommit;
assert.equal(sourceCommit,'59b0732232814dad1054c98a5d51a97275f37d64');
assert.equal(verifierSha256,sha(read("public/offline-verifier.html")));
const valid='public/media/handoff/handoff-example.receized.txt',inputs=[valid,'invalid.txt','app/lib/profile/__tests__/fixtures/moment-receipt/receipt.png','public/receiz_quick_start_guide.receized.pdf',valid],runs=[];
(async()=>{
for(const engine of ['webkit','chromium']){
 const browser=await pw[engine].launch(engine==='chromium'?{channel:'chrome',headless:true}:{headless:true});
 try{
 const checks=[];
 for(const path of inputs){
 const ctx=await browser.newContext({offline:engine==='chromium',serviceWorkers:'block'});
 let httpRequests=0;
 ctx.on('request',r=>{if(/^https?:/.test(r.url()))httpRequests++});
 await ctx.route(/^https?:/,route=>route.abort());
 const p=await ctx.newPage();p.on('pageerror',e=>console.log(e.message.slice(0,140)));
 const input=path.split('/').pop(),buffer=input==='invalid.txt'?Buffer.from('unsigned plain text'):read(path);
 await p.goto(pathToFileURL(file).href);
 const fixture=tmp+'/'+input;fs.writeFileSync(fixture,buffer); await p.locator('#fileInput').setInputFiles(fixture);
 await p.locator('#verifyBtn').click({timeout:6000});
 await p.locator('#statusTitle').filter({hasText:/^(Verified|Not verified)$/}).waitFor({timeout:10000});
 const result=await p.locator('#statusTitle').innerText(),verified=result==='Verified';
 console.log(engine,browser.version(),input,result,httpRequests,await p.locator('#statusNote').innerText()); if(!verified)console.log((await p.locator('#checks').innerText()).slice(0,420));
 assert.equal(verified,input!=='invalid.txt');assert.equal(httpRequests,0);
 checks.push({input,bytes:buffer.length,sha256:sha(buffer),result,httpRequests,verified});

 await ctx.close();
 }
 assert.deepEqual(checks[0],checks.at(-1));
 runs.push({engine,version:browser.version(),network:engine==='webkit'?'Local file, all HTTP(S) requests blocked from launch, service workers blocked':'Offline before navigation, HTTP(S) and service workers blocked',checks,verifierSha256,sourceCommit});
 }finally{await browser.close()}
}
runs.reverse(); assert.deepEqual(runs[0].checks,runs[1].checks);
const output='releases/evidence/v132.0.0-offline-runtime.json';
const previous=JSON.parse(fs.readFileSync(output));
assert.equal(previous.verifierSha256,verifierSha256);
for(const [index,run] of runs.entries())assert.deepEqual(run.checks,previous.runs[index].checks);
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>fs.rmSync(tmp,{recursive:true,force:true}));
