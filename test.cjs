// SPDX-License-Identifier: GPL-3.0-only
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync:read } = require('node:fs')
const { PNG } = require('pngjs')
const vm = require('node:vm')
const manifest = require('./versioning.json')
const url = 'https://condufunder.github.io/Condu-Extensions'
const novel = 'RanobesReader', comic = 'ComixToPlus', manhwa='ConduManhwa'
const ab = s=>new TextEncoder().encode(s).buffer
const origin = 'https://ranobes.net'
const title = '/novels/101-cultivation-online.html', head='/cultivation-online-101/'
const entry = num=>({link:origin+head+(100000+num)+'.html',title:'Chapter '+num+': Test '+num,date:'26.12.2026 12:31'})
const payload = info=>'<script id="chapters-data" type="application/json">'+JSON.stringify(info)+'</script><script>window.__DATA__=JSON.parse(document.getElementById("chapters-data").textContent)</script>'
const path = n=>'/chapters/101/'+(n>1?'page/'+n+'/':'')
const article='<div id="arrticle"><p onclick="x()">Hello &amp; <em style="color:red">goodbye</em>.<br>Line</p><div class="pubadx">Advertising</div><script>alert(0)</script><p>End.</p></div>'
const book={mangaId:title,mangaInfo:{primaryTitle:'Test'}}
function run(id, routes={}, state=new Map(), overrides={},clock) {
  const calls=[],registry=new Map(),interceptors=[]
  const Application={
    getState:key=>state.get(key),setState:(value,key)=>state.set(key,value),
    getDefaultUserAgent:async()=> 'Test', decodeHTMLEntities:text=>text,
    arrayBufferToUTF8String:data=>new TextDecoder().decode(data),
    scheduleRequest:async req=>{
      assert.ok(req.url.startsWith(origin+'/'))
      const key=req.url.slice(origin.length)
      calls.push(key)
      const route=routes[key]
      if (!route) throw Error('Missing fixture '+key)
      return [{status:200},ab(route)]
    },
    Selector:(owner,key)=>{
      const token='selector'+registry.size
      registry.set(token,owner[key].bind(owner))
      return token
    },
    registerInterceptor:(...args)=>interceptors.push(args),
    SelectorRegistry:{selector:key=>registry.get(key)}
  }
  Object.assign(Application,overrides)
  const ctx={Application,atob,btoa}
  if(clock) ctx.Date=class extends Date {static now(){return clock()}}
  vm.runInNewContext(read(id+'/index.js','utf8'),ctx,{timeout:3000,codeGeneration:{strings:false,wasm:false}})
  assert.deepEqual(Object.keys(ctx.source),[id])
  const source=ctx.source[id]
  const find=(form,key)=>form.getSections().flatMap(s=>s.items).find(r=>r.id===key)
  const select=async (form,key,want)=>{
    const inner=find(form,key).form
    const row=inner.getSections()[0].items.find(r=>r.title===want)
    assert.ok(row,'Missing choice '+want)
    await registry.get(row.onSelect)()
    assert.equal(find(form,key).value,want)
  }
  const change=(form,key,value)=>registry.get(find(form,key).onValueChange)(value)
  return {source,calls,registry,interceptors,state,find,select,change}
}
test('one named repo, three native extensions and matching install URL',async()=>{
  assert.equal(manifest.repository.name,'Condu’s Extensions')
  const link=read('index.html','utf8').match(/href="(paperback:\/\/addRepo[^"]+)/)[1].replaceAll('&amp;','&')
  const parsed=new URL(link)
  assert.equal(parsed.searchParams.get('displayName'),manifest.repository.name)
  assert.equal(parsed.searchParams.get('url'),url)
  assert.deepEqual(manifest.sources.map(x=>x.id),[comic,novel,manhwa])
  for (const info of manifest.sources){
    assert.deepEqual(info,require('./'+info.id+'/info.json'))
    if (info.id===manhwa) assert.deepEqual(info.capabilities,[1,4,64])
    else assert.ok(info.capabilities.includes(32))
    assert.equal(PNG.sync.read(read(info.id+'/static/'+info.icon)).width,256)
    const {source,interceptors}=run(info.id)
    await source.initialise()
    assert.equal(interceptors.length,info.id===manhwa ? 0 : 3)
    if (info.capabilities.includes(32)) assert.ok((await source.getSettingsForm()).getSections().length)
    assert.doesNotMatch(read(info.id+'/index.js','utf8'),/x-tel-key|telemetry[_.-]|App\.createByteArray|App\.createRawData/i)
  }
})
test('Condu manhwa has a Chapter 1 shortcut and a searchable, distinct comic edition',async()=>{
  const {source,calls}=run(manhwa)
  assert.equal(manifest.sources.find(s=>s.id===manhwa).name,'Condu manhwa')
  assert.match(read('index.html','utf8'),/Condu manhwa <small>v1\.4\.0/)
  const [books,first]=await source.getDiscoverSections()
  assert.equal(books.type,2)
  assert.equal(first.type,3)
  const [book]=(await source.getDiscoverSectionItems(books)).items
  assert.equal(book.title,'Reverend Insanity')
  assert.equal(book.mangaId,'reverend-insanity')
  assert.equal(book.subtitle,'Chapters 1–250 · English')
  assert.equal(book.type,'prominentCarouselItem')
  assert.equal((await source.getDiscoverSectionItems(books,{page:2})).items.length,0)
  assert.equal((await source.getDiscoverSectionItems({id:'unknown'})).items.length,0)
  const manga=await source.getMangaDetails(book.mangaId)
  assert.equal(manga.mangaInfo.contentType,'comic')
  assert.equal(manga.mangaInfo.contentRating,'MATURE')
  assert.equal(manga.mangaInfo.isWebtoon,true)
  assert.equal(manga.mangaInfo.thumbnailUrl,book.imageUrl)
  const [start]=(await source.getDiscoverSectionItems(first)).items
  assert.equal(start.type,'chapterUpdatesCarouselItem')
  assert.equal(start.mangaId,book.mangaId)
  assert.equal(start.chapterId,(await source.getChapters(manga))[0].chapterId)
  assert.equal((await source.getChapterDetails({sourceManga:manga,chapterId:start.chapterId})).pages.length,24)
  for (const title of ['','reverend  insanity','MASTER OF GU','Panel Edition','Panel Edition 2','Panel Edition 4','Fang Yuan','Gu Zhen Ren','蛊真人']) {
    const hits=await source.getSearchResults({title})
    assert.deepEqual(Array.from(hits.items,item=>item.mangaId),[book.mangaId])
  }
  assert.equal((await source.getSearchResults({title:'Other series'})).items.length,0)
  await assert.rejects(source.getMangaDetails('unknown'))
  await assert.rejects(source.getChapterDetails({sourceManga:manga,chapterId:'../../hidden'}))
  assert.equal(calls.length,0)
})
test('Condu manhwa preserves all 200 old chapters and appends 50 more with 801 JPEG pages',async()=>{
  const {source,calls}=run(manhwa)
  const item=(await source.getSearchResults({title:'Reverend Insanity'})).items[0]
  const manga=await source.getMangaDetails(item.mangaId)
  const chapters=await source.getChapters(manga)
  const catalog=require('./ConduManhwa/chapters.json')
  const hash=data=>require('node:crypto').createHash('sha256').update(data).digest('hex')
  assert.equal(hash(JSON.stringify(catalog.slice(0,200))),'3dd08d20c17239dfa22e103c4c4c8404f44a9fb2cdf01cd025bb963ea67f7ef9')
  assert.equal(hash(JSON.stringify(catalog.slice(200))),'9448eb97e283a91a3b1b3d77a2aed2e8c0e313e5d2d29df7d71b682f92a00342')
  assert.equal(chapters.length,250)
  assert.equal(manga.mangaInfo.additionalInfo.Edition,'Panel Edition 2 / Panel Edition 4')
  assert.equal(manga.mangaInfo.additionalInfo.Chapters,'1–250')
  assert.equal(chapters[5].title,'The Road to the Future Will Be Interesting')
  assert.equal(chapters[0].title,'No Regrets')
  assert.equal(chapters[199].title,'The Yellow Dragon River')
  assert.equal(chapters[200].title,'The Price of a Loan')
  assert.equal(chapters[249].title,'His Word')
  const continuation='https://raw.githubusercontent.com/Condufunder/Condu-Extensions/9d0cd1a9416bd9a42db88d7cc07acdd61d40509a/ConduManhwa/panels/'
  assert.ok(read('index.html','utf8').includes('href="'+continuation+'201/01.jpg"'))
  const base='https://raw.githubusercontent.com/Condufunder/Condu-Extensions/a23af153fb66f9a10ea89676775c4e7df812e13c/ConduManhwa/panels/'
  assert.ok(read('index.html','utf8').includes('href="'+base+'001/01.webp"'))
  const urls=new Set(),images=[],newImages=[]
  for(const [i,chapter] of chapters.entries()) {
    const [n,title,count]=catalog[i]
    assert.equal(chapter.chapNum,i+1)
    assert.equal(chapter.sortingIndex,n)
    assert.equal(chapter.title,title)
    const number=String(n).padStart(3,'0')
    const chapterId='ri-'+number
    assert.equal(chapter.chapterId,chapterId)
    const details=await source.getChapterDetails({chapterId,sourceManga:{mangaId:'reverend-insanity'}})
    assert.equal(details.id,chapterId)
    assert.equal(details.mangaId,manga.mangaId)
    assert.equal(details.type,'images')
    assert.equal(details.pages.length,count)
    for (const [j,page] of details.pages.entries()){
      const early=n<=200
      const path=number+'/'+String(j+1).padStart(2,'0')+(early ? '.webp' : '.jpg')
      assert.equal(page,(early ? base : continuation)+path)
      urls.add(page)
      if(!early && process.env.CONDU_PANEL4_DIR){
        const bytes=read(require('node:path').join(process.env.CONDU_PANEL4_DIR,path))
        assert.equal(bytes.readUInt16BE(0),0xffd8)
        assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9)
        newImages.push(hash(bytes))
      }
      if(early && process.env.CONDU_PANEL_DIR){
        const bytes=read(require('node:path').join(process.env.CONDU_PANEL_DIR,path))
        assert.equal(bytes.toString('ascii',0,4),'RIFF')
        assert.equal(bytes.toString('ascii',8,12),'WEBP')
        assert.equal(bytes.readUInt32LE(4)+8,bytes.length)
        images.push(hash(bytes))
      }
    }
  }
  assert.equal(urls.size,5360)
  if(process.env.CONDU_PANEL4_DIR){
    assert.equal(new Set(newImages).size,801)
    assert.equal(hash(newImages.join('\n')),'9c21b110356b3190f6d42c306652ef35bde63f7d68220428ac8421cf9f6cd9c3')
  }
  if(process.env.CONDU_PANEL_DIR){
    assert.equal(new Set(images).size,4559)
    assert.equal(hash(images.join('\n')),'2fd5e6b2e83d9f1c0ab096e72986dc9934dbb2aeeed3962533012b07dd0fbd85')
  }
  assert.equal(calls.length,0)
})
const ch=(id,number,team,volume,language='en')=>({id,number,group:team?{name:team}:null,
  volume,language,createdAtFormatted:'1d',name:'Part '+number})
