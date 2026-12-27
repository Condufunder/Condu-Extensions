// SPDX-License-Identifier: GPL-3.0-only
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync:read } = require('node:fs')
const { PNG } = require('pngjs')
const vm = require('node:vm')
const manifest = require('./versioning.json')
const url = 'https://condufunder.github.io/Condu-Extensions'
const novel = 'RanobesReader', comic = 'ComixToPlus'
const ab = s=>new TextEncoder().encode(s).buffer
const origin = 'https://ranobes.net'
const title = '/novels/101-cultivation-online.html', head='/cultivation-online-101/'
const entry = num=>({link:origin+head+(100000+num)+'.html',title:'Chapter '+num+': Test '+num,date:'26.12.2026 12:31'})
const payload = info=>'<script id="chapters-data" type="application/json">'+JSON.stringify(info)+'</script><script>window.__DATA__=JSON.parse(document.getElementById("chapters-data").textContent)</script>'
const path = n=>'/chapters/101/'+(n>1?'page/'+n+'/':'')
const article='<div id="arrticle"><p onclick="x()">Hello &amp; <em style="color:red">goodbye</em>.<br>Line</p><div class="pubadx">Advertising</div><script>alert(0)</script><p>End.</p></div>'
const book={mangaId:title,mangaInfo:{primaryTitle:'Test'}}
function run(id, routes={}, state=new Map(), overrides={}) {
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
test('one named repo, two non-legacy extensions and matching install URL',async()=>{
  assert.equal(manifest.repository.name,'Condu’s Extensions')
  const link=read('index.html','utf8').match(/href="(paperback:\/\/addRepo[^"]+)/)[1].replaceAll('&amp;','&')
  const parsed=new URL(link)
  assert.equal(parsed.searchParams.get('displayName'),manifest.repository.name)
  assert.equal(parsed.searchParams.get('url'),url)
  assert.deepEqual(manifest.sources.map(x=>x.id),[comic,novel])
  for (const info of manifest.sources){
    assert.deepEqual(info,require('./'+info.id+'/info.json'))
    assert.ok(info.capabilities.includes(32))
    assert.equal(PNG.sync.read(read(info.id+'/static/'+info.icon)).width,256)
    const {source,interceptors}=run(info.id)
    await source.initialise()
    assert.equal(interceptors.length,3)
    assert.ok((await source.getSettingsForm()).getSections().length)
    assert.doesNotMatch(read(info.id+'/index.js','utf8'),/x-tel-key|telemetry[_.-]|App\.createByteArray|App\.createRawData/i)
  }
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
