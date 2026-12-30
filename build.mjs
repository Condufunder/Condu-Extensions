// SPDX-License-Identifier: GPL-3.0-only
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {Script} from 'node:vm'
import {join} from 'node:path'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read = file => readFileSync(file,'utf8')
const write = (file,data) => writeFileSync(file,data)
const json = obj => JSON.stringify(obj,null,2)+'\n'
const repo = 'https://condufunder.github.io/Condu-Extensions'
const name = 'Condu’s Extensions'
const comicVersion = '2.2.5', readerVersion = '2.0.1', manhwaVersion = '1.4.0'
// Each release keeps its original image format and immutable page URLs.
const panelRoot = revision => 'https://raw.githubusercontent.com/Condufunder/Condu-Extensions/'+revision+'/ConduManhwa/panels/'
const editions = [
  {first:1, last:200, name:'Panel Edition 2', ext:'webp', pages:4559,
    root:panelRoot('a23af153fb66f9a10ea89676775c4e7df812e13c')},
  {first:201, last:250, name:'Panel Edition 4', ext:'jpg', pages:801,
    root:panelRoot('9d0cd1a9416bd9a42db88d7cc07acdd61d40509a')}
]
const author = {name:'Condufunder',github:'https://github.com/Condufunder'}
const sources = [
  {name:'ComixTo Plus',description:'Find recommendations, hide seen titles, choose chapter groups and translate descriptions.',
   version:comicVersion,icon:'icon.png',language:'en',contentRating:'MATURE',capabilities:[1,16,4,64,32],
   badges:[{label:'Groups',backgroundColor:'#136996',textColor:'#FFFFFF'}],developers:[author],id:'ComixToPlus'},
  {name:'Ranobes Reader',description:'Light novels in native text or image pages with shared themes and custom colors.',
   version:readerVersion,icon:'icon.png',language:'en',contentRating:'ADULT',capabilities:[1,16,4,64,32],
   badges:[{label:'Novel',backgroundColor:'#34745B',textColor:'#FFFFFF'}],developers:[author],id:'RanobesReader'},
  {name:'Condu manhwa',description:'Read chapters 1–250 of Reverend Insanity, an unofficial vertical comic. Now includes chapters 201–250 from Panel Edition 4.',
   version:manhwaVersion,icon:'icon.png',language:'en',contentRating:'MATURE',capabilities:[1,4,64],
   badges:[{label:'Vertical',backgroundColor:'#604F92',textColor:'#FFFFFF'}],developers:[author],id:'ConduManhwa'}
]
const manifest = {
  buildTime:'2026-12-30T09:29:43.000Z',
  builtWith:{toolchain:'1.0.0-alpha.95',types:'1.0.0-alpha.95'},
  repository:{name,description:'Comics and light novels for Paperback 0.9.'},sources
}
async function input(file,path,digest) {
  let bytes
  if (process.argv[2]) bytes=readFileSync(join(process.argv[2],file))
  else {
    const res=await fetch('https://raw.githubusercontent.com/'+path,{signal:AbortSignal.timeout(45000)})
    if (!res.ok) throw Error('Input unavailable: '+file+' HTTP '+res.status)
    bytes=Buffer.from(await res.arrayBuffer())
  }
  if (createHash('sha256').update(bytes).digest('hex')!==digest) throw Error('Unexpected input: '+file)
  return bytes.toString('utf8')
}
const [comic,novel,legacy] = await Promise.all([
  input('comix.js','Nicartjay/PaperbackExt/fe1118a53ce3e99ef2a6557ec3f9160534e89858/0.9/stable/Comix/index.js',
    '16373509be6652ce12ff8a229ba32e6a43e8ff0a4342f82d9f3145c5ec8a8aed'),
  input('ranobes.js','PoppingMangoSources/general-extensions-mangago/57d73e5d3ee25329e186fc0da3fa811643e1b318/0.9/test/Ranobes/index.js',
    '6f4b9a180ab4fe92faa4efa0f95a2d72cb451d81dd3cdfaf914e2a7d992b53e5'),
  input('renderer.js','Condufunder/Ranobes-Reader/539f396e36691fec613623c586d4f42f421d4208/RanobesReader/source.js',
    'c68d3e79a208fac837a39d4ee218c6e82022bfc61736a1a54a1b48192f9677e6')
])
function once(str,pattern,value) {
  const index=str.indexOf(pattern)
  if (index<0 || index!==str.lastIndexOf(pattern)) throw Error('Unexpected upstream layout: '+pattern)
  return str.slice(0,index)+value+str.slice(index+pattern.length)
}
const forms = read('forms.js')
const banner = version => '// Condufunder | Paperback 0.9 | '+version+' | adapted '+(version===comicVersion?'2026-12-29':'2026-12-27')+' | GPL-3.0-only\n'
const comment = text => '/*\n'+text.replaceAll('*/','* /')+'\n*/\n'
// Keep the original mapping and expose the release metadata to Plus.
const comix = once(comic,'version:l,volume:0,chapNum:a.number,publishDate:this.parseRelativeDate(a.createdAtFormatted??``),langCode:`🇬🇧`',
 'version:l,plusId:String(a.id),plusTitle:a.name,plusGroup:a.group?.name?.trim()||(a.isOfficial?"Official":""),volume:a.volume||void 0,chapNum:a.number,publishDate:this.parseRelativeDate(a.createdAtFormatted??``),langCode:a.language||"en"')