const series = {mangaId:'abc',mangaInfo:{primaryTitle:'Book'}}
const values=rows=>Array.from(rows,row=>row.chapterId)
test('0.9 Comix ranks teams, fills gaps, returns to favorite and loads real chapter URL',async()=>{
  const {source,find,select,change,state}=run(comic)
  source.fetchBrowse=async()=>({mangas:[{mangaId:'abc-the-book',title:'Book',imageUrl:'cover'}]})
  const results=await source.getSearchResults({title:'Book'})
  assert.equal(results.items[0].mangaId,'abc')
  assert.equal(source.mangaUrl('abc'),'https://comix.li/title/abc-the-book')
  const releases=[ch(9,5,'B'),ch(10,5,'A'),ch(8,4),ch(7,3,'B'),ch(6,3,'A',1),ch(5,2,'B'),
    ch(4,2,'C',1),ch(3,1,'B'),ch(2,1,'A',1),ch(1,1)]
  source.captureChapters=async ()=>releases
  const form=await source.getSettingsForm()
  const rows=await source.getChapters(series)
  assert.deepEqual(values(rows),['9','8','6','4','2'])
  const list=find(form,'series').form
  const sub=find(list,'series_0')
  assert.equal(sub.title,'Book')
  await select(sub.form,'team_0','A')
  await select(sub.form,'team_1','B')
  await change(form,'order','C > A')
  const chosen=await source.getChapters(series)
  assert.deepEqual(values(chosen),['10','8','6','5','2'])
  assert.equal(chosen[1].version,'Ungrouped')
  const reboot=run(comic,{},state).source
  reboot.captureChapters=async()=>releases
  reboot.capturePages=async path=>{
    assert.match(path,/\/title\/abc\/10-chapter-5$/)
    return {items:[{url:'https://example.invalid/001.png'}]}
  }
  const details=await reboot.getChapterDetails(chosen[0])
  assert.equal(details.id,'10')
  assert.equal(details.pages.length,1)
  assert.equal(JSON.parse(state.get('comixtoplus.v1.last'))[0].group,'A')
  await change(sub.form,'show_all',true)
  assert.equal((await source.getChapters(series)).length,10)
  await select(form,'filter','Block listed groups')
  await change(form,'names','A > C')
  assert.equal((await source.getChapters(series)).length,6)
})
test('volumes, decimals, languages, repeat uploads, last group, per-series isolation',async()=>{
  const {source,change}=run(comic)
  source.captureChapters=async()=>[ch(12,1,'A',1),ch(11,1,'A',2),ch(10,1),ch(9,1.5,'B'),ch(8,1.5,'B'),
    ch(7,1.5,'A'),ch(6,1.5,'A',1,'es'),ch(5,0,'B')]
  const form=await source.getSettingsForm()
  const first=await source.getChapters(series)
  assert.deepEqual(values(first),['12','11','10','7','6','5'])
  source.capturePages=async()=>({items:[{url:'https://example.invalid/a.jpg'}]})
  await source.getChapterDetails(first.at(-1))
  assert.deepEqual(values(await source.getChapters(series)),['12','11','10','8','6','5'])
  assert.equal((await source.getChapters({...series,mangaId:'def'}))[3].chapterId,'7')
  await change(form,'follow',false)
  assert.equal((await source.getChapters(series))[3].chapterId,'7')
  await change(form,'one',false)
  assert.equal((await source.getChapters(series)).length,7)
  await change(form,'dedupe',false)
  assert.equal((await source.getChapters(series)).length,8)
})
test('new index, old index, metadata, HTML formatting and constrained links',async()=>{
  const routes={
    [title]:'<h1 class="title">Cultivation Online</h1><div class="r-desription"><div class="cont-text"><div class="moreless__short">First... Read more</div><div class="moreless__full">First and second.</div></div></div>',
    [path(1)]:payload({book_id:101,chapters:[entry(2),entry(1)],pages_count:1,count_all:2}),
    [head+'100002.html']:article
  }
  const {source}=run(novel,routes)
  const details=await source.getMangaDetails(title)
  assert.equal(details.mangaInfo.contentType,'novel')
  assert.equal(details.mangaInfo.synopsis,'First and second.')
  const rows=await source.getChapters(details)
  assert.equal(rows[0].title,'Test 2')
  assert.equal(rows[0].publishDate.toISOString(),'2026-12-26T12:31:00.000Z')
  const out=await source.getChapterDetails(rows[0])
  assert.equal(out.type,'html')
  assert.match(out.html,/<em>goodbye<\/em>/)
  assert.match(out.html,/Hello &amp;/)
  assert.match(out.html,/<br\s*\/>/)
  assert.doesNotMatch(out.html,/script|alert|onclick|Advertising|color:red/)
  routes[path(1)]='<script>window.__DATA__ = '+JSON.stringify({chapters:[entry(1)]})+'</script>'
  assert.equal((await source.getChapters(details))[0].chapNum,1)
  routes[path(1)]=payload({chapters:[{...entry(1),link:'https://other.invalid'+head+'100001.html'}]})
  await assert.rejects(source.getChapters(details),/invalid chapter link/)
  await assert.rejects(source.getMangaDetails('https://other.invalid'+title),/Invalid/)
})
test('2,787-entry index fetches three boundaries and resolves middle entries across restarts',async()=>{
  const routes={}
  for(let n=1;n<=112;n++){
    const size=n===1?13:n===112?24:25
    const start=n===1?2787:2774-(n-2)*25
    routes[path(n)]=payload({book_id:101,chapters:Array.from({length:size},(_,j)=>entry(start-j)),count_all:2787,pages_count:112,cstart:n})
  }
  const {source,calls,state}=run(novel,routes)
  const rows=await source.getChapters(book)
  assert.equal(rows.length,2787)
  assert.equal(new Set(values(rows)).size,2787)
  assert.deepEqual(calls,[path(1),path(2),path(112)])
  const next=run(novel,routes,state)
  for(const num of [1,24,25,49,50,1375,2749,2750,2774,2775,2787]){
    const link=entry(num).link.slice(origin.length)
    routes[link]=article
    const out=await next.source.getChapterDetails(rows[2787-num])
    assert.equal(next.calls.at(-1),link)
    assert.equal(out.id,'rn-pos-101-'+num)
    assert.ok(out.html.includes('Test '+num+'</h3>'))
  }
  assert.equal(next.calls.filter(x=>x===path(111)).length,1)
  await assert.rejects(next.source.getChapterDetails({...rows[0],chapterId:'rn-pos-908-2'}),/another novel/)
})
test('both modes share all four palettes and custom colors, image bytes survive restart',async()=>{
  const {source,select,change,state,find,calls}=run(novel)
  const form=await source.getSettingsForm()
  const id='reader-preview'
  const preview=async()=>{
    const manga=await source.getMangaDetails(id)
    const [chapter]=await source.getChapters(manga)
    return [manga.mangaInfo.contentType,await source.getChapterDetails(chapter)]
  }
  for(const [theme,bg,fg] of [['Dark AMOLED','19191a','cccccc'],['Dark Green','474747','cccccc'],
    ['Dark Blue','2d3649','bec3ce'],['Green','ffffff','1a1a1a'],['Custom colors','041627','efdcbe']]){
    await select(form,'theme',theme)
    if(theme==='Custom colors'){
      await change(form,'bg','#041627')
      await change(form,'fg','efdcbe')
    }
    await select(form,'mode','Text')
    const [kind,text]=await preview()
    assert.equal(kind,'novel')
    assert.equal(text.type,'html')
    assert.ok(text.html.includes('#'+bg))
    assert.ok(text.html.includes('#'+fg))
    assert.ok(text.html.includes('The Last Lantern'))
    await select(form,'mode','Images')
    const [next,image]=await preview()
    assert.equal(next,'comic')
    assert.ok(image.pages.length)
    assert.equal(image.html,undefined)
    const req={url:image.pages[0],headers:{cookie:'do not share'}}
    assert.ok(req.url.startsWith(url+'/RanobesReader/static/page.png?rn='))
    assert.doesNotMatch(req.url,/reader-preview|Lantern/)
    const again=run(novel,{},state)
    await again.source.initialise()
    const [,onRequest,onResponse]=again.interceptors.find(([id])=>id==='ranobes-interceptor')
    const request=await again.registry.get(onRequest)(req)
    assert.equal(request.headers.cookie,undefined)
    const data=await again.registry.get(onResponse)(request,{status:200},new ArrayBuffer(1))
    const png=PNG.sync.read(Buffer.from(data),{checkCRC:true})
    assert.equal(png.data.subarray(0,3).toString('hex'),bg)
    assert.ok(png.data.includes(Buffer.from(fg+'ff','hex')))
    assert.equal(png.width,1040)
  }
  assert.equal(calls.length,0)
  assert.equal(find(form,'styled'),undefined)
  await select(form,'mode','Text')
  await change(form,'styled',false)
  assert.doesNotMatch((await preview())[1].html,/<style|style=/)
  await change(form,'styled',true)
  await change(form,'bg','efdcbe')
  await assert.rejects(preview(),/different custom colors/)
})
test('a real-format article renders multiple pages, cache clearing, text layout changes',async()=>{
  const routes={[head+'500.html']:'<div id="arrticle">'+'<p>It was a sunny afternoon at the lake.</p>'.repeat(130)+'</div>'}
  const {source,find,select,registry}=run(novel,routes)
  const form=await source.getSettingsForm()
  const chapter={chapterId:head+'500.html',sourceManga:book}
  await select(form,'face','Serif')
  await select(form,'size','22')
  await select(form,'leading','Relaxed')
  const {html}=await source.getChapterDetails(chapter)
  assert.ok(html.includes('Georgia,serif')&&html.includes('22px')&&html.includes('1.75'))
  await select(form,'mode','Images')
  const {pages}=await source.getChapterDetails(chapter)
  assert.ok(pages.length>4)
  const render=i=>source.requestManager.interceptResponse({url:pages[i]},{status:200})
  const img=PNG.sync.read(Buffer.from(await render(pages.length-1)))
  assert.equal(img.width,850)
  await registry.get(find(form,'clear').onSelect)()
  await assert.rejects(render(0),/expired/)
})
test('Latest Updates, Most Popular, title search, direct URL and local preview',async()=>{
  const card=n=>'<article class="block story shortstory"><figure class="cover"><img src="/uploads/a.jpg"></figure><h2 class="title"><a href="/novels/'+n+'-book.html">Book '+n+'</a></h2><div class="up_label"><time data-ago="'+n+'">now</time></div><span class="meta_author" title="Unique views: 19000"></span></article>'
  const update='<div class="block story_line story_line-img"><a href="'+head+'200.html"><h3 class="title">Test</h3><i class="image cover" style="background-image:url(/uploads/test.jpg)"></i><span class="subtitle">Chapter 40</span></a></div>'
  const routes={'/updates/':update+update,'/f/sort=news_read/order=desc/':card(1)+card(3),
    '/f/l.title=Book/':card(1)+card(3),[title]:'<h1 class="title">Test</h1>'}
  const {source,select,calls}=run(novel,routes)
  assert.equal((await source.getSearchResults({title:'Reader Preview'})).items[0].mangaId,'rn-text/reader-preview')
  assert.equal(calls.length,0)
  assert.equal((await source.getDiscoverSections())[0].title,'Latest Updates')
  const latest=await source.getSearchResults({title:''})
  assert.equal(latest.items.length,1)
  assert.equal(latest.items[0].mangaId,'rn-text'+title)
  const popular=await source.getDiscoverSectionItems({id:'popular'})
  assert.equal(popular.items[0].subtitle,'Text · 19,000 views')
  assert.equal(popular.items[0].type,'prominentCarouselItem')
  const form=await source.getSettingsForm()
  await select(form,'browse','Most Popular')
  assert.equal((await source.getDiscoverSections())[0].title,'Most Popular')
  const byTime=await source.getSearchResults({title:'Book'},undefined,{id:'latest'})
  assert.equal(byTime.items[0].title,'Book 3')
  assert.equal((await source.getSearchResults({title:'Book'})).items[0].title,'Book 1')
  assert.equal((await source.getSearchResults({title:origin+title})).items[0].mangaId,'rn-text'+title)
})

test('saved comic metadata cannot receive HTML, even on a fresh Text install',async()=>{
  const {source}=run(novel)
  const cached={mangaId:'reader-preview',mangaInfo:{primaryTitle:'Preview',contentType:'comic'}}
  const [chapter]=await source.getChapters(cached)
  const rendered=await source.getChapterDetails(chapter)
  assert.equal(rendered.type,'images')
  assert.ok(rendered.pages.length)
  assert.equal(rendered.html,undefined)
  assert.equal(rendered.id,'reader-preview')
  assert.equal(rendered.mangaId,'reader-preview')
})

test('a saved novel still loads HTML after changing the default to Images',async()=>{
  const {source,select}=run(novel)
  const cached={mangaId:'reader-preview',mangaInfo:{primaryTitle:'Preview',contentType:'novel'}}
  const [chapter]=await source.getChapters(cached)
  await select(await source.getSettingsForm(),'mode','Images')
  const rendered=await source.getChapterDetails(chapter)
  assert.equal(rendered.type,'html')
  assert.equal(rendered.pages,undefined)
})

test('Text and Images have distinct stable title and chapter IDs across restarts and format changes',async()=>{
  const routes={
    [title]:'<h1 class="title">Cultivation Online</h1>',
    [path(1)]:payload({book_id:101,chapters:[entry(1)],pages_count:1,count_all:1}),
    [head+'100001.html']:article,
    '/f/l.title=Cultivation+Online/':'<article class="block story shortstory"><figure class="cover"><img src="/uploads/test.jpg"></figure><h2 class="title"><a href="'+title+'">Cultivation Online</a></h2></article>'
  }
  const {source,select,state}=run(novel,routes)
  const lookup = async reader => (await reader.getSearchResults({title:'Cultivation Online'})).items[0]
  const text=await lookup(source)
  assert.notEqual(text.mangaId,title)
  assert.match(text.subtitle,/Text/)
  const textBook=await source.getMangaDetails(text.mangaId)
  assert.equal(textBook.mangaInfo.contentType,'novel')
  const stripped={mangaId:text.mangaId,mangaInfo:{primaryTitle:'Cultivation Online'}}
  const [textChapter]=await source.getChapters(stripped)
  assert.equal(textChapter.sourceManga.mangaInfo.contentType,'novel')
  assert.equal(stripped.mangaInfo.contentType,undefined)
  await select(await source.getSettingsForm(),'mode','Images')
  const {source:reloaded,select:selectAgain}=run(novel,routes,state)
  const image=await lookup(reloaded)
  assert.notEqual(image.mangaId,text.mangaId)
  assert.match(image.subtitle,/Images/)
  assert.equal(textBook.mangaInfo.extras[0].items[0].id,image.mangaId)
  const imgBook=await reloaded.getMangaDetails(image.mangaId)
  assert.equal(imgBook.mangaInfo.contentType,'comic')
  assert.equal(imgBook.mangaInfo.extras[0].items[0].id,text.mangaId)
  assert.equal((await reloaded.getMangaDetails(text.mangaId)).mangaInfo.contentType,'novel')
  const [imageChapter]=await reloaded.getChapters(imgBook)
  assert.notEqual(imageChapter.chapterId,textChapter.chapterId)
  const out=await reloaded.getChapterDetails({...textChapter,sourceManga:stripped})
  assert.equal(out.type,'html')
  assert.equal(out.id,textChapter.chapterId)
  assert.equal(out.mangaId,text.mangaId)
  assert.ok(out.html.includes('Hello &amp;'))
  await selectAgain(await reloaded.getSettingsForm(),'mode','Text')
  const png=await reloaded.getChapterDetails(imageChapter)
  assert.equal(png.type,'images')
  assert.equal(png.id,imageChapter.chapterId)
  assert.equal(png.mangaId,image.mangaId)
  assert.ok(png.pages.length)
  assert.equal((await lookup(reloaded)).mangaId,text.mangaId)
  await assert.rejects(reloaded.getChapterDetails({...imageChapter,sourceManga:textBook}),/format/i)
})

