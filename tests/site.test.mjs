import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {projects,profile} from '../src/projects.mjs';
import {datasetPath} from '../src/dataset.mjs';
import {photosPath} from '../src/photos.mjs';
import {photos} from '../src/photo-data.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
async function walk(path){let files=[];for(const f of await readdir(path,{withFileTypes:true})){const target=join(path,f.name);files.push(...(f.isDirectory()?await walk(target):[target]));}return files;}
test('Every generated destination and local resource resolves, including fragment links',async()=>{
 for(const file of (await walk(root)).filter(x=>x.endsWith('.html'))){
  const html=await readFile(file,'utf8');
  for(const [,value] of html.matchAll(/(?:href|src)="([^"\s]+)"/g)){
   if(/^(https?:|mailto:|data:)/.test(value))continue;
   const [path,fragment]=value.split('#');
   let target=path?resolve(dirname(file),path):file;
   const s=await stat(target).catch(()=>null);assert.ok(s,`${file}: missing ${value}`);
   if(s.isDirectory())target=join(target,'index.html');
   await stat(target);
   if(fragment){const body=await readFile(target,'utf8');assert.ok(body.includes(`id="${fragment}"`),`${file}: missing fragment ${value}`);}
  }
 }
});
test('All project pages have meaningful static content, metadata and one H1',async()=>{
 const canonicals=new Set();
 for(const path of ['index.html',datasetPath+'index.html',photosPath+'index.html',...projects.map(p=>`projects/${p.id}/index.html`)]){
  const html=await readFile(join(root,path),'utf8');
  assert.equal((html.match(/<h1\b/g)||[]).length,1,path);
  for(const token of ['<main','name="description"','property="og:image"','name="twitter:card"','application/ld+json','class="skip-link"'])assert.ok(html.includes(token),path+': '+token);
  assert.ok(!html.includes('user-scalable=no'));assert.ok(!html.includes('href="#"'));
  const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1];assert.ok(!canonicals.has(canonical));canonicals.add(canonical);
  for(const img of html.matchAll(/<img\b[^>]*>/g)){assert.match(img[0],/alt="[^"]+"/);assert.match(img[0],/width="\d+"/);assert.match(img[0],/height="\d+"/);}
  for(const a of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g))assert.match(a[0],/rel="noopener noreferrer"/);
 }
});

test('Event photographs are discoverable through visible content, structured data and sitemap',async()=>{
 const html=await readFile(join(root,photosPath,'index.html'),'utf8');
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
 assert.equal(data['@type'],'ImageGallery');
 const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');
 for(const photo of photos){
  assert.ok(html.includes(photo.file));
  assert.ok(sitemap.includes(profile.site+'assets/photos/'+photo.file));
  assert.ok(data.image.some(image=>image.contentUrl.endsWith(photo.file)&&image.about.name===profile.name));
 }
});
test('Project covers are available in the gallery, share previews and work index', async()=>{
 const catalog=await readFile(join(root,'work/index.html'),'utf8');
 const flight=JSON.parse(await readFile(join(root,'assets/flight-collections.json'),'utf8'));
 const covers=new Set();
 for (const p of projects) {
  const html=await readFile(join(root,'projects',p.id,'index.html'),'utf8');
  assert.ok(html.includes('src="../../assets/images/'+p.image+'"'));
  assert.ok(html.includes('property="og:image" content="'+profile.site+p.shareImage+'"'));
  assert.ok(p.gallery.length && p.gallery.every(item=>item.src!==p.image));
  covers.add(p.image);
 }
 for(const key of ['systems','software','websites']) for(const item of flight[key]) {
  assert.ok(item.image && catalog.includes('src="../assets/images/'+item.image+'"'), item.id);
  covers.add(item.image);
 }
 assert.equal(covers.size,36);
});
test('Production payload is bounded and curated content has evidence',async()=>{
 assert.equal(projects.length,10);assert.equal(projects.find(p=>p.id==='quorum')?.demo,'https://youtu.be/edIv4YOz38I');assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);
 for(const p of projects){assert.ok(p.sources.length);assert.ok(p.problem&&p.solution&&p.role&&p.limits);if(p.repo)assert.match(p.repo,/^https:\/\/(github.com|drive.google.com)\//);}
 assert.ok((await stat(join(root,'assets/site.js'))).size<8000,'Keep enhancement JavaScript small');
 assert.ok((await stat(join(root,'index.html'))).size<52*1024,'Keep homepage HTML below 52 KiB');
 const sitemap=await readFile(join(root,'sitemap.xml'),'utf8');assert.ok(sitemap.includes(profile.site));
 assert.ok((await stat(join(root,'assets/social-preview.png'))).size>0,'Social preview must exist');
 for(const p of projects)assert.ok(sitemap.includes(`projects/${p.id}/`));
});

test('Certificate archive and home preview agree', async()=>{
 const {certificates}=await import('../src/certificates.mjs');
 const archive=await readFile(join(root,'certificates/index.html'),'utf8');
 const home=await readFile(join(root,'index.html'),'utf8');
 assert.equal(new Set(certificates.map(c=>c.id)).size,18);
 for(const c of certificates) assert.ok(archive.includes('id="'+c.id+'"'));
 for(const c of certificates.slice(0,8)) assert.ok(home.includes('href="certificates/#'+c.id+'"'));
 assert.ok(certificates.find(c=>c.id==='redcypher').url.includes('67c0c556'));
 assert.ok(!home.includes('67c0c556'));
 assert.ok(home.includes('assets/monogram.js'));
});
