// AWAI-4117 host fixture for the legacy encrypted snapshot core (generated/core.js).
// save: seal conversation/image/video into one owner-store CAR, persist record/root/CAR
// to the fixture dir, then wait for SIGKILL. read: fresh process opens and compares.
// The 32-byte secret is a FIXED SYNTHETIC test value (not a real key); it lives only in the temp fixture.
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';import path from 'node:path';
const [phase,dir,javaDir]=process.argv.slice(2);
const ctx=vm.createContext({window:{},crypto:globalThis.crypto,TextEncoder,TextDecoder,Uint8Array,DataView,atob,btoa,console});
vm.runInContext(fs.readFileSync(new URL('../../generated/core.js',import.meta.url),'utf8'),ctx);const core=ctx.window.AwaiDriveEncrypted;
const secret=new Uint8Array(32).map((_,i)=>(i*41+4117)&255); // synthetic, deterministic
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
// CIDv1 raw (0x55) sha2-256 multibase base32 lower, computed directly.
const cid=b=>{const d=crypto.createHash('sha256').update(b).digest();const raw=Buffer.concat([Buffer.from([1,0x55,0x12,0x20]),d]);const A='abcdefghijklmnopqrstuvwxyz234567';let bits=0,val=0,out='b';for(const x of raw){val=(val<<8)|x;bits+=8;while(bits>=5){out+=A[(val>>>(bits-5))&31];bits-=5;}}if(bits>0)out+=A[(val<<(5-bits))&31];return out;};
const names=['conversation-4117.json','image-4117.png','video-4117.mp4'];
const src=n=>new Uint8Array(fs.readFileSync(path.join(javaDir,'drive-local-v1','owner-synthetic-user',n)));
if(phase==='save'){
  const record=await core.newRecord(secret);
  const rows=names.map(n=>({path:'owner-synthetic-user/'+n,bytes:src(n)}));rows.directories=['owner-synthetic-user'];
  const s=await core.sealSnapshot(record,secret,rows);
  fs.writeFileSync(path.join(dir,'record.txt'),record);fs.writeFileSync(path.join(dir,'root.txt'),s.root);fs.writeFileSync(path.join(dir,'snapshot.car'),s.bytes);
  const exp=names.map(n=>{const b=src(n);return {path:'owner-synthetic-user/'+n,size:b.length,sha256:sha(b),cid:cid(b)};});
  fs.writeFileSync(path.join(dir,'expected-enc.json'),JSON.stringify({root:s.root,carSha256:sha(s.bytes),carBytes:s.bytes.length,items:exp},null,1));
  const plain=Buffer.from(s.bytes).toString('latin1');if(plain.includes('合成テスト')||plain.includes('conversation-4117'))throw Error('plaintext leak');
  console.log('SEALED root='+s.root+' carBytes='+s.bytes.length+' pid='+process.pid+' waiting for SIGKILL');
  fs.writeFileSync(path.join(dir,'enc-saved.flag'),'ok\n');setInterval(()=>{},1e6);
}else{
  const e=JSON.parse(fs.readFileSync(path.join(dir,'expected-enc.json')));const bytes=new Uint8Array(fs.readFileSync(path.join(dir,'snapshot.car')));
  if(sha(bytes)!==e.carSha256)throw Error('car hash');
  const rows=await core.openSnapshot(fs.readFileSync(path.join(dir,'record.txt'),'utf8'),secret,fs.readFileSync(path.join(dir,'root.txt'),'utf8'),bytes);
  const jv=Object.fromEntries(fs.readFileSync(path.join(javaDir,'expected-java.txt'),'utf8').trim().split('\n').map(l=>l.split(' ')).map(([n,,h])=>[n,h]));
  let pass=1;if(rows.length!==3)throw Error('row count');pass++;
  for(const x of e.items){const r=Array.from(rows).find(r=>r.path===x.path);const b=Buffer.from(r.bytes);const orig=src(x.path.split('/')[1]);
    if(!b.equals(Buffer.from(orig)))throw Error('bytes '+x.path);pass++;
    if(b.length!==x.size||sha(b)!==x.sha256||cid(b)!==x.cid||jv[x.path.split('/')[1]]!==x.sha256)throw Error('hash/cid '+x.path);pass++;
    console.log('OPEN '+x.path+' bytes='+b.length+' sha256='+x.sha256+' cid='+x.cid+' match=byte+sha+cid');}
  let refused=0;const bad=bytes.slice();bad[bad.length-1]^=1;try{await core.openSnapshot(fs.readFileSync(path.join(dir,'record.txt'),'utf8'),secret,e.root,bad);}catch{refused=1;}
  if(!refused)throw Error('corrupt CAR accepted');pass++;
  console.log('ENC READBACK PASS '+pass+'/9 (car sha, row count, 3x bytes, 3x sha+cid, corrupt-refusal)');
}