test('long-book chapter 1 keeps its selected format across a settings change and a cold launch',async()=>{
  const routes={[title]:'<h1 class="title">Cultivation Online</h1>',[head+'100001.html']:article}
  for (const [page,start,size] of [[1,2787,13],[2,2774,25],[112,24,24]]) {
    routes[path(page)] = payload({book_id:101,cstart:page,chapters:Array.from({length:size},(_,i)=>entry(start-i)),count_all:2787,pages_count:112})
  }
  const {source,select,state}=run(novel,routes)
  const fromSearch=async s=>(await s.getSearchResults({title:origin+title})).items[0].mangaId
  const textId=await fromSearch(source)
  const manga=await source.getMangaDetails(textId)
  const rows=await source.getChapters(manga)
  assert.equal(rows.length,2787)
  assert.equal(rows.at(-1).chapNum,1)
  assert.equal(rows.at(-1).chapterId,'rn-text/rn-pos-101-1')
  assert.equal(rows.at(-1).sourceManga.mangaInfo.contentType,'novel')
  await select(await source.getSettingsForm(),'mode','Images')
  const cold=run(novel,routes,state)
  const detail=await cold.source.getChapterDetails(JSON.parse(JSON.stringify(rows.at(-1))))
  assert.equal(detail.type,'html')
  assert.equal(detail.mangaId,textId)
  assert.match(detail.html,/Test 1<\/h3>/)
  assert.equal(cold.calls.at(-1),head+'100001.html')
  const id=await fromSearch(cold.source)
  const images=await cold.source.getChapters(await cold.source.getMangaDetails(id))
  assert.equal(images.at(-1).chapterId,'rn-images/rn-pos-101-1')
  assert.equal(images.at(-1).sourceManga.mangaInfo.contentType,'comic')
  assert.equal((await cold.source.getChapterDetails(images.at(-1))).type,'images')
  const legacy={sourceManga:{mangaId:title,mangaInfo:{contentType:'comic'}},chapterId:'rn-pos-101-1'}
  await cold.select(await cold.source.getSettingsForm(),'mode','Text')
  const oldResult=await cold.source.getChapterDetails(legacy)
  assert.equal(oldResult.type,'images')
  assert.equal(oldResult.id,legacy.chapterId)
  assert.equal(oldResult.mangaId,title)
})

test('all preview and discovery paths use the same format and can reopen the alternate reader',async()=>{
  const {source,select}=run(novel)
  const inSearch=async()=> (await source.getSearchResults({title:'Reader Preview'})).items[0]
  const discover=async()=> (await source.getDiscoverSectionItems({id:'sample'})).items[0]
  const text=await inSearch()
  assert.equal((await discover()).mangaId,text.mangaId)
  const book=await source.getMangaDetails(text.mangaId)
  const link=book.mangaInfo.extras[0].items[0]
  const other=await source.getMangaDetails(link.id)
  const [chapter]=await source.getChapters(other)
  assert.equal((await source.getChapterDetails(chapter)).type,'images')
  await select(await source.getSettingsForm(),'mode','Images')
  assert.equal((await inSearch()).mangaId,link.id)
  assert.equal((await discover()).mangaId,link.id)
  assert.equal((await source.getMangaDetails('reader-preview')).mangaInfo.extras[0].items.length,2)
})

// All sessions and network responses below are synthetic. No live site tokens.
const comixHome='https://comix.li/'
const clearance=(patch={})=>({domain:'.comix.li',path:'/',name:'cf_clearance',value:'test-only',
  expires:new Date(Date.now()+60000),...patch})
test('Comix verification survives an empty completion and restart without clearing other site state',async()=>{
  const {source,state}=run(comic)
  const jar=source.cookieStorageInterceptor
  const req={url:comixHome+'title/example',method:'GET'}
  jar.setCookie(clearance({name:'display',value:'dark'}))
  await source.cloudflareBypassCompleted(req,[clearance()],{})
  await source.cloudflareBypassCompleted(req,[],{})
  const restarted=run(comic,{},state).source
  const current=restarted.cookieStorageInterceptor.cookiesForUrl(req.url)
  assert.deepEqual(Array.from(current,c=>c.name).sort(),['cf_clearance','display'])
  const outside=restarted.cookieStorageInterceptor.cookiesForUrl('https://example.invalid/')
  assert.equal(outside.length,0)
  await restarted.cloudflareBypassCompleted(req,[clearance({expires:new Date(0)})],{})
  assert.deepEqual(Array.from(restarted.cookieStorageInterceptor.cookies,c=>c.name),['display'])
  assert.deepEqual(Array.from(run(comic,{},state).source.cookieStorageInterceptor.cookies,c=>c.name),['display'])
})
test('Comix settings open the real site, preserve cancellation and never expose cookie contents',async()=>{
  const {source,state,registry,find}=run(comic)
  const form=await source.getSettingsForm()
  const web=find(form,'open_comix'),status=()=>find(form,'verification_state').value
  assert.equal(web.type,'webViewRow')
  assert.equal(web.request.url,comixHome)
  assert.equal(web.request.method,'GET')
  assert.equal(web.request.headers['user-agent'],'Test')
  assert.equal(status(),'None')
  const done=registry.get(web.onComplete)
  await done([clearance({domain:'unrelated.invalid'}),clearance({name:'login',value:'example-login'})])
  assert.equal(status(),'None')
  assert.equal(source.cookieStorageInterceptor.cookies.length,0)
  const issued=clearance()
  await done([issued])
  assert.equal(status(),'Saved')
  assert.equal(source.cookieStorageInterceptor.cookies[0].expires.getTime(),issued.expires.getTime())
  await registry.get(web.onCancel)()
  await done([])
  assert.equal(status(),'Saved')
  assert.doesNotMatch(JSON.stringify(form.getSections()),/test-only|example-login/)
  const next=run(comic,{},state)
  await next.source.initialise()
  const [,reqHook]=next.interceptors.find(([name])=>name==='cookie_store')
  const req=await next.registry.get(reqHook)({url:comixHome+'images/covers/1.webp',method:'GET'})
  assert.equal(req.cookies.cf_clearance,'test-only')
  const nextForm=await next.source.getSettingsForm()
  assert.equal(next.find(nextForm,'verification_state').value,'Saved')
  await next.registry.get(next.find(nextForm,'forget_check').onSelect)()
  assert.equal(next.find(nextForm,'verification_state').value,'None')
  assert.equal(run(comic,{},state).source.cookieStorageInterceptor.cookies.length,0)
})
test('Comix session-only checks stay temporary, foreign and malformed replies are ignored',async()=>{
  const {source,state,find}=run(comic)
  const form=await source.getSettingsForm()
  const status=()=>find(form,'verification_state').value
  await source.cloudflareBypassCompleted({url:'https://comix.li.example.invalid/'},[clearance()],{})
  await source.cloudflareBypassCompleted({url:comixHome},[clearance({expires:'invalid'})],{})
  assert.equal(status(),'None')
  await source.cloudflareBypassCompleted({url:comixHome},[clearance({expires:undefined})],{})
  assert.equal(status(),'Session only')
  assert.equal(run(comic,{},state).source.cookieStorageInterceptor.cookies.length,0)
})
test('Comix cover links are complete on Home, Search and the title page',async()=>{
  const {source}=run(comic)
  const samples=['/images/covers/one.webp','images/covers/two.webp','//cdn.example/three.webp','https://cdn.example/four.webp']
  const expected=[comixHome+'images/covers/one.webp',comixHome+'images/covers/two.webp','https://cdn.example/three.webp','https://cdn.example/four.webp']
  source.captureBrowse=async()=>({items:samples.map((large,i)=>({title:'Book '+i,url:'/title/a'+i+'-book',poster:{large}})),hasNextPage:false})
  for(const result of [await source.getDiscoverSectionItems({id:'popular'}),await source.getDiscoverSectionItems({id:'latest'}),await source.getSearchResults({title:'Book'})]){
    assert.deepEqual(Array.from(result.items,item=>item.imageUrl),expected)
  }
  const detail={hid:'a0',title:'Book 0',poster:{medium:samples[0]}}
  source.fetchCheerio=async()=>()=>({first:()=>({text:()=>JSON.stringify({queries:{detail:{result:detail}}})})})
  const info=await source.getMangaDetails('a0')
  assert.equal(info.mangaInfo.thumbnailUrl,expected[0])
  assert.equal(info.mangaInfo.primaryTitle,'Book 0')
})
test('Comix reports empty chapter responses, lets a reload recover and keeps the native challenge prompt',async()=>{
  const {source}=run(comic)
  source.captureChapters=async()=>[]
  await assert.rejects(source.getChapters(series),/Open Comix/)
  source.captureChapters=async()=>[ch(1,1,'Example')]
  assert.equal((await source.getChapters(series)).length,1)
  const req={url:comixHome+'title/abc',method:'GET'}
  for(const key of ['cf-mitigated','Cf-Mitigated']) {
    await assert.rejects(source.requestManager.interceptResponse(req,{status:403,headers:{[key]:'challenge'}},ab('')),
      e=>e.type==='cloudflareError' && e.resolutionRequest.url===req.url)
  }
})
test('a stalled chapter request releases the series without retrying in the background',async()=>{
  let finish,attempts=0
  const {source}=run(comic,{},new Map(),{sleep:seconds=>{
    assert.equal(seconds,45)
    return new Promise(resolve=>{finish=resolve})
  }})
  source.captureChapters=async()=>{attempts++;return new Promise(()=>{})}
  const pending=source.getChapters(series)
  const same=source.getChapters(series)
  finish()
  await Promise.all([assert.rejects(pending,/timed out/),assert.rejects(same,/timed out/)])
  assert.equal(attempts,1)
  source.captureChapters=async()=>[ch(1,1,'Example')]
  assert.equal((await source.getChapters(series)).length,1)
})