const chapterView='('+read('ComixToPlus/chapter-list.js')+')'
const pageView='('+read('ComixToPlus/reader-pages.js')+')'
new Script(chapterView)
new Script(pageView)
const c = [
  banner(comicVersion)+'// Comix by Nicartjay and keiyoushi, with Plus chapter selection and settings.',
  comment(read('ComixToPlus/NOTICE.txt')),comix,
  'source=(function(base){\n"use strict";',forms,
  read('ComixToPlus/chapters.mjs').replace(/^export function /gm,'function '),
  read('ComixToPlus/translations.js'),
  read('ComixToPlus/recommendations.js'),
  'const chapterView='+JSON.stringify(chapterView)+';',
  'const pageView='+JSON.stringify(pageView)+';',
  read('ComixToPlus/chapter-index.js'),
  read('ComixToPlus/plus.js'),'})(source.Comix);'
].join('\n')
// Keep the 0.9 search form, network client, verification screen and parser.
// Expose the already-bundled functions only to the reader in this closure.
const rn = once(once(novel,'},e})({});','},e.readerTools={load:Gu,details:Wd,fetchHtml:gd,searchPath:td,rating:jd},e})({});'),
 'https://poppingmangosources.github.io/general-extensions-mangago/0.9/test/Ranobes/static/icon.png',
 repo+'/RanobesReader/static/icon.png')
const start=legacy.indexOf('const FONT_DATA=')
const end=legacy.indexOf('// SPDX-License-Identifier:',legacy.indexOf('const themes = {'))
if(start<0||end<start) throw Error('Missing font or renderer block')
const renderer=legacy.slice(start,end).replace('const VERSION="1.1.1"','')
const r = [
  banner(readerVersion)+'// Ranobes by Inkdex / Popmango. Extended reader by Condufunder.',
  comment(read('RanobesReader/NOTICES.txt')),rn,
  'source=(function(base,tools){\n"use strict";\nconst REPOSITORY='+JSON.stringify(repo),forms,
  renderer,read('RanobesReader/catalog.js'),read('RanobesReader/reader.js'),
  '})(source.Ranobes,source.readerTools);'
].join('\n')
// Bundle the tiny catalog with the extension. Paperback can open any chapter
// without a chapter-list request or a download of the full archive.
const chapters=JSON.parse(read('ConduManhwa/chapters.json'))
if(chapters.length!==editions.at(-1).last || chapters.some(([n,title,count],i)=>
  n!==i+1 || !title.trim() || !Number.isInteger(count) || count<1 || count>99))
  throw Error('Invalid chapter catalog for Condu manhwa')
for (const [i,edition] of editions.entries()) {
  const rows=chapters.slice(edition.first-1,edition.last)
  if(edition.first!==(i ? editions[i-1].last+1 : 1) ||
     rows.reduce((total,[,,count])=>total+count,0)!==edition.pages)
    throw Error('Invalid chapter range or page count for '+edition.name)
}
const panelReader=once(read('ConduManhwa/reader.js').trimEnd(),'/*EDITIONS*/',JSON.stringify(editions))
const m=once(once(panelReader,'/*REPO*/',JSON.stringify(repo)),
  '/*CHAPTERS*/',JSON.stringify(chapters))
for (const [idx,src] of [c,r,m].entries()) {
  const info=sources[idx], filename=info.id+'/index.js'
  new Script(src,{filename})
  write(filename,src+'\n')
  write(info.id+'/info.json',json(info))
  console.log(info.name,info.version,Buffer.byteLength(src),'bytes')
}
write('versioning.json',json(manifest))
const link='paperback://addRepo?displayName='+encodeURIComponent(name)+'&amp;url='+repo
write('index.html',read('install.html').replaceAll('@@LINK@@',link).replaceAll('@@SITE@@',repo).replaceAll('@@NAME@@',name).replaceAll('@@COMIC@@',comicVersion).replaceAll('@@READER@@',readerVersion).replaceAll('@@MANHWA@@',manhwaVersion).replaceAll('@@PANELS@@',editions[0].root).replaceAll('@@CONTINUATION@@',editions[1].root))

// Package the same catalog separately for Paperback 0.8.
await import('./build-08.mjs')