// Title metadata, translation provider and catalog data are local fixtures.
function comicFixture(data,translate) {
  const calls=[]
  const app=run(comic,{},new Map(),{scheduleRequest:async req=>{
    calls.push(req)
    assert.equal(new URL(req.url).origin,'https://api.mymemory.translated.net')
    const params=new URL(req.url).searchParams
    const response=await translate?.(params.get('q'),params.get('langpair'))
    if(typeof response==='object') return response
    return [{status:200},ab(JSON.stringify({responseStatus:200,responseData:{translatedText:response}}))]
  }})
  const fixture={hid:'a1',title:'Aoku Somero',type:'manga',poster:{medium:'/covers/soccer.jpg'},
    synopsis:'サッカーが好きな二人の兄弟。',altTitles:['蒼く染めろ',' Aoku   Somero ','蒼く染めろ'],...data}
  app.source.fetchCheerio=async()=>()=>({first:()=>({text:()=>JSON.stringify({queries:{detail:{result:fixture}}})})})
  return {...app,requests:calls,fixture}
}
const translationCard=info=>info.extras?.find(section=>section.id==='english-preview')?.items[0]
test('Comix shows the Home lists in order and paginates by the correct date or view count',async()=>{
  const {source}=run(comic)
  let pages=[]
  source.captureBrowse=async url=>{
    const params=new URL(url).searchParams
    const page=Number(params.get('page')||1)
    pages.push(params.get('sort'))
    assert.equal(params.has('q'),false)
    return {items:[{title:'Series',url:'/title/a1-aoku-somero',poster:{medium:'/cover.jpg'}}],hasNextPage:page===1}
  }
  const all=await source.getDiscoverSections()
  assert.deepEqual(Array.from(all,s=>s.title),['Popular','For You','Latest Updates','Recently Added'])
  assert.deepEqual(Array.from(await source.getSortingOptions(),s=>s.id),['relevance','popular','latest','new'])
  for (const s of all) {
    const first=await source.getDiscoverSectionItems(s)
    assert.equal(first.items[0].mangaId,'a1')
    assert.equal(first.items[0].imageUrl,comixHome+'cover.jpg')
    assert.equal(first.items[0].type,'simpleCarouselItem')
    assert.equal(first.metadata.page,2)
    assert.equal((await source.getDiscoverSectionItems(s,first.metadata)).metadata,undefined)
  }
  assert.deepEqual(pages,['views_30d','views_7d','chapter_updated_at','created_at'].flatMap(k=>[k+':desc',k+':desc']))
  assert.equal(source.mangaUrl('a1'),comixHome+'title/a1-aoku-somero')
})
test('alternate names are visible in About and native metadata, with no translation request by default',async()=>{
  const {source,requests,change}=comicFixture({alt_titles:['Also known as','aoku somero'],englishTitle:'Dye Blue, Even If You Die.'})
  const info=(await source.getMangaDetails('a1')).mangaInfo
  assert.deepEqual(Array.from(info.secondaryTitles),['Dye Blue, Even If You Die.','蒼く染めろ','Also known as'])
  assert.match(info.synopsis,/Alternate titles\n• Dye Blue, Even If You Die.\n• 蒼く染めろ\n• Also known as/)
  assert.equal(info.primaryTitle,'Aoku Somero')
  assert.equal(translationCard(info),undefined)
  await change(await source.getSettingsForm(),'showAliases',false)
  const plain=(await source.getMangaDetails('a1')).mangaInfo
  assert.doesNotMatch(plain.synopsis,/Alternate titles/)
  assert.deepEqual(plain.secondaryTitles,info.secondaryTitles)
  assert.equal(requests.length,0)
})
test('opt-in translation card opens an English preview and reuses it on the original series',async()=>{
  const app=comicFixture({},(q,pair)=>{
    assert.equal(pair,'ja|en')
    return q==='蒼く染めろ'?'Dye it blue':'Two brothers love soccer.'
  })
  const {source,requests,change,state,fixture}=app
  const form=await source.getSettingsForm()
  await change(form,'translateCard',true)
  const main=await source.getMangaDetails('a1')
  const card=translationCard(main.mangaInfo)
  assert.match(card.title,/Translate to English/)
  assert.equal(requests.length,0)
  const [preview,twin]=await Promise.all([source.getMangaDetails(card.id),source.getMangaDetails(card.id)])
  assert.equal(preview.mangaId,card.id)
  assert.equal((await source.getChapters(preview)).length,0)
  assert.match(twin.mangaInfo.synopsis,/Two brothers love soccer./)
  assert.match(preview.mangaInfo.synopsis,/Dye it blue/)
  assert.match(preview.mangaInfo.synopsis,/サッカー/)
  assert.equal(requests.length,2)
  const original=await source.getMangaDetails('a1')
  assert.equal(original.mangaId,'a1')
  assert.equal(original.mangaInfo.primaryTitle,'Aoku Somero')
  assert.match(original.mangaInfo.synopsis,/Two brothers love soccer./)
  assert.ok(original.mangaInfo.secondaryTitles.includes('Dye it blue'))
  assert.equal(original.mangaInfo.shareUrl,comixHome+'title/a1')
  const cold=run(comic,{},state)
  cold.source.fetchCheerio=source.fetchCheerio
  assert.match((await cold.source.getMangaDetails('a1')).mangaInfo.synopsis,/Two brothers/)
  fixture.synopsis='新しい説明。'
  assert.doesNotMatch((await source.getMangaDetails('a1')).mangaInfo.synopsis,/Two brothers/)
  assert.equal(requests.length,2)
})
const academyTitle="The Academy's Genius Swordsman"
const academySlug='z7x3-the-academys-genius-swordsman'
const academyQuery='academy’s genius sword'
const academyUrl='https://comix.li/browse?q=academy%E2%80%99s+genius+sword&sort=relevance%3Adesc'
const academyItem={hid:'z7x3',url:'/title/'+academySlug,title:academyTitle,poster:{medium:'/cover.jpg'}}
test('the exact phone query uses the live Comix Browse URL and a new search restarts on page 1',async()=>{
  const {source}=run(comic)
  const calls=[]
  source.captureBrowse=async url=>{
    calls.push(url)
    const q=new URL(url).searchParams.get('q')
    const match=q===academyQuery ? academyItem : {hid:'other',title:q||'Latest'}
    return {items:[match],hasNextPage:true}
  }
  const first=await source.getSearchResults({title:' '+academyQuery+' '})
  assert.equal(calls[0],academyUrl)
  assert.equal(first.items[0].title,academyTitle)
  assert.equal(first.items[0].mangaId,'z7x3')
  assert.equal(source.mangaUrl('z7x3'),comixHome+'title/'+academySlug)
  assert.equal((await source.getSortingOptions())[0].label,'Best Match')
  const range={title:academyQuery,metadata:{searchMeta:{minChap:'20',maxChap:'300'}}}
  const filtered=await source.getSearchResults(range,first.metadata)
  assert.equal(calls[1],academyUrl+'&min_chap=20&max_chap=300')
  await source.getSearchResults(range,filtered.metadata)
  assert.equal(calls[2],calls[1]+'&page=2')
  const other=await source.getSearchResults({title:'A + B & 日本'},first.metadata)
  assert.equal(other.items[0].title,'A + B & 日本')
  assert.doesNotMatch(calls[3],/page=|keyword|order%5B/)
  await source.getSearchResults({title:'A'},first.metadata,{id:'new'})
  assert.equal(new URL(calls[4]).searchParams.get('sort'),'created_at:desc')
  await assert.rejects(source.getSearchResults({title:'Book',metadata:{searchMeta:{minChap:'50',maxChap:'1'}}}),/Minimum/)
  assert.equal(calls.length,5)
})
test('preferred names, custom names and reset work before chapters load and persist on Search and Home',async()=>{
  const roman='Academy ui Cheonjae Kaljabi'
  const {source,find,select,state,change}=comicFixture({hid:'z7x3',type:'manhwa',title:roman,altTitles:[academyTitle,'아카데미의 천재칼잡이'],synopsis:''})
  source.captureBrowse=async()=>({items:[{...academyItem,title:roman}],hasNextPage:false})
  const direct=await source.getSearchResults({title:'https://comix.to/title/'+academySlug+'?a=1'})
  assert.equal(direct.items[0].title,roman)
  assert.equal(source.mangaUrl('z7x3'),comixHome+'title/'+academySlug)
  const settings=await source.getSettingsForm()
  const getSeries=()=>find(find(settings,'series').form,'series_0').form
  await select(getSeries(),'preferred',academyTitle)
  const book=await source.getMangaDetails('z7x3')
  assert.equal(book.mangaInfo.primaryTitle,academyTitle)
  assert.deepEqual(Array.from(book.mangaInfo.secondaryTitles),[roman,'아카데미의 천재칼잡이'])
  assert.equal(book.mangaInfo.synopsis,'Alternate titles\n• '+roman+'\n• 아카데미의 천재칼잡이')
  const fresh=run(comic,{},state).source
  fresh.captureBrowse=source.captureBrowse
  assert.equal((await fresh.getSearchResults({title:academyQuery})).items[0].title,academyTitle)
  assert.equal((await fresh.getDiscoverSectionItems({id:'popular'})).items[0].title,academyTitle)
  await change(getSeries(),'customTitle','  My Sword   Series ')
  assert.equal((await source.getMangaDetails('z7x3')).mangaInfo.primaryTitle,'My Sword Series')
  await select(getSeries(),'preferred','Comix default')
  assert.equal((await source.getMangaDetails('z7x3')).mangaInfo.primaryTitle,roman)
})
test('manual translation is isolated from preferred names, cookies, scanlator choices and chapter IDs',async()=>{
  const data={title:'原題',synopsis:'試合に勝つ。',altTitles:['An English alias']}
  const {source,find,select,change,registry,requests,interceptors}=comicFixture(data,
    q=>q===data.title?'Original Title':'Win the match.')
  await source.initialise()
  source.cookieStorageInterceptor.setCookie(clearance())
  const form=await source.getSettingsForm()
  await change(form,'translateCard',true)
  const original=await source.getMangaDetails('a1')
  const oldCard=translationCard(original.mangaInfo)
  source.captureChapters=async()=>[ch(1,1,'Alpha'),ch(2,1,'Beta')]
  await source.getChapters(original)
  const prefs=find(find(form,'series').form,'series_0').form
  await select(prefs,'team_0','Beta')
  await change(prefs,'customTitle','Only on this phone')
  await registry.get(find(prefs,'translate').onSelect)()
  assert.equal(requests.length,2)
  for (const initial of requests) {
    const u=new URL(initial.url)
    assert.equal(u.pathname,'/get')
    assert.deepEqual([...u.searchParams.keys()],['langpair','q'])
    assert.ok([data.title,data.synopsis].includes(u.searchParams.get('q')))
    let req={...initial,headers:{referer:comixHome},cookies:{cf_clearance:'test-only'}}
    for (const [,hook] of interceptors) req=await registry.get(hook)(req)
    assert.equal(req.headers.referer,undefined)
    assert.equal(req.cookies?.cf_clearance,undefined)
    assert.doesNotMatch(JSON.stringify(req),/Only on this phone|test-only|chapter/)
  }
  const updated=await source.getMangaDetails('a1')
  assert.equal(updated.mangaInfo.primaryTitle,'Only on this phone')
  assert.match(updated.mangaInfo.synopsis,/Win the match/)
  await registry.get(find(form,'clearAbout').onSelect)()
  const cleared=await source.getMangaDetails('a1')
  assert.equal(cleared.mangaInfo.primaryTitle,'Only on this phone')
  assert.doesNotMatch(cleared.mangaInfo.synopsis,/Win the match/)
  assert.deepEqual(values(await source.getChapters(cleared)),['2'])
  assert.match((await source.getMangaDetails(oldCard.id)).mangaInfo.synopsis,/out of date/)
  assert.equal(requests.length,2)
  assert.equal(source.cookieStorageInterceptor.cookiesForUrl(comixHome).length,1)
})
test('long paragraphs and emoji split into bounded UTF-8 segments without loss or mixed paragraphs',async()=>{
  const paragraph='走れ⚽️'.repeat(89)+'。🏆'.repeat(37)
  const {source,change,requests}=comicFixture({title:'Fixture',altTitles:[],synopsis:paragraph+'\n\n次の試合。'},()=> 'Test')
  await change(await source.getSettingsForm(),'translateCard',true)
  const card=translationCard((await source.getMangaDetails('a1')).mangaInfo)
  const preview=await source.getMangaDetails(card.id)
  assert.match(preview.mangaInfo.synopsis,/Test/)
  const sent=requests.map(r=>new URL(r.url).searchParams.get('q'))
  assert.ok(sent.length>2)
  assert.equal(sent.pop(),'次の試合。')
  assert.equal(sent.join(''),paragraph)
  for (const text of sent) assert.ok(Buffer.byteLength(text)<=500)
})
test('a failed provider preserves About and supports an explicit language and retry',async()=>{
  let limited=true
  const {source,find,select,change,registry,requests}=comicFixture({altTitles:[],title:'El equipo',synopsis:'Dos hermanos.'},(q,pair)=>{
    assert.equal(pair,'es|en')
    if (limited) return [{status:429},ab('')]
    return q==='El equipo'?'The team':'Two brothers.'
  })
  const settings=await source.getSettingsForm()
  await change(settings,'translateCard',true)
  assert.equal(translationCard((await source.getMangaDetails('a1')).mangaInfo),undefined)
  const prefs=find(find(settings,'series').form,'series_0').form
  await select(prefs,'translateFrom','Spanish')
  const card=translationCard((await source.getMangaDetails('a1')).mangaInfo)
  const failure=await source.getMangaDetails(card.id)
  assert.match(failure.mangaInfo.synopsis,/usage limit/)
  assert.match(failure.mangaInfo.synopsis,/Dos hermanos/)
  assert.equal(requests.length,1)
  limited=false
  const success=await source.getMangaDetails(card.id)
  assert.match(success.mangaInfo.synopsis,/Two brothers/)
  await registry.get(find(prefs,'removeTranslation').onSelect)()
  assert.doesNotMatch((await source.getMangaDetails('a1')).mangaInfo.synopsis,/Two brothers/)
  await change(settings,'translateCard',false)
  assert.equal(translationCard((await source.getMangaDetails('a1')).mangaInfo),undefined)
  await source.getMangaDetails(card.id)
  assert.equal(requests.length,3)
})

// Run the bundled chapter reader against a changing DOM, without any site
// scripts or JSON.parse hooks. Use the bundle's own Cheerio for selectors.
const titleSlug='abc12-test-title'
const titlePath='title/'+titleSlug
const release=(id,n,group='',name='',opts={})=>
  '<li class="mchap-item"><div class="mchap-row" '+(opts.lang?'data-lang="'+opts.lang+'"':'')+'>'+
  '<a class="mchap-row__primary" href="'+(opts.url||'/'+titlePath+'/'+id+'-chapter-'+n)+'">'+
  (opts.vol?'<span class="mchap-row__vol">Vol.'+opts.vol+'</span>':'')+
  '<span class="mchap-row__ch">Ch.'+n+'</span>'+
  (name?'<span class="mchap-row__title">'+name+'</span>':'')+'</a>'+
  '<div class="mchap-row__secondary">'+(group?'<a class="mchap-row__group'+
  (group==='Official'?' is-official':'')+'"><span>'+group+'</span></a>':'')+
  '<span class="mchap-row__time">1yr ago</span></div></div></li>'
function listHtml(rows,pg=1,total=rows.length,pageSize=20) {
  const from=(pg-1)*pageSize+1
  const pages=Math.ceil(total/pageSize)
  return '<section class="mpage__chapters"><h2>Chapters</h2><ul class="mchap-list">'+rows.join('')+'</ul>'+
    (pages>1?'<div class="mchap-foot"><span class="mchap-foot__hint">Showing '+from+' to '+
    Math.min(pg*pageSize,total)+' of '+total+' items</span><nav class="npager" aria-label="Pagination">'+
    '<button class="npager__num is-active" aria-current="page">'+pg+'</button>'+
    (pg<pages?'<button class="npager__num">'+(pg+1)+'</button>':'')+
    (pg+4<pages?'<button aria-label="Next page"></button>':'')+
    '</nav></div>':'')+'</section>'
}
async function chapterSite(pages,options={}) {
  const calls=[],clicks=[],views=[]
  const epoch=Date.now()
  let html='',now=0
  const dom=run(comic,{},new Map(),{scheduleRequest:async()=>[{status:200},ab(html)]}).source
  const parseTrees=pages=>Promise.all(pages.map(page=>{
    html='<html><body>'+page+'</body></html>'
    return dom.fetchCheerio({})
  }))
  const toolbar=(page,order)=>page.replace('<h2>Chapters</h2>',
    '<div class="mchap-toolbar__sort"><button aria-pressed="true" title="Sort by chapter ('+order+')">Chapter</button></div>')
  const normal=await parseTrees(options.sort ? pages.map(p=>toolbar(p,'desc')) : pages)
  let ascending
  if(options.sort) {
    const releases=pages.flatMap(p=>p.match(/<li\b.*?<\/li>/g)).reverse()
    // The oldest page has 20 rows in ascending order, but the last
    // descending page only has 18. Ties can cross the boundary.
    ascending=await parseTrees(pages.map((_,i)=>toolbar(listHtml(
      releases.slice(i*20,i*20+20),i+1,releases.length),'asc')))
  }
  const app=run(comic,{},options.state||new Map(),{
    sleep:options.sleep,
    scheduleRequest:async request=>{
      calls.push(request.url)
      if(calls.length===2 && options.stuck)return new Promise(()=>{})
      if(calls.length===2 && options.error)throw options.error
      return [{status:options.status||200,headers:{}},ab(options.html||'<html><body><main></main></body></html>')]
    },
    executeInWebView:async view=>{
      views.push(view)
      if(options.noResult?.includes(views.length)) return {result:null}
      if(view.inject.includes('window.__comixResult__')) return {result:options.nativeRows||[]}
      let current=Number(new URL(view.source.baseUrl).searchParams.get('page')||1)
      if (options.restartAtFirst && views.length>1) current=1
      let trees=normal,changeAt=0,destination,staleTree,staleUntil=0
      function adapt(el){
        if(!el.length)return null
        return {
          textContent:el.text(),innerText:el.text(),disabled:el.attr('disabled')!==undefined,
          getAttribute:name=>el.attr(name)??null,
          closest:s=>adapt(el.closest(s)),
          querySelector:s=>adapt(el.find(s).first()),
          querySelectorAll:s=>{
            const tree=(staleUntil>now && (s==='.mchap-list .mchap-row'||s.includes('-chapter-'))) ? staleTree(s) : el.find(s)
            return tree.toArray().map(n=>adapt(trees[current-1](n)))
          },
          scrollIntoView(){},
          click(){
            assert.equal(el[0].name,'button')
            if(el.attr('title')==='Sort by chapter (desc)'){
              clicks.push('asc')
              if(options.dropSort) return
              staleTree=trees[current-1]
              staleUntil=now+(options.stale||180)
              current=1
              trees=ascending
              if(options.challengeOnSort)document.title='Just a moment...'
              return
            }
            const label=el.attr('aria-label')
            destination=label==='Last page'?pages.length:label==='Previous page'?current-1:Number(el.text())||current+1
            assert.ok(destination!==current && destination>=1 && destination<=pages.length)
            clicks.push(current)
            if(options.stall===current||(options.dropFirst && clicks.length===1)||
              (views.length===1&&options.stallOnFirst===current)||
              (views.length===2&&options.stallOnSecond===current))return
            changeAt=now+(options.delay||180)
          }
        }
      }
      const document={
        title:options.title||'Test title',
        querySelector:s=>s==='.mpage__chapters' && options.blankViews?.includes(views.length)
          ? null : adapt(trees[current-1](s).first()),
        querySelectorAll:s=>trees[current-1](s).toArray().map(n=>adapt(trees[current-1](n)))
      }
      const ctx={document,URL,location:new URL(view.source.baseUrl),Date:{now:()=>now},
        setTimeout(fn,ms){
          assert.ok(ms>0)
          now+=ms
          assert.ok(now<130000,'unbounded chapter wait')
          if(changeAt&&now>=changeAt){
            staleTree=trees[current-1]
            staleUntil=now+(options.stale||0)
            current=destination
            changeAt=0
          }
          queueMicrotask(fn)
        }}
      ctx.window=ctx
      const bootstrap=view.source.html.match(/<script>(window\.__plusList=[\s\S]*?)<\/script>/)
      if(bootstrap)vm.runInNewContext(bootstrap[1],ctx,{timeout:1000})
      const result=await vm.runInNewContext('(async()=>{'+view.inject+'})()',ctx,{timeout:1000})
      return {result:options.doubleEncoded?JSON.stringify(result):result}
    }
  },()=>epoch+views.length*(options.batchMs||0))
  app.source.fetchBrowse=async()=>({mangas:[{mangaId:titleSlug,title:'Test title'}]})
  const manga=(await app.source.getSearchResults({title:'Test title'})).items[0]
  return {...app,manga,calls,clicks,views}
}
test('Comix reads rendered links, keeps the prologue, decimals, names and release IDs, and ignores recommendations',async()=>{
  const html=listHtml([release(4000096,96),release(3000096,96,'Team A'),
    release(4000087,87,'Official','Example'),release(3000011,'1.1'),release(3000000,0,'Team B','Prologue')])+
    '<aside>'+release(900,123,'Other')+'</aside>'
  const {source,manga,calls,views}=await chapterSite([html])
  const rows=await source.getChapters(manga)
  assert.deepEqual(values(rows),['3000096','4000087','3000011','3000000'])
  assert.deepEqual(Array.from(rows,r=>r.chapNum),[96,87,1.1,0])
  assert.equal(rows[1].title,'Example')
  assert.equal(rows[1].version,'Official')
  assert.equal(rows.at(-1).title,'Prologue')
  assert.ok(rows[0].publishDate.getTime()>0)
  assert.deepEqual(calls,[comixHome+titlePath])
  assert.equal(views.length,1)
  assert.equal(views[0].source.userAgent,'Test')
  source.capturePages=async url=>{
    assert.equal(url,comixHome+titlePath+'/3000000-chapter-0')
    return {items:[{url:'https://example.invalid/test.png'}]}
  }
  await source.getChapterDetails(rows.at(-1))
})
function releasePages(withLast=false) {
  // Real page boundaries with synthetic titles, groups and IDs. Ch. 87
  // straddles pages 1 and 2. The final page has a fractional chapter and 0.
  const counts=[[2,9],[3,4],[4,47],[5,21],[4,1],[5,3],[6,3],[7,7],[1,1],[7,1],[1,1]]
    .flatMap(([count,repetitions])=>Array(repetitions).fill(count))
  const numbers=[...Array.from({length:95},(_,i)=>96-i),1.1,1,0]
  const rows=counts.flatMap((count,i)=>Array.from({length:count},(_,j)=>
    release(900000+i*10+j,numbers[i],j?'Group '+j:'')))
  assert.equal(rows.length,418)
  rows[19]=release(4000087,87,'Official','Example')
  rows[20]=release(3000087,87,'Team A')
  rows[417]=release(3000000,0,'Team B','Prologue')
  return Array.from({length:21},(_,i)=>{
    const html=listHtml(rows.slice(i*20,i*20+20),i+1,418)
    if(!withLast) return html
    const older=i<20?'<button aria-label="Last page"></button>':''
    const newer=i?'<button>'+i+'</button><button aria-label="Previous page"></button>':''
    return html.replace('</nav>',newer+older+'</nav>')
  })
}
test('chapter 66 cutoff: the first view keeps Chapter 1 even if every later view is blank',async()=>{
  const pages=releasePages(true)
  const a=await chapterSite(pages,{sort:true,stallOnFirst:5,blankViews:[2,3],stale:480})
  await a.change(await a.source.getSettingsForm(),'order','Group 5 > Group 1')
  const out=await a.source.getChapters(a.manga)
  assert.equal(out.at(-1).chapNum,0)
  assert.equal(out[0].chapNum,96)
  assert.equal(a.clicks[0],'asc')
  assert.equal(a.find(await a.source.getSettingsForm(),'list_status').value,'Ch. 1 included')
  assert.match(out[0].title,/Partial list/)
  const first=out.find(r=>r.chapNum===1)
  assert.equal(first.chapterId,'900965')
  assert.ok(out.every((r,i)=>i===0 || out[i-1].chapNum>r.chapNum))
  const b=await chapterSite(pages,{sort:true,state:a.state})
  b.source.capturePages=async url=>{
    assert.equal(url,comixHome+titlePath+'/900965-chapter-1')
    return pageExample
  }
  assert.equal((await b.source.getChapterDetails({...first,additionalInfo:undefined})).id,first.chapterId)
  assert.equal(b.calls.length,0)
  const full=await b.source.getChapters(b.manga)
  assert.equal(full.length,98)
  assert.ok(!full.some(r=>/partial/i.test(r.title)))
  const saved=JSON.parse(b.state.get('comixtoplus.v1.index.abc12'))
  assert.equal(saved.next,0)
  assert.equal(new Set(saved.rows.map(row=>row[0])).size,418)
})
test('a 2.2.4 checkpoint ending at 66 repairs the opening without losing the 100 saved releases',async()=>{
  const pages=releasePages(true)
  const old=await chapterSite(releasePages(),{stallOnFirst:5,blankViews:[2,3]})
  const cutoff=await old.source.getChapters(old.manga)
  assert.equal(cutoff.at(-1).chapNum,66)
  assert.equal(old.find(await old.source.getSettingsForm(),'list_status').value,'Starts at Ch. 66')
  const key='comixtoplus.v1.index.abc12'
  const saved=JSON.parse(old.state.get(key))
  assert.equal(saved.rows.length,100)
  saved.tail=0
  delete saved.pinned
  old.state.set(key,JSON.stringify(saved))
  const a=await chapterSite(pages,{state:old.state,sort:true,blankViews:[2,3]})
  const repaired=await a.source.getChapters(a.manga)
  assert.ok(repaired.some(r=>r.chapNum===1))
  assert.ok(repaired.some(r=>r.chapNum===66))
  assert.equal(a.calls[0],comixHome+titlePath)
  assert.deepEqual(JSON.parse(a.state.get(key)).rows.slice(0,100),saved.rows)
  const b=await chapterSite(pages,{sort:true,state:old.state})
  assert.equal((await b.source.getChapters(b.manga)).length,98)
  assert.ok(b.calls[0].endsWith('?page=6'))
})
test('the last list reports a filtered Chapter 1 separately and clearing chapter lists clears that status',async()=>{
  const a=await chapterSite([listHtml([release(31,2,'A'),release(30,1,'B')])])
  const form=await a.source.getSettingsForm()
  await a.select(form,'filter','Only listed groups')
  await a.change(form,'names','A')
  assert.deepEqual(values(await a.source.getChapters(a.manga)),['31'])
  assert.equal(a.find(form,'list_status').value,'Ch. 1 filtered')
  await a.registry.get(a.find(form,'clear_lists').onSelect)()
  assert.equal(a.find(form,'list_status').value,'None')
})
test('upgrading an unfinished list never mixes a different first page of the same size',async()=>{
  const pages=releasePages(true)
  const old=await chapterSite(releasePages(),{stallOnFirst:5,blankViews:[2,3]})
  await old.source.getChapters(old.manga)
  const key='comixtoplus.v1.index.abc12'
  const saved=JSON.parse(old.state.get(key))
  saved.tail=0
  delete saved.pinned
  old.state.set(key,JSON.stringify(saved))
  pages[0]=pages[0].replace('900000-chapter-96','888880-chapter-96')
  const fresh=await chapterSite(pages,{state:old.state,sort:true,noResult:[2,3]})
  const out=await fresh.source.getChapters(fresh.manga)
  assert.ok(out.some(r=>r.chapNum===1))
  assert.ok(!out.some(r=>r.chapNum===66))
  const records=JSON.parse(fresh.state.get(key))
  assert.equal(records.rows[0][0],'888880')
  assert.equal(records.next,2)
})
test('Last works in the first view without a working sort button and verification still stops a refresh',async()=>{
  const pages=releasePages(true)
  for(const sort of [true,false]) {
    const a=await chapterSite(pages,{sort,dropSort:true,blankViews:[2,3],stale:480})
    const out=await a.source.getChapters(a.manga)
    assert.equal(out.at(-1).chapNum,0)
    assert.ok(out.some(r=>r.chapNum===1))
    assert.ok(out.some(r=>r.chapNum===96))
    assert.ok(a.clicks.includes(21))
    assert.match(out[0].title,/Partial list/)
  }
  const b=await chapterSite(pages,{sort:true,challengeOnSort:true})
  await assert.rejects(b.source.getChapters(b.manga),/verification/i)
  assert.equal(b.calls.length,1)
})
test('a stalled middle request returns the verified opening within budget, preserving access errors',{timeout:6000},async()=>{
  const pages=releasePages(true)
  const times=[]
  const a=await chapterSite(pages,{sort:true,stuck:true,batchMs:5600,sleep:async seconds=>{
    times.push(seconds)
    if(seconds===45)return new Promise(()=>{})
  }})
  const out=await a.source.getChapters(a.manga)
  assert.ok(times.some(t=>t>0 && t<=11))
  assert.ok(out.some(r=>r.chapNum===1))
  assert.equal(a.calls.length,2)
  const b=await chapterSite(pages,{sort:true,error:new Error('The request timed out.')})
  assert.ok((await b.source.getChapters(b.manga)).some(r=>r.chapNum===1))
  for(const error of [new Error('HTTP 429'),{type:'cloudflareError'}]){
    const c=await chapterSite(pages,{sort:true,error})
    await assert.rejects(c.source.getChapters(c.manga),e=>e===error)
  }
})
test('21 pages and 418 releases, including a group split across pages and a missed click',async()=>{
  const pages=releasePages()
  const numbers=[...Array.from({length:95},(_,i)=>96-i),1.1,1,0]
  const {source,manga,calls,clicks,change}=await chapterSite(pages,{dropFirst:true})
  await change(await source.getSettingsForm(),'order','Team A > Official')
  const out=await source.getChapters(manga)
  assert.equal(out.length,98)
  assert.deepEqual(Array.from(out,r=>r.chapNum),numbers)
  assert.equal(out.find(r=>r.chapNum===87).chapterId,'3000087')
  assert.equal(out.at(-1).chapterId,'3000000')
  assert.equal(clicks.length,18)
  assert.deepEqual(calls.map(url=>Number(new URL(url).searchParams.get('page')||1)),[1,7,13,19])
  const form=await source.getSettingsForm()
  await change(form,'one',false)
  await change(form,'dedupe',false)
  assert.equal(new Set(values(await source.getChapters(manga))).size,418)
})
test('slow Comix refresh that used to stop at chapter 41 includes the actual chapter 1 upload',async()=>{
  // No clickable sort or Last in this layout. Keep the separate
  // last-page fallback covered for a known-width chapter panel.
  const pages=releasePages(true).map(html=>html.replace('<h2>Chapters</h2>',
    '<div class="mchap-toolbar__sort"></div>').replace('<button aria-label="Last page"></button>',''))
  const a=await chapterSite(pages,{batchMs:8500,stallOnSecond:10})
  const initial=await a.source.getChapters(a.manga)
  const first=initial.find(r=>r.chapNum===1)
  assert.ok(first,'Earliest chapter was '+initial.at(-1).chapNum)
  assert.equal(first.chapterId,'900961')
  assert.equal(initial.at(-1).chapNum,0)
  assert.equal(initial[0].chapNum,96)
  assert.match(initial[0].title,/Partial list/)
  const gap=initial.findIndex((r,i)=>i>0 && initial[i-1].chapNum-r.chapNum>1)
  assert.ok(gap>0)
  assert.match(initial[gap-1].title,/fill the gap/)
  assert.match(initial[gap].title,/fill the gap/)
  assert.deepEqual(a.calls,[comixHome+titlePath,comixHome+titlePath+'?page=21'])
  const b=await chapterSite(pages,{state:a.state})
  b.source.capturePages=async url=>{
    assert.equal(url,comixHome+titlePath+'/900961-chapter-1')
    return pageExample
  }
  const opened=await b.source.getChapterDetails({...first,additionalInfo:undefined})
  assert.equal(opened.id,'900961')
  assert.equal(b.calls.length,0)
  const full=await b.source.getChapters(b.manga)
  assert.equal(full.length,98)
  assert.deepEqual(Array.from(full,r=>r.chapNum),[...Array.from({length:95},(_,i)=>96-i),1.1,1,0])
  assert.ok(!full.some(r=>/partial/i.test(r.title)))
  assert.deepEqual(b.calls.map(u=>new URL(u).searchParams.get('page')),['15','9'])
})
test('a v2.2.3 checkpoint ending at 41 opens the oldest page on upgrade and resumes without duplicates',async()=>{
  const old=await chapterSite(releasePages(),{batchMs:8500,stallOnSecond:10})
  assert.equal((await old.source.getChapters(old.manga)).at(-1).chapNum,41)
  const key='comixtoplus.v1.index.abc12'
  const saved=JSON.parse(old.state.get(key))
  assert.equal(saved.rows.length,200)
  delete saved.tail
  delete saved.pinned
  old.state.set(key,JSON.stringify(saved))
  const a=await chapterSite(releasePages(true),{state:old.state,restartAtFirst:true})
  const out=await a.source.getChapters(a.manga)
  assert.equal(a.calls[0],comixHome+titlePath)
  assert.ok(a.clicks.includes(21))
  assert.equal(out.length,98)
  assert.equal(out.at(-2).chapNum,1)
  assert.equal(new Set(JSON.parse(a.state.get(key)).rows.map(r=>r[0])).size,418)
})
test('Comix reads the beginning in one view even when the first batch uses the entire budget',async()=>{
  const a=await chapterSite(releasePages(true),{batchMs:17000,restartAtFirst:true,stale:360})
  const form=await a.source.getSettingsForm()
  await a.change(form,'order','Group 5 > Group 1')
  const out=await a.source.getChapters(a.manga)
  assert.equal(out.find(r=>r.chapNum===1).chapterId,'900965')
  assert.ok(out.some(r=>r.chapNum===96))
  assert.equal(a.calls.length,1)
  assert.ok(a.clicks.includes(21))
  assert.match(out[0].title,/Partial list/)
})
test('compact Comix pagination with only Previous and a sort control fills the gap exactly',async()=>{
  const pages=releasePages(true).map(html=>html
    .replace('<h2>Chapters</h2>','<div class="mchap-toolbar__sort"></div>')
    .replace('<button aria-label="Last page"></button>','')
    .replace(/<button>\d+<\/button>/g,''))
  const a=await chapterSite(pages)
  const form=await a.source.getSettingsForm()
  await a.change(form,'one',false)
  await a.change(form,'dedupe',false)
  const out=await a.source.getChapters(a.manga)
  assert.deepEqual(a.calls.map(u=>Number(new URL(u).searchParams.get('page')||1)),[1,21,15,9])
  assert.equal(new Set(values(out)).size,418)
  assert.ok(out.every((r,i)=>!i||out[i-1].chapNum>=r.chapNum))
  assert.ok(!out.some(r=>/partial/i.test(r.title)))
})
test('a changed Comix total invalidates both ends before continuing',async()=>{
  const a=await chapterSite(releasePages(true),{batchMs:9000})
  await a.source.getChapters(a.manga)
  const changed=Array.from({length:21},(_,i)=>listHtml(
    Array.from({length:Math.min(20,419-i*20)},(_,j)=>release(10000+i*20+j,419-i*20-j)),i+1,419)
      .replace('</nav>',(i?'<button aria-label="Previous page"></button>':'')+
        (i<20?'<button aria-label="Last page"></button>':'')+'</nav>'))
  const b=await chapterSite(changed,{state:a.state})
  const out=await b.source.getChapters(b.manga)
  assert.deepEqual(values(out),Array.from({length:419},(_,i)=>String(10000+i)))
  assert.equal(b.calls[1],comixHome+titlePath)
})
test('long lists resume at the next page after a WebView batch, without gaps',async()=>{
  const pages=Array.from({length:30},(_,i)=>listHtml([release(101+i,30-i)],i+1,30,1))
  const {source,manga,calls}=await chapterSite(pages,{delay:900})
  const out=await source.getChapters(manga)
  assert.deepEqual(Array.from(out,r=>r.chapNum),Array.from({length:30},(_,i)=>30-i))
  assert.deepEqual(calls.map(url=>Number(new URL(url).searchParams.get('page')||1)),[1,9,17,25])
})
test('a stuck Next control can resume on the exact page without losing earlier releases',async()=>{
  const {source,manga,calls}=await chapterSite([
    listHtml([release(201,2)],1,2,1),listHtml([release(202,1)],2,2,1)
  ],{stall:1})
  assert.deepEqual(values(await source.getChapters(manga)),['201','202'])
  assert.deepEqual(calls,[comixHome+titlePath,comixHome+titlePath+'?page=2'])
})
test('recovers page 6 when both clicks stall on page 5 and the next WebView starts at 1',async()=>{
  const pages=Array.from({length:8},(_,i)=>listHtml([release(901+i,8-i)],i+1,8,1))
  pages[0]=pages[0].replace('</nav>','<button class="npager__num">6</button></nav>')
  const {source,manga,calls,clicks}=await chapterSite(pages,{stallOnFirst:5,restartAtFirst:true})
  const out=await source.getChapters(manga)
  assert.deepEqual(values(out),Array.from({length:8},(_,i)=>String(901+i)))
  assert.deepEqual(calls,[comixHome+titlePath,comixHome+titlePath+'?page=6'])
  assert.deepEqual(clicks,[1,2,3,4,5,5,1,6,7])
})
test('an empty page 6 WebView gets one fresh title view with a verified seek, never an infinite retry',async()=>{
  const pages=Array.from({length:7},(_,i)=>listHtml([release(901+i,7-i)],i+1,7,1))
  for(const blankViews of [[2],[2,3]]) {
    const {source,manga,calls}=await chapterSite(pages,{stallOnFirst:5,blankViews})
    if(blankViews.length===1)
      assert.deepEqual(values(await source.getChapters(manga)),Array.from({length:7},(_,i)=>String(901+i)))
    else {
      const partial=await source.getChapters(manga)
      assert.deepEqual(values(partial),['901','902','903','904','905'])
      assert.match(partial[0].title,/Partial list .*5 of 7/i)
    }
    assert.deepEqual(calls,[comixHome+titlePath,comixHome+titlePath+'?page=6',comixHome+titlePath])
  }
})
test('the active page can update before the prior links disappear on a resumed WebView',async()=>{
  const pages=Array.from({length:8},(_,i)=>listHtml([release(901+i,8-i)],i+1,8,1))
  pages[0]=pages[0].replace('</nav>','<button class="npager__num">6</button></nav>')
  const {source,manga}=await chapterSite(pages,{stallOnFirst:3,stallOnSecond:5,restartAtFirst:true,stale:480})
  assert.deepEqual(values(await source.getChapters(manga)),Array.from({length:8},(_,i)=>String(901+i)))
})
test('a repeated list and links to another title or site cannot produce a partial list',async()=>{
  for (const second of [release(201,2),release(202,1,'','',{url:'/title/def34-test-remake/202-chapter-1'}),
    release(202,1,'','',{url:'https://other.invalid/'+titlePath+'/202-chapter-1'})]){
    const {source,manga,calls}=await chapterSite([listHtml([release(201,2)],1,2,1),listHtml([second],2,2,1)])
    await assert.rejects(source.getChapters(manga),/repeated|unexpected/i)
    assert.ok(calls.length<=2)
  }
})
test('rendered language and volume markers still separate releases',async()=>{
  const {source,manga}=await chapterSite([listHtml([release(31,1,'A','',{vol:1}),
    release(32,1,'A','',{vol:2}),release(33,1,'B','',{vol:1,lang:'es'})])])
  const out=await source.getChapters(manga)
  assert.deepEqual(Array.from(out,r=>[r.volume,r.langCode]),[[1,'en'],[2,'en'],[1,'es']])
})
test('distinguishes a site check, rate limit and a legitimate empty chapter list',async()=>{
  for(const [html,opts,error] of [
    ['<main>Performing security verification</main>',{title:'Just a moment...'},/verification|Cloudflare/i],
    ['',{status:429},/429|too many|rate limit/i],
    ['<section class="mpage__chapters">No chapters found</section>',{},/no chapters (listed|published|available)|lists no chapters/i]
  ]){
    const {source,manga,calls}=await chapterSite([html],opts)
    await assert.rejects(source.getChapters(manga),error)
    assert.equal(calls.length,1)
  }
})
test('an interrupted refresh leaves the previously verified release map usable',async()=>{
  const {source,manga,calls}=await chapterSite([listHtml([release(101,1)])])
  const [chapter]=await source.getChapters(manga)
  source.captureChapters=async()=>{throw Error('incomplete')}
  await assert.rejects(source.getChapters(manga),/incomplete/)
  source.capturePages=async url=>{
    assert.equal(url,comixHome+titlePath+'/101-chapter-1')
    return {items:[{url:'https://example.invalid/page.png'}]}
  }
  const details=await source.getChapterDetails(chapter)
  assert.equal(details.id,'101')
  assert.equal(calls.length,1)
})

const pick=(hid,title,genre,more={})=>({
  hid,title,url:'/title/'+hid+'-series',poster:{medium:'/cover/'+hid+'.jpg'},
  genres:genre?[{title:genre}]:[],...more
})
const weekly=[
  pick('a1','Golden Harbor','Romance'),
  pick('a2','A Small Cafe','Romance'),
  pick('b1','Shadow Trail','Wuxia'),
  pick('b2','Cloud Palace','Wuxia'),
  pick('c1','Last Defense','Sports')
]
const forYou={id:'for-you',type:1}
function recTest(pages=[weekly],state=new Map()) {
  const requests=[]
  let invalidations=0
  const app=run(comic,{},state,{invalidateDiscoverSections:()=>{invalidations++},
    scheduleRequest:async()=>assert.fail('feedback must not issue separate requests')})
  const {source,find,registry}=app
  source.captureBrowse=async url=>{
    requests.push(url)
    const page=Number(new URL(url).searchParams.get('page')||1)
    return {items:pages[page-1]||[],hasNextPage:page<pages.length}
  }
  const settings=async()=>find(await source.getSettingsForm(),'for_you').form
  const suggest=async meta=>source.getDiscoverSectionItems(forYou,meta)
  const setStatus=async(form,id,choice)=>{
    const menu=find(form,'vote_'+id)
    assert.equal(menu?.type,'menuRow')
    const value=menu.items.find(it=>it.title===choice)
    assert.ok(value)
    await registry.get(menu.onSelect)(value.id)
  }
  return {...app,suggest,settings,requests,setStatus,updates:()=>invalidations}
}
const recIDs=page=>Array.from(page.items,x=>x.mangaId)
test('For You begins with weekly results, learns from likes and dislikes, and only sends a catalog URL',async()=>{
  const a=recTest()
  const initial=await a.suggest()
  assert.deepEqual(recIDs(initial),['a1','a2','b1','b2','c1'])
  assert.equal(initial.items[0].imageUrl,'https://comix.li/cover/a1.jpg')
  assert.equal(initial.items[0].type,'simpleCarouselItem')
  const form=await a.settings()
  await a.setStatus(form,'b1','Liked')
  await a.setStatus(form,'a1','Not interested')
  const changed=await a.suggest()
  assert.deepEqual(recIDs(changed),['b2','c1','a2'])
  assert.match(changed.items[0].subtitle,/Wuxia/i)
  assert.equal(a.updates(),2)
  assert.ok(a.requests.every(url=>url===comixHome+'browse?sort=views_7d%3Adesc'))
})
test('Seen survives a restart and a renamed slug, stays neutral, and can be undone in Hidden Titles',async()=>{
  const a=recTest()
  await a.suggest()
  await a.setStatus(await a.settings(),'a1','Seen')
  const modified=[{...weekly[0],title:'New name',url:'/title/a1-new-name'},...weekly.slice(1)]
  const b=recTest([modified],a.state)
  assert.deepEqual(recIDs(await b.suggest()),['a2','b1','b2','c1'])
  const settings=await b.settings(),hidden=b.find(settings,'hidden_titles').form
  assert.equal(b.find(hidden,'vote_a1').value,'seen')
  assert.ok(recIDs(await b.source.getSearchResults({title:'New name'})).includes('a1'))
  for(const id of ['popular','latest','new'])assert.ok(recIDs(await b.source.getDiscoverSectionItems({id})).includes('a1'))
  await b.setStatus(hidden,'a1','Unseen')
  assert.equal(recIDs(await b.suggest())[0],'a1')
  assert.equal(b.find(hidden,'vote_a1'),undefined)
})
test('For You skips seen pages, ignores duplicate IDs on later pages and never hides an unseen title with the same name',async()=>{
  const a=recTest([[weekly[0]],[weekly[0],weekly[1],weekly[1]],[weekly[1],pick('x2',weekly[0].title,'Sci-Fi')]])
  await a.suggest()
  await a.setStatus(await a.settings(),'a1','Seen')
  const first=await a.suggest()
  assert.deepEqual(recIDs(first),['a2'])
  const next=await a.suggest(first.metadata)
  assert.deepEqual(recIDs(next),['x2'])
  assert.equal(next.metadata,undefined)
})
test('For You allows favorite genres, learned preferences, and the entire shelf to be toggled',async()=>{
  const a=recTest()
  const form=await a.settings()
  const fav=a.find(form,'favorite_genres').form
  await a.change(fav,'genre_sports',true)
  assert.equal(recIDs(await a.suggest())[0],'c1')
  await a.change(fav,'genre_sports',false)
  await a.change(form,'show_for_you',false)
  assert.equal((await a.source.getDiscoverSections()).some(s=>s.id===forYou.id),false)
  const before=a.requests.length
  assert.equal((await a.suggest()).items.length,0)
  assert.equal(a.requests.length,before)
  await a.change(form,'show_for_you',true)
  assert.deepEqual(recIDs(await a.suggest()),recIDs({items:weekly.map(m=>({mangaId:m.hid}))}))
})
test('recommendation settings accept recent series, preserve custom names, and never mark a fetch as seen',async()=>{
  const a=recTest()
  a.source.fetchCheerio=async()=>()=>({first:()=>({text:()=>JSON.stringify({queries:{detail:{result:{
    hid:'orig',title:'Example',type:'manhua',genres:[{title:'Wuxia'}],poster:{medium:'/cover.jpg'}
  }}}})})})
  await a.source.getMangaDetails('orig')
  const main=await a.source.getSettingsForm(),form=await a.settings()
  assert.equal(a.find(form,'vote_orig').value,'unseen')
  assert.equal(recIDs(await a.suggest())[0],'b1')
  await a.change(form,'recent_picks',false)
  assert.equal(recIDs(await a.suggest())[0],'a1')
  const sub=a.find(a.find(main,'series').form,'series_0').form
  await a.change(sub,'customTitle','Local title')
  await a.setStatus(sub,'orig','Liked')
  assert.equal(a.find(form,'vote_orig').title,'Local title')
  assert.equal(recIDs(await a.suggest())[0],'b1')
  await a.setStatus(sub,'orig','Unseen')
  assert.equal(recIDs(await a.suggest())[0],'a1')
})
test('when genre data is sparse the recommender uses shared story topics',async()=>{
  const a=recTest([[pick('x1','Harbor'),pick('x2','The Last Disciple',null,{synopsis:'A young cultivator in a remote sect.'}),
    pick('x3','Path of the Sword',null,{synopsis:'Training in a martial arts sect.'})]])
  await a.suggest()
  await a.setStatus(await a.settings(),'x2','Liked')
  assert.equal(recIDs(await a.suggest())[0],'x3')
})
test('after dismissing successive pages, For You advances across restarts and Unseen can restore the first pick',async()=>{
  const pages=Array.from({length:9},(_,i)=>[pick('n'+i,'Title '+i,'Sports')])
  const state=new Map()
  for(let i=0;i<pages.length;i++) {
    const a=recTest(pages,state)
    assert.deepEqual(recIDs(await a.suggest()),['n'+i])
    assert.ok(a.requests.length<=2)
    await a.setStatus(await a.settings(),'n'+i,'Seen')
  }
  const b=recTest(pages,state)
  assert.deepEqual(recIDs(await b.suggest()),[])
  const hidden=b.find(await b.settings(),'hidden_titles').form
  await b.setStatus(hidden,'n0','Unseen')
  assert.deepEqual(recIDs(await b.suggest()),['n0'])
})
test('hidden feedback survives suggested and recently opened title limits, with a usable second page',async()=>{
  const saved=Array.from({length:104},(_,i)=>({id:'n'+i,title:'Title '+i,status:'seen',features:[]}))
  const a=recTest([[pick('n99','New slug','Sports'),...weekly]],new Map([['comixtoplus.v1.pickVotes',JSON.stringify(saved)]]))
  assert.equal(recIDs(await a.suggest()).includes('n99'),false)
  const history=a.find(await a.settings(),'hidden_titles').form
  const tail=a.find(a.find(history,'more_hidden').form,'more_hidden').form
  await a.setStatus(tail,'n99','Unseen')
  assert.equal(recIDs(await a.suggest()).includes('n99'),true)
  assert.equal(a.find(await a.settings(),'hidden_titles').value,'103')
})
test('concurrent For You refreshes share one catalog request and respect feedback submitted in flight',async()=>{
  const a=recTest([weekly,[weekly[0],weekly[4]]])
  const initial=await a.suggest()
  let resolve, calls=0
  a.source.captureBrowse=()=>{calls++;return new Promise(done=>{resolve=done})}
  const first=a.suggest(), second=a.suggest()
  assert.equal(calls,0)
  await Promise.all([first,second])
  const more=[a.suggest({page:2}),a.suggest({page:2})]
  assert.equal(calls,1)
  await a.setStatus(await a.settings(),initial.items[0].mangaId,'Seen')
  resolve({items:[weekly[0],weekly[4]]})
  for(const batch of await Promise.all(more))assert.deepEqual(recIDs(batch),['c1'])
})

test('a blank first chapter panel, or an empty result from Paperback, gets a fresh page 1 attempt',async()=>{
  for(const options of [{blankViews:[1]},{noResult:[1],html:'<html><head></head><body></body></html>'},{doubleEncoded:true}]){
    const {source,manga,calls,views}=await chapterSite([listHtml([release(991,1)])],options)
    assert.deepEqual(values(await source.getChapters(manga)),['991'])
    assert.equal(views[0].source.loadCSS,false)
    if(!options.doubleEncoded){
      assert.deepEqual(calls,[comixHome+titlePath,comixHome+titlePath+'?page=1'])
      assert.equal(views[1].source.loadCSS,true)
      if(options.html) assert.equal(views[1].inject,'return window.__plusList')
    }
  }
})
test('a title stuck on Loading can recover from the original source, only with matching release links',async()=>{
  const panel='<section class="mpage__chapters"><span role="status">Loading</span></section>'
  const nativeRows=[{...ch(42,2,'T'),url:'/'+titlePath+'/42-chapter-2'}]
  const a=await chapterSite([panel],{nativeRows})
  assert.deepEqual(values(await a.source.getChapters(a.manga)),['42'])
  assert.equal(a.calls.length,3)
  const b=await chapterSite([panel],{nativeRows:[{...ch(42,2,'T'),url:'/title/other/42-chapter-2'}]})
  await assert.rejects(b.source.getChapters(b.manga),/no chapter links|different title|loading/i)
  assert.equal(b.calls.length,3)
})
test('mobile links within the chapter panel work without the desktop class names',async()=>{
  const html=listHtml([release(997,2,'T'),release(996,1)]).replaceAll('mchap-row__primary','mobile-link')
    .replaceAll('class="mchap-row"','class="mobile-row"')
  const a=await chapterSite([html+'<aside>'+release(888,4,'Other')+'</aside>'])
  assert.deepEqual(values(await a.source.getChapters(a.manga)),['997','996'])
})
test('partial chapter lists survive app restart, resume from the correct page, then clear the notice',async()=>{
  const pages=Array.from({length:8},(_,i)=>listHtml([release(901+i,8-i)],i+1,8,1))
  const a=await chapterSite(pages,{stallOnFirst:5,blankViews:[2,3]})
  const initial=await a.source.getChapters(a.manga)
  assert.deepEqual(values(initial),['901','902','903','904','905'])
  assert.match(initial.at(-1).title,/partial/i)
  const b=await chapterSite(pages,{state:a.state})
  const later=await b.source.getChapters(b.manga)
  assert.deepEqual(values(later),Array.from({length:8},(_,i)=>String(901+i)))
  assert.deepEqual(b.calls,[comixHome+titlePath+'?page=6'])
  assert.ok(!later.some(r=>/partial/i.test(r.title)))
})
test('a known chapter can open after restart without waiting for a second chapter list fetch',async()=>{
  const a=await chapterSite([listHtml([release(661,1,'T')])])
  const [ch]=await a.source.getChapters(a.manga)
  const b=await chapterSite([''],{status:503})
  b.source.capturePages=async url=>{
    assert.equal(url,comixHome+titlePath+'/661-chapter-1')
    return {items:[{url:'https://example.invalid/c.jpg'}]}
  }
  const result=await b.source.getChapterDetails(JSON.parse(JSON.stringify(ch)))
  assert.equal(result.id,'661')
  assert.equal(b.calls.length,0)
  for(const url of ['title/other/661-chapter-1',titlePath+'/662-chapter-1','https://other.invalid/661-chapter-1']){
    await assert.rejects(b.source.getChapterDetails({...ch,additionalInfo:{comixPath:url}}),/503|invalid/)
  }
})
test('saved verified listings protect against empty views without masking verification or rate limits',async()=>{
  const a=await chapterSite([listHtml([release(700,3,'A'),release(701,2,'A')])])
  await a.source.getChapters(a.manga)
  const state=a.state
  const b=await chapterSite([''],{state,noResult:[1,2]})
  const loaded=await b.source.getChapters(b.manga)
  assert.deepEqual(values(loaded),['700','701'])
  assert.match(loaded[0].title,/saved/i)
  const c=await chapterSite([''],{state,status:429})
  await assert.rejects(c.source.getChapters(c.manga),/429/)
  assert.equal(c.calls.length,1)
  const d=await chapterSite([''],{state,title:'Just a moment...'})
  await assert.rejects(d.source.getChapters(d.manga),/verification/)
  assert.equal(d.calls.length,1)
})
test('8,459 releases progress in bounded fetches on repeat refresh, with no gaps or duplicates across restarts',async()=>{
  const total=8459, state=new Map(), visited=[]
  const model=()=>run(comic,{},state,{
    scheduleRequest:async req=>[{status:200},ab('<html></html>')],
    executeInWebView:async view=>{
      const page=Number(new URL(view.source.baseUrl).searchParams.get('page')||1)
      const start=(page-1)*20
      const n=Math.min(120,total-start)
      visited.push(page)
      const rows=Array.from({length:n},(_,i)=>{
        const number=total-start-i
        return {id:String(number),number,url:'/title/abc-test/'+number+'-chapter-'+number,language:'en',group:{name:'A'}}
      })
      return {result:JSON.stringify({rows,total,next:start+n<total?page+6:undefined})}
    }
  })
  const expected=Array.from({length:total},(_,i)=>String(total-i))
  let count=0
  for(let j=0;j<18;j++) {
    const a=model()
    const before=visited.length
    const out=await a.source.getChapters(series)
    assert.ok(out.length>count && visited.length-before<=4)
    count=out.length
    assert.deepEqual(values(out),expected.slice(0,count))
    if(count<total) assert.match(out[0].title,/Partial list/)
    else assert.equal(out[0].title,undefined)
  }
  assert.equal(count,total)
  assert.deepEqual(visited,Array.from({length:71},(_,i)=>1+i*6))
  const a=model(),form=await a.source.getSettingsForm()
  await a.registry.get(a.find(form,'clear_lists').onSelect)()
  assert.ok(!JSON.parse(state.get('comixtoplus.v1.index.abc')))
})
test('new uploads during a partial refresh restart the range once and never mix the two lists',async()=>{
  const pages=Array.from({length:8},(_,i)=>listHtml([release(801+i,8-i)],i+1,8,1))
  const a=await chapterSite(pages,{stallOnFirst:5,blankViews:[2,3]})
  await a.source.getChapters(a.manga)
  const changed=Array.from({length:9},(_,i)=>listHtml([release(201+i,9-i)],i+1,9,1))
  const b=await chapterSite(changed,{state:a.state})
  const out=await b.source.getChapters(b.manga)
  assert.deepEqual(values(out),Array.from({length:9},(_,i)=>String(201+i)))
  assert.deepEqual(b.calls,[comixHome+titlePath+'?page=6',comixHome+titlePath])
})

test('placeholders and duplicate mobile markup do not count as extra releases',async()=>{
  const row=release(996,2,'Team')
  const b=await chapterSite([listHtml([row,row,'<div class="mchap-row"></div>',release(997,1)])])
  assert.deepEqual(values(await b.source.getChapters(b.manga)),['996','997'])
})
test('a 503 after a verified refresh uses saved chapters and a new title still reports the 503',async()=>{
  const a=await chapterSite([listHtml([release(501,5)])])
  await a.source.getChapters(a.manga)
  const b=await chapterSite([''],{state:a.state,status:503})
  const out=await b.source.getChapters(b.manga)
  assert.equal(out[0].chapterId,'501')
  assert.match(out[0].title,/Saved list/)
  await assert.rejects(b.source.getChapters({mangaId:'other'}),/503/)
})
test('the first-page error distinguishes no links from a missing WebView result and makes bounded attempts',async()=>{
  for(const [html,options,message] of [
    ['<section class="mpage__chapters"><div class="mchap-list"><div class="mchap-row"></div></div></section>',{},/no chapter links/i],
    ['',{noResult:[1,2]},/no chapter data from its web view/i],
    ['<div>Loading</div>',{},/chapter panel did not appear/i]
  ]) {
    const a=await chapterSite([html],options)
    await assert.rejects(a.source.getChapters(a.manga),message)
    assert.equal(a.calls.length,3)
  }
})

const firstUpload={chapterId:'661',sourceManga:{mangaId:'abc12'},version:'T',langCode:'en',
  additionalInfo:{comixPath:titlePath+'/661-chapter-1'}}
const pageExample={items:[{url:'https://example.invalid/1.jpg'},{url:'https://example.invalid/2.jpg'}]}
async function readerStatus(app) {
  return app.find(await app.source.getSettingsForm(),'reader_status')?.value
}
test('reader startup opens an exact saved link even if Paperback drops additionalInfo',async()=>{
  const a=await chapterSite([listHtml([release(661,1,'T')])])
  const [row]=await a.source.getChapters(a.manga)
  const b=await chapterSite([''],{state:a.state,status:503})
  const urls=[]
  b.source.capturePages=async url=>{urls.push(url);return pageExample}
  const details=await b.source.getChapterDetails({...row,additionalInfo:undefined,version:undefined})
  assert.equal(details.id,'661')
  assert.deepEqual(urls,[comixHome+titlePath+'/661-chapter-1'])
  assert.deepEqual(b.calls,[])
  assert.equal(JSON.parse(a.state.get('comixtoplus.v1.last'))[0].group,'T')
  assert.match(await readerStatus(b),/^2 page links/)
  assert.ok(![...a.state.values()].join('').includes('example.invalid'))
  const c=await chapterSite([''],{state:a.state,status:503})
  c.source.capturePages=async()=>assert.fail('Never open an unrelated link')
  await assert.rejects(c.source.getChapterDetails({...row,additionalInfo:undefined,chapterId:'662'}),/no longer listed/)
  await assert.rejects(c.source.getChapterDetails({...row,additionalInfo:undefined,sourceManga:{mangaId:'other'}}),/503/)
})
test('reader startup reports empty page lists and keeps retry available',async()=>{
  const a=run(comic)
  for(const empty of [undefined,{items:[]},{items:[{url:'  '}]}]) {
    a.source.capturePages=async()=>empty
    await assert.rejects(a.source.getChapterDetails(firstUpload),/no (image pages|page links)/i)
    assert.match(await readerStatus(a),/no page links/i)
    assert.equal(a.state.has('comixtoplus.v1.last'),false)
  }
  a.source.capturePages=async()=>pageExample
  assert.equal((await a.source.getChapterDetails(firstUpload)).pages.length,2)
})
test('reader startup shares overlapping requests only for the same upload, with fresh links on reopen',async()=>{
  const a=run(comic), calls=[]
  a.source.capturePages=async url=>{calls.push(url);return pageExample}
  const other={...firstUpload,chapterId:'662',additionalInfo:{comixPath:titlePath+'/662-chapter-1'}}
  const read=chapter=>a.source.getChapterDetails(chapter)
  const details=await Promise.all([read(firstUpload),read({...firstUpload}),read(other)])
  assert.deepEqual(details.map(r=>r.id),['661','661','662'])
  assert.equal(calls.length,2)
  await read(firstUpload)
  assert.equal(calls.length,3)
})
test('reader startup releases a stalled request and ignores any late result after retry',async()=>{
  let finish,late,requests=0
  const a=run(comic,{},new Map(),{sleep:seconds=>{
    assert.equal(seconds,20)
    return new Promise(resolve=>{finish=resolve})
  }})
  a.source.capturePages=async()=>{requests++;return new Promise(resolve=>{late=resolve})}
  const p=a.source.getChapterDetails(firstUpload), q=a.source.getChapterDetails(firstUpload)
  assert.equal(typeof finish,'function')
  await Promise.resolve()
  assert.match(await readerStatus(a),/waiting for .*page links/i)
  finish()
  await Promise.all([assert.rejects(p,/timed out/i),assert.rejects(q,/timed out/i)])
  assert.equal(requests,1)
  assert.match(await readerStatus(a),/timed out/i)
  a.source.capturePages=async()=>pageExample
  assert.equal((await a.source.getChapterDetails({...firstUpload,version:'Other'})).pages.length,2)
  late({items:pageExample.items.slice(0,1)})
  await new Promise(resolve=>setImmediate(resolve))
  assert.match(await readerStatus(a),/^2 page links/)
  assert.equal(JSON.parse(a.state.get('comixtoplus.v1.last'))[0].group,'Other')
})
test('reader startup surfaces HTTP errors without suppressing native verification or list fallback',async()=>{
  const {source}=run(comic)
  const req={method:'GET',url:comixHome+firstUpload.additionalInfo.comixPath}
  const res=(status,headers={},url=req.url)=>source.requestManager.interceptResponse({...req,url},{status,headers},ab(''))
  for(const status of [403,404,429,503]) await assert.rejects(res(status),new RegExp(String(status)))
  await assert.rejects(res(403,{'Cf-Mitigated':'challenge'}),e=>e.type==='cloudflareError')
  await res(503,{},comixHome+titlePath)
  await res(404,{},'https://example.invalid/1.jpg')
})
test('reader startup stops before requesting images when a chapter lookup finishes too late',async()=>{
  const timers=new Map()
  let releaseList,reads=0
  const app=run(comic,{},new Map(),{sleep:seconds=>new Promise(resolve=>timers.set(seconds,resolve))})
  app.source.captureChapters=async()=>new Promise(resolve=>{releaseList=resolve})
  app.source.capturePages=async()=>{reads++;return pageExample}
  const request=app.source.getChapterDetails({...firstUpload,additionalInfo:undefined})
  assert.match(await readerStatus(app),/looking up chapter/i)
  timers.get(20)()
  await assert.rejects(request,/lookup timed out/i)
  releaseList([ch(661,1,'T')])
  await new Promise(resolve=>setImmediate(resolve))
  assert.equal(reads,0)
  assert.equal(app.state.has('comixtoplus.v1.last'),false)
  assert.match(await readerStatus(app),/lookup timed out/i)
})
test('reader startup makes one document request for a saved release and handles an empty WebView',async()=>{
  const site=await chapterSite([listHtml([release(661,1,'T')])])
  const [chapter]=await site.source.getChapters(site.manga)
  const calls=[],views=[]
  const a=run(comic,{},site.state,{
    scheduleRequest:async request=>{
      calls.push(request.url)
      return [{status:200},ab('<html><head></head><body></body></html>')]
    },
    executeInWebView:async view=>{views.push(view.source.baseUrl);return {result:null}}
  })
  await assert.rejects(a.source.getChapterDetails({...chapter,additionalInfo:undefined}),/no page links/i)
  assert.deepEqual(calls,[comixHome+titlePath+'/661-chapter-1'])
  assert.deepEqual(views,calls)
  assert.equal(await readerStatus(a),'Empty web view')
  const restored=run(comic,{},site.state)
  const form=await restored.source.getSettingsForm()
  const row=restored.find(form,'open_failed')
  assert.equal(row.type,'webViewRow')
  assert.equal(row.request.url,calls[0])
  assert.doesNotMatch(site.state.get('comixtoplus.v1.readerStatus'),/https|title\/|chapter-/)
  restored.source.capturePages=async()=>pageExample
  await restored.source.getChapterDetails(chapter)
  assert.equal(restored.find(form,'open_failed'),undefined)
})

// Simulate the long-strip reader. Only the current three numbered slots
// have images. A page selection replaces those images on the next tick.
function pageSite(options={}) {
  const calls=[],views=[],moves=[]
  const count=options.count??13
  let now=0,first=1,move,clock=0,observe,visible=true
  const src=n=>'https://images.example.invalid/c/'+n+'.jpg?size=full&lang=en'
  const slot=n=>({
    getAttribute:key=>key==='data-page'?String(n):null,
    scrollIntoView:()=>{moves.push(n);move=n},
    querySelector:selector=>{
      if(!visible || !selector.includes('img') || n<first || n>=first+3 || n===options.gap) return null
      const url=options.bad===n?'data:image/png;base64,AA':src(n)
      return {src:url,currentSrc:'',alt:'Page '+n,getAttribute:k=>k==='src'?url:k==='alt'?'Page '+n:null}
    }
  })
  const rows=Array.from({length:count},(_,i)=>slot(i+1))
  const controls=rows.map((_,i)=>({
    getAttribute:k=>k==='aria-label'?'Go to page '+(i+1):null,
    click:()=>{moves.push(i+1);move=i+1}
  }))
  const reader={
    querySelectorAll:sel=>sel.includes('data-page')?rows:[],
    querySelector:()=>null,
    textContent:options.message||''
  }
  const doc={
    title:options.title||'Series · Ch.1',
    querySelector:sel=>sel.includes('.rpage-main') && !options.noReader?reader:null,
    querySelectorAll:sel=>sel.includes('data-page')&&!options.noReader?rows:
      sel.includes('button')&&!options.noReader?controls:[],
    body:{innerText:options.message||''}
  }
  const app=run(comic,{},new Map(),{
    scheduleRequest:async req=>{
      calls.push(req.url)
      return [{status:options.status||200,headers:{}},ab(options.html||'<html><head></head><body><main></main></body></html>')]
    },
    executeInWebView:async view=>{
      views.push(view)
      const ctx={document:doc,URL,location:new URL(options.location||view.source.baseUrl),
        Date:{now:()=>now},setTimeout:(fn,ms)=>{
          assert.ok(++clock<1100,'WebView must stop waiting')
          now+=ms
          if(move){
            first=move;move=0
            if(options.brief){
              visible=true
              observe?.()
              visible=false
            }
          }
          queueMicrotask(fn)
        }}
      ctx.window=ctx
      if(options.brief) ctx.MutationObserver=class {
        constructor(fn){this.fn=fn}
        observe(node){assert.equal(node,reader);observe=this.fn}
        disconnect(){observe=null}
      }
      ctx.__comixResult__=options.pending ? new Promise(()=>{}) : Promise.resolve(options.native || {pages:null})
      const script='(async()=>{'+view.inject+'})()'
      const result=await vm.runInNewContext(script,ctx,{timeout:1000})
      if(options.brief) assert.equal(observe,null)
      return {result:options.double?JSON.stringify(result):result}
    }
  })
  return {...app,calls,views,moves,src,elapsed:()=>now,read:()=>app.source.getChapterDetails(firstUpload)}
}
test('numbered reader gathers the entire chapter when the normal page list is empty',async()=>{
  for (const count of [13,93]) {
    const site=pageSite({count,double:count===93,native:'{"pages":null}'})
    const details=await site.read()
    assert.equal(details.pages.length,count)
    assert.deepEqual(Array.from(details.pages,url=>url.split('#')[0]),Array.from({length:count},(_,i)=>site.src(i+1)))
    assert.equal(site.calls.length,1)
    assert.equal(site.views.length,1)
    assert.equal(site.views[0].source.loadCSS,true)
    assert.equal(site.views[0].source.loadImages,false)
    assert.ok(site.moves.length>0 && site.moves.length<count)
    assert.ok(site.elapsed()<8000)
    assert.match(await readerStatus(site),new RegExp('^'+count+' page links'))
    assert.ok(![...site.state.values()].join('').includes('images.example.invalid'))
  }
})
test('numbered reader retains the native page result and handles structured and string responses',async()=>{
  const pages={baseUrl:'https://example.invalid/base/',items:[{url:'1.png'},{url:'2.png'}]}
  const original={pages:JSON.stringify({result:{pages}})}
  for(const native of [JSON.stringify(original),original,{pages:{result:{pages}}},{pages:JSON.stringify({result:{result:{pages}}})}]) {
    const site=pageSite({count:2,native})
    const details=await site.read()
    assert.deepEqual(Array.from(details.pages),['https://example.invalid/base/1.png','https://example.invalid/base/2.png'])
    assert.equal(site.moves.length,0)
  }
})
test('numbered reader rejects incomplete, unrelated or placeholder pages',async()=>{
  for(const opts of [{gap:6},{bad:2},{location:'https://comix.li/title/abc12-test-title/888-chapter-2'}]) {
    const site=pageSite(opts)
    await assert.rejects(site.read(),/incomplete|different (chapter|upload)/i)
    assert.ok(site.elapsed()<16000)
    assert.equal(site.calls.length,1)
    assert.equal(site.state.has('comixtoplus.v1.last'),false)
    assert.match(await readerStatus(site),/incomplete|different (chapter|upload)/i)
  }
})
test('numbered reader recovers a short or stalled capture and offers the exact failed release',async()=>{
  for (const opts of [{pending:true},{brief:true},{native:{pages:{items:[{url:'https://example.invalid/x.jpg'}]}}}]) {
    const site=pageSite(opts)
    const details=await site.read()
    assert.equal(details.pages.length,13)
    assert.equal(details.pages[12],site.src(13))
    assert.equal(site.calls.length,1)
  }
  const a=pageSite({gap:8})
  await assert.rejects(a.read(),/incomplete/i)
  const form=await a.source.getSettingsForm()
  const row=a.find(form,'open_failed')
  assert.equal(row.request.url,comixHome+titlePath+'/661-chapter-1')
  assert.equal(row.request.method,'GET')
  await a.registry.get(row.onCancel)()
  assert.equal(a.calls.length,1)
  // While stuck on page 8 the strip also mounts pages 9 and 10.
  assert.equal(await readerStatus(a),'Incomplete 9/13')
  await a.registry.get(a.find(form,'clear_lists').onSelect)()
  assert.equal(a.find(form,'open_failed'),undefined)
  assert.equal(await readerStatus(a),'None')
})
test('numbered reader distinguishes a missing reader, site verification and rate limiting',async()=>{
  for(const [opt,hint] of [[{noReader:true},/reader did not appear/i],[{count:0},/no numbered pages/i],[{title:'Just a moment...'},/verification/i],
    [{message:'Too many requests'},/429/],[{status:429},/429/],
    [{html:'<html><title>Performing security verification</title></html>'},/verification/i]]) {
    const site=pageSite(opt)
    await assert.rejects(site.read(),hint)
    assert.equal(site.calls.length,1)
    assert.equal(site.moves.length,0)
    if(opt.html||opt.status) assert.equal(site.views.length,0)
    if(!opt.noReader) assert.match(await readerStatus(site),hint)
  }
})
