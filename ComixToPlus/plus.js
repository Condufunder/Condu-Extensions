// SPDX-License-Identifier: GPL-3.0-only
// The Plus layer keeps the stock 0.9 browser and page mapper, and handles
// Paperback IDs, chapter selection, reader recovery and local settings.
const namespace = 'comixtoplus.v1.'
const defaults = { one:true, dedupe:true, bridge:true, follow:true, order:'', filter:'off', names:'',
  showAliases:true, translateCard:false, showForYou:true, recentPicks:true }
const option = key => stored(key, defaults[key])
const comixHome = 'https://comix.li/'
const cookieJar = base.cookieStorageInterceptor

// The site's poster fields can be relative. Resolve them once at the shared
// mapper used by Home, Search and the title page, without changing page URLs.
const stockPoster = base.posterUrl.bind(base)
base.posterUrl = poster => {
  const value = String(stockPoster(poster) || '').trim()
  if (/^https?:\/\//i.test(value)) return value
  if (/^\/\/[^/]/.test(value)) return 'https:' + value
  if (!value || /^[a-z][a-z0-9+.-]*:/i.test(value)) return stockPoster(null)
  return comixHome + value.replace(/^\/+/, '')
}

function forgetCheck(cookie) {
  // The cookie store bundled with this source only deletes in memory.
  // Committing the remaining list keeps a forgotten check gone on restart.
  cookieJar.deleteCookie(cookie)
  cookieJar.cookies = cookieJar.cookies
}

// Use Paperback's own cookie store and the original lifetime of the site's
// verification. An empty or cancelled WebView must not erase an earlier check.
// Only accept the verification cookie, never login data or local storage.
function rememberCheck(request, cookies) {
  const home = /^https:\/\/(?:www\.)?(comix\.(?:li|ws|st|to))(?::443)?(?:[/?#]|$)/i.exec(request?.url || '')
  if (!home || !Array.isArray(cookies)) return
  for (const cookie of cookies) {
    if (cookie?.name !== 'cf_clearance' || typeof cookie.domain !== 'string') continue
    if (cookie.domain.replace(/^\./,'').toLowerCase() !== home[1].toLowerCase()) continue
    if (typeof cookie.value !== 'string') continue
    const expires = cookie.expires == null ? undefined : new Date(cookie.expires)
    if (expires && !Number.isFinite(expires.getTime())) continue
    if (!cookie.value || (expires && expires.getTime() <= Date.now())) {
      forgetCheck(cookie)
      continue
    }
    cookieJar.setCookie({...cookie,expires})
  }
}
base.cloudflareBypassCompleted = async (request,cookies) => rememberCheck(request,cookies)

// HTTP field names are case insensitive. Let the original 0.9 interceptor
// present Paperback's native prompt for a site-requested challenge.
const handleResponse = base.requestManager.interceptResponse.bind(base.requestManager)
base.requestManager.interceptResponse = async (req,res,data) => {
  const headers = res.headers || {}
  const field = Object.keys(headers).find(key => key.toLowerCase()==='cf-mitigated')
  if (field && headers[field]==='challenge' && field!=='cf-mitigated') {
    res = {...res,headers:{...headers,'cf-mitigated':headers[field]}}
  }
  // A failed reader document cannot supply page links. Keep native checks
  // first, and leave list recovery, images and other requests unchanged.
  if (res.status>=400 && headers[field]!=='challenge' &&
      /^https:\/\/comix\.li\/title\/[^/?#]+\/\d+-chapter-/.test(req.url)) {
    checkChapterAccess(res.status)
    if (res.status===404 || res.status===410)
      throw Error('Comix could not find this upload (HTTP '+res.status+'). Refresh Chapters or try another version.')
    throw Error('Comix could not open this chapter (HTTP '+res.status+'). Try again later.')
  }
  return handleResponse(req,res,data)
}
function siteRow(page,userAgent,id,title,url) {
  const request = {method:'GET',url,headers:{'user-agent':userAgent}}
  return item('webViewRow','open_'+id,title,{
    request,
    onComplete:page.selector('finish_'+id,cookies => rememberCheck(request,cookies)),
    onCancel:page.selector('cancel_'+id,()=>{})
  })
}
function verificationSettings(page,userAgent) {
  const check = cookieJar.cookiesForUrl(comixHome).find(c => c.name==='cf_clearance')
  const status = !check ? 'None' : check.expires ? 'Saved' : 'Session only'
  const items = [
    siteRow(page,userAgent,'comix','Open Comix',comixHome),
    item('labelRow','verification_state','Verification cookie',{isSelectable:false,value:status})
  ]
  if (check) items.push(page.button('forget_check','Forget verification',() => {
    forgetCheck(check)
  }))
  return section('verification','Website verification',items,
    'Open Comix, complete any check, wait for the site to load and tap Done. Retry your title. Saved means Paperback has a cookie. The site can ask again. Only forget it if the check keeps looping.')
}
const names = input => String(input || '').split(/[>\n]/).map(s => s.trim()).filter(Boolean)
const recent = () => stored('recent', [])
const ruleFor = id => stored('rules', []).find(r => r.id === id) || { id, picks:['','',''], all:false }
function patchRule(id, apply) {
  const rule = ruleFor(id)
  apply(rule)
  const rows = stored('rules', []).filter(r => r.id !== id)
  if (rule.all || rule.preferred || rule.picks.some(Boolean)) rows.push(rule)
  save('rules', rows)
}
const preferredTitle = (id,title) => ruleFor(id).preferred || title
function setPreferred(id,value) {
  const title=String(value||'').trim().replace(/\s+/g,' ')
  patchRule(id,rule=>{ rule.preferred=title })
  Application.invalidateDiscoverSections?.()
}
function rememberSeries(id,fields) {
  try {
    const list=recent()
    const next={...list.find(r=>r.id===id),...fields,id}
    save('recent',[next,...list.filter(r=>r.id!==id)].slice(0,24))
  } catch { /* unavailable local state must not stop reading */ }
}
function seriesTitle(page,id,series,rule) {
  const labels=distinctNames(series?.title,[aboutRecord(id)?.english?.title,series?.aliases,rule.preferred])
  const choices=[['','Comix default'],...labels.map(t=>[t,t])]
  return section('displayTitle','Display name',[
    page.choice('preferred','Preferred Title',choices,()=>ruleFor(id).preferred||'',v=>setPreferred(id,v)),
    page.input('customTitle','Custom title',rule.preferred||'',v=>setPreferred(id,v))
  ],'Choose an alternate title or type your own. Clear the field to restore the Comix name. Reopen the series to refresh it.')
}

function seriesPage(id) {
  return page => {
    const rule = ruleFor(id)
    const series = recent().find(row => row.id === id)
    const labels = new Set([...(series?.groups || []), ...rule.picks.filter(Boolean)])
    const choices = [['','Automatic'], ...Array.from(labels).sort().map(name => [name,name])]
    return [
      seriesTitle(page,id,series,rule),
      section('recommendations','For You',[
        voteRow(page,series||{id,title:id},votes().find(v=>v.id===id),'Your feedback')
      ],statusHelp),
      ...seriesTranslation(page,id),
      section('teams','Group priority',['First choice','Second choice','Third choice'].map((title, i) =>
        page.choice('team_' + i, title, choices, () => ruleFor(id).picks[i],
          value => patchRule(id, r => { r.picks[i] = value }))),
        'Missing chapters fall back to the next available group. Refresh Chapters after changes.'),
      section('compare','Other versions',[
        page.toggle('show_all','Show All Versions',rule.all,
          value => patchRule(id, r => { r.all = Boolean(value) }))
      ],'This reveals all eligible releases for this series. The group filter still applies.')
    ]
  }
}

function seriesList(page) {
  const rows = recent()
  return [section('recent','Recent series',rows.length ?
    rows.map(({id,title}, i) => page.link('series_' + i,preferredTitle(id,title || id),seriesPage(id))) :
    [item('labelRow','empty','Open a title first',{isSelectable:false})],
    'Open a series for title and translation choices. Refresh its chapters to list groups. Your title and group choices stay saved.')]
}

function readerSettings(page,userAgent) {
  const data=stored('readerStatus','None')
  const value=typeof data==='string'?data:data.label || 'None'
  const items=[item('labelRow','reader_status','Last page request',{isSelectable:false,value})]
  // Reuse only a path checked against both IDs. Never open an arbitrary
  // stored URL or request the full chapter list just to render this form.
  if (typeof data.hid==='string' && typeof data.cid==='string') {
    const {hid,cid}=data
    let path=latestReaderRequest?.path
    if (!releasePath(path,hid,cid)) path=chapterIndex(hid)?.rows.find(row=>row.id===cid)?.url
    if (releasePath(path,hid,cid)) items.push(
      siteRow(page,userAgent,'failed','Open failed chapter in Comix',comixHome+path.slice(1)))
  }
  return section('reader','Reader',items,
    'A page count means Paperback received the image links. Incomplete means some pages were missing. Check the upload in Comix or choose another version. Preloading can update this status.')
}
function settings(page,userAgent) {
  const toggle = (key, title) => page.toggle(key,title,option(key),value => {
    save(key, Boolean(value))
    if (key === 'follow' && !value) save('last', [])
  })
  return [
    section('recommendations','Recommendations',[
      page.link('for_you','For You',pickSettings)
    ],'Choose favorite genres, rate suggestions or restore hidden titles.'),
    verificationSettings(page,userAgent),
    readerSettings(page,userAgent),
    section('chapterIndex','Chapter lists',[
      item('labelRow','list_status','Last list',{isSelectable:false,value:stored('listStatus','None')}),
      page.button('clear_lists','Clear saved chapter lists',()=>{
        clearIndexes()
        if (latestReaderRequest) delete latestReaderRequest.path
        save('readerStatus','None')
        save('listStatus','None')
      })
    ],'Last list shows whether the last chapter list sent to Paperback included Chapter 1. Filtered means your group filter hid it. If you see Partial list, use Refresh Chapters to fill gaps. Clearing lists keeps your library and group choices.'),
    translationSection(page),
    section('versions','Chapter Versions',[
      toggle('one','One Version Only'), toggle('dedupe','Remove Duplicate Chapters'),
      toggle('bridge','Match Missing Volumes')
    ],'Keep one release per number and language. With One Version Only off, duplicate removal keeps one release per team. Disable volume matching for series with restarting chapter numbers.'),
    section('preferences','Group priority',[
      page.link('series','Series Preferences',seriesList),
      page.input('order','Global Priority',option('order'),v => save('order',String(v))),
      toggle('follow','Follow Last Read Scanlator')
    ],'Per-series choices come first. For Global Priority use Team A > Team B > Ungrouped. The most recently loaded team is a fallback. Refresh Chapters to apply.'),
    section('groups','Scanlation Group Settings',[
      page.choice('filter','Group filter',[['off','Off'],['deny','Block listed groups'],['allow','Only listed groups']],
        () => option('filter'), v => save('filter',v)),
      page.input('names','Group names',option('names'),v => save('names',String(v)))
    ],'Separate exact names with >. A filtered team can never fill a gap. Leave this off for automatic fallback across all groups.')
  ]
}

const stock = {
  chapters: base.getChapters.bind(base), details: base.getChapterDetails.bind(base),
  manga: base.getMangaDetails.bind(base), url: base.mangaUrl.bind(base)
}
const plainId = value => {
  const raw = String(value || '').replace(/^\/+/, '')
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_.%~+()@-]*$/.test(raw)) throw Error('Find this Comix title again in Search.')
  return raw
}
// Older Plus library titles are keyed by hid. Keep the full slug for requests.
function mapSlugs(result) {
  const known = new Map(stored('slugs', []))
  for (const row of result.items || []) {
    if (!row.mangaId) continue
    const slug = plainId(row.mangaId)
    const hid = slug.split('-')[0]
    if (slug !== hid) {
      known.delete(hid)
      known.set(hid,slug)
    }
    row.mangaId = hid
    row.title = preferredTitle(hid,row.title)
  }
  try { save('slugs', Array.from(known).slice(-600)) } catch {}
  return result
}
// The public /browse page has its own query format. It ignores keyword
// and order[...] and falls back to latest chapters. Use the page's q and
// sort parameters for both discovery and search.
const shelves = [
  {id:'popular',title:'Popular',subtitle:'Most viewed in the last 30 days',order:'views_30d'},
  {id:'latest',title:'Latest Updates',order:'chapter_updated_at'},
  {id:'new',title:'Recently Added',order:'created_at'}
]
async function browsePage(order,metadata,query,section) {
  const q=String(query?.title||'').trim()
  const params=q ? ['q='+encodeURIComponent(q).replace(/%20/g,'+')] : []
  params.push('sort='+encodeURIComponent(order+':desc'))
  const limits=query?.metadata?.searchMeta
  if (limits) {
    base.addChapterLengthParam(params,'min_chap','Minimum Chapter Length',String(limits.minChap??''))
    base.addChapterLengthParam(params,'max_chap','Maximum Chapter Length',String(limits.maxChap??''))
    if (Number(limits.maxChap)>0 && Number(limits.minChap)>Number(limits.maxChap))
      throw Error('Minimum chapters must be less than or equal to maximum chapters.')
  }
  const key=params.join('&')
  const page=Number.isSafeInteger(metadata?.page) && metadata.page>0 &&
    (!metadata.key || metadata.key===key) ? metadata.page : 1
  const url=comixHome+'browse?'+key+(page>1?'&page='+page:'')
  const {mangas,hasNextPage}=await base.fetchBrowse(url)
  const type=section?.type===0?'featuredCarouselItem':'simpleCarouselItem'
  const items=section ? mangas.map(m=>({...m,type})) : mangas
  return mapSlugs({items,metadata:hasNextPage && items.length ? {page:page+1,key} : undefined})
}
base.getDiscoverSections=async()=>{
  const result=shelves.map(({order,...s})=>({...s,type:1}))
  if(option('showForYou')) result.splice(1,0,{...pickShelf})
  return result
}
base.getDiscoverSectionItems=async(section,metadata)=>{
  if(section.id===pickShelf.id) return personalizedPage(metadata)
  const shelf=shelves.find(s=>s.id===section.id)
  return shelf ? browsePage(shelf.order,metadata,null,section) : {items:[]}
}
base.getSortingOptions=async()=>[{id:'relevance',label:'Best Match'},
  ...shelves.map(s=>({id:s.id,label:s.title}))]
base.getSearchResults=async(query,metadata,sort)=>{
  const q=String(query?.title||'').trim()
  const direct=/^https?:\/\/(?:www\.)?comix\.(?:li|ws|st|to)\/title\/([^\/?#]+)/i.exec(q)
  if (direct) {
    const slug=plainId(direct[1])
    const id=mapSlugs({items:[{mangaId:slug}]}).items[0].mangaId
    const {mangaInfo:info}=await base.getMangaDetails(id)
    return {items:[{mangaId:id,title:info.primaryTitle,imageUrl:info.thumbnailUrl,contentRating:info.contentRating}]}
  }
  const selected=shelves.find(s=>s.id===sort?.id)
  return browsePage(selected?.order || (q?'relevance':'views_30d'),metadata,query)
}
base.mangaUrl = id => stock.url(new Map(stored('slugs', [])).get(id) || plainId(id))
base.getSettingsForm = async () => {
  const userAgent = await Application.getDefaultUserAgent()
  return new SettingsPage('ComixTo Plus', page => settings(page,userAgent))
}
const findDetail = base.findDetailManga.bind(base)
base.findDetailManga = queries => normalizeDetail(findDetail(queries))
base.getMangaDetails = async id => {
  if (String(id).startsWith(previewPrefix)) return translatedView(id)
  const result = await stock.manga(plainId(id))
  const original=result.mangaInfo
  rememberSeries(id,{title:original.primaryTitle,aliases:original.secondaryTitles,features:pickFeatures(original)})
  return { ...result, mangaId:id, mangaInfo:withAbout(id,original) }
}

async function loadReleases(manga) {
  const id = plainId(manga.mangaId)
  if (loading.has(id)) return loading.get(id).promise
  const state = {progress:0,done:false}
  loading.set(id,state)
  // A long, advancing list is fine. Release a stalled request so a manual
  // refresh can start again. A late response cannot replace a newer map.
  async function timeout() {
    while (!state.done) {
      const last=state.progress
      await Application.sleep(45)
      if (!state.done && state.progress===last)
        throw Error('Chapter loading timed out. Use Open Comix in ComixTo Plus settings, then refresh chapters.')
    }
  }
  state.promise = (async () => {
    const result = stock.chapters(manga)
    const rows = typeof Application.sleep === 'function' ? await Promise.race([result,timeout()]) : await result
    if (!rows.length) throw Error('Comix returned no chapters. Use Open Comix in ComixTo Plus settings, check the title there, then refresh chapters.')
    const entries = new Map()
    for (const [index,raw] of rows.entries()) {
      const number = Number(raw.chapNum)
      if (!raw.plusId || !/^title\/[^/]+\/[^/]+$/.test(raw.chapterId)) continue
      const group = raw.plusGroup || ''
      const row = { id:String(raw.plusId), group, volume:raw.volume,
        langCode:language(raw.langCode), chapNum:Number.isFinite(number) ? number : raw.chapNum }
      entries.set(row.id, { row, raw, older:!!state.tail && index>=rows.length-state.tail })
    }
    if (!entries.size && rows.length) throw Error('Unexpected Comix chapter links. Refresh Chapters.')
    entries.notice=state.notice
    chapterMaps.delete(id)
    chapterMaps.set(id,entries)
    if (chapterMaps.size > 8) chapterMaps.delete(chapterMaps.keys().next().value)
    return entries
  })()
  try { return await state.promise } finally { state.done=true; loading.delete(id) }
}

base.getChapters = async manga => {
  if (String(manga.mangaId).startsWith(previewPrefix)) return []
  const id = plainId(manga.mangaId)
  const entries = await loadReleases(manga)
  const rows = Array.from(entries.values(), entry => entry.row)
  const groups = new Map(rows.map(r => [normalized(r.group),groupName(r.group)]))
  const title=recent().find(r=>r.id===id)?.title || manga.mangaInfo?.primaryTitle || id
  rememberSeries(id,{title,groups:Array.from(groups.values()).sort()})
  const filter = option('filter')
  const listed = new Set(names(option('names')).map(normalized))
  const active = !listed.size || filter === 'off' ? rows :
    rows.filter(row => listed.has(normalized(row.group)) === (filter === 'allow'))
  if(!active.length && entries.notice)
    throw Error('Your group filter hides every release loaded so far. '+entries.notice)
  const rule = ruleFor(id)
  const winners = chooseChapters(active,{
    one:option('one'), dedupe:option('dedupe'), bridge:option('bridge'),
    follow:option('follow'), all:rule.all, priority:[...rule.picks.filter(Boolean),...names(option('order'))],
    last:stored('last',[]).filter(r => r.id === id).map(r => [r.lang,r.group])
  })
  // Mark the gap after filtering and choosing groups. Otherwise the
  // notification could disappear with a discarded duplicate release.
  const gap=winners.findIndex(row=>entries.get(row.id).older)
  // Keep just the outcome, without the title or the chapter link.
  const lowest=winners.reduce((n,r)=>Math.min(n,r.chapNum),Infinity)
  const listStatus=winners.some(r=>r.chapNum===1)?'Ch. 1 included':
    rows.some(r=>r.chapNum===1)?'Ch. 1 filtered':
    Number.isFinite(lowest) && lowest>1?'Starts at Ch. '+lowest:'Ch. 1 absent'
  try { save('listStatus',listStatus) } catch { /* the list is still usable */ }
  return winners.map((row,i) => {
    const { raw } = entries.get(row.id)
    const notice=gap>0 && (i===gap || i===gap-1) ? 'Partial list · Refresh Chapters to fill the gap' :
      (i===0 || i===winners.length-1) ? entries.notice : undefined
    const title=[raw.plusTitle,notice].filter(Boolean).join(' · ') || undefined
    return { chapterId:row.id, sourceManga:manga, langCode:row.langCode, chapNum:row.chapNum,
      additionalInfo:{comixPath:raw.chapterId}, title, version:groupName(row.group), volume:row.volume ?? 0,
      publishDate:raw.publishDate, sortingIndex:row.chapNum }
  })
}
class ReaderError extends Error {
  constructor(status,message) { super(message); this.readerStatus=status }
}

// The stock page mapper expects a serialized page list inside a serialized
// envelope. Keep its normal bootstrap and the rendered fallback in one view.
// Search and the title page still use their original WebView.
const originalView=base.runProxiedWebView.bind(base)
base.runProxiedWebView=async (url,bootstrap)=>{
  const chapter=/^https:\/\/comix\.li\/title\/([^/?#]+)\/(\d+)-chapter-[^/?#]+$/.exec(url)
  if (!chapter) return originalView(url,bootstrap)
  const hid=chapter[1].split('-')[0], cid=chapter[2]
  if (!releasePath('/'+url.slice(comixHome.length),hid,cid))
    throw new ReaderError('Invalid link','Refresh Chapters to update this upload.')
  const [res,buffer]=await Application.scheduleRequest({url,method:'GET'})
  checkChapterAccess(res.status)
  if (res.status<200 || res.status>=300)
    throw new ReaderError('HTTP '+res.status,'Could not open this chapter (HTTP '+res.status+').')
  let html=Application.arrayBufferToUTF8String(buffer)
  if (/<title[^>]*>\s*(?:just a moment|performing security verification)/i.test(html))
    checkChapterAccess(200,'verification')
  // Preserve the document's markup. Loading the page styles gives the
  // reader its real layout, while Paperback downloads the images separately.
  html=html.replace(/<head\b[^>]*>/i,head=>head+'<script>'+bootstrap+'</script>')
  const view=await Application.executeInWebView({
    source:{html,baseUrl:url,loadCSS:true,loadImages:false,userAgent:await Application.getDefaultUserAgent()},
    storage:{cookies:cookieJar.cookiesForUrl(url)},
    inject:'return '+pageView+'('+JSON.stringify(hid)+','+JSON.stringify(cid)+')'
  })
  let data=view?.result
  for(let i=0;i<2 && typeof data==='string';i++) {
    try { data=JSON.parse(data) } catch { data=null; break }
  }
  if (!data || typeof data!=='object') throw new ReaderError('Empty web view',
    'Paperback returned no page links from its web view. Check the upload in ComixTo Plus settings.')
  checkChapterAccess(200,data.reason)
  if (data.reason==='empty') throw new ReaderError('No numbered pages',
    'The Comix reader showed no numbered pages. Check this upload or try another version.')
  if (data.reason==='other') throw new ReaderError('Different upload',
    'The reader opened a different upload. Refresh Chapters and choose this chapter again.')
  if (data.reason==='missing') throw new ReaderError('Reader did not appear',
    'The Comix reader did not appear. Check this chapter in Open Comix.')
  if (data.reason==='incomplete') {
    const count=Number.isSafeInteger(data.loaded) && Number.isSafeInteger(data.expected) ?
      ' '+data.loaded+'/'+data.expected : ''
    throw new ReaderError('Incomplete'+count,
      'Comix returned an incomplete chapter'+count+'. Retry or choose another version.')
  }
  if(!data.pages?.items?.length) return
  return JSON.stringify({pages:JSON.stringify({result:{pages:data.pages}})})
}

// Paperback may restore only a chapter ID. Look for an exact, validated
// release in the on-device index before asking for the entire list again.
function knownRelease(chapter,id,cid) {
  const current=chapterMaps.get(id)?.get(cid)
  if (current) return current
  const hid=id.split('-')[0]
  const path=chapter.additionalInfo?.comixPath
  if (typeof path==='string' && releasePath('/'+path,hid,cid))
    return {raw:{chapterId:path},row:{langCode:language(chapter.langCode),group:chapter.version}}
  const saved=chapterIndex(hid)?.rows.find(r=>r.id===cid)
  if (saved) return {raw:{chapterId:saved.url.slice(1)},row:{
    langCode:language(saved.language),group:saved.group.name || (saved.isOfficial?'Official':'')
  }}
}

// Only share pending work. Each new open gets fresh links from the source.
const opening=new Map()
let latestReaderRequest
async function openChapter(chapter,id,cid) {
  const started=Date.now(), token={}
  latestReaderRequest=token
  let done=false, lookup=true, failure='Request failed'
  function status(value) {
    // Keep only one local summary. Never save reader URLs, errors or titles.
    if (token===latestReaderRequest) {
      try { save('readerStatus',value) } catch {}
    }
  }
  async function read() {
    let result=knownRelease(chapter,id,cid)
    if (!result) {
      status('Looking up chapter')
      result=(await loadReleases(chapter.sourceManga)).get(cid)
      if (done) return
      if (!result) throw Error('That upload is no longer listed. Refresh Chapters to find another version.')
    }
    token.path='/'+result.raw.chapterId
    lookup=false
    status('Waiting for page links')
    const details=await stock.details({...chapter,chapterId:result.raw.chapterId})
    return {details,row:result.row}
  }
  async function timeout() {
    await Application.sleep(20)
    if (done) return
    failure=lookup?'Chapter lookup timed out':'Page links timed out'
    throw Error(lookup?'Chapter lookup timed out. Refresh Chapters and reopen it.':
      'Comix timed out sending page links. Use Open Comix in settings to check the site, then retry.')
  }
  try {
    const request=read()
    const {details,row}=typeof Application.sleep==='function' ? await Promise.race([request,timeout()]) : await request
    if (!Array.isArray(details?.pages) || !details.pages.length) {
      failure='No page links'
      throw Error('Comix returned no page links. Check the chapter in Open Comix or try another version.')
    }
    const count=details.pages.length
    status(count+(count===1?' page link':' page links')+' · '+((Date.now()-started)/1000).toFixed(1)+'s')
    if (option('follow')) {
      const lang=row.langCode
      const other=stored('last',[]).filter(r=>r.id!==id || r.lang!==lang)
      try { save('last',[{id,lang,group:groupName(row.group)}, ...other].slice(0,128)) } catch {}
    }
    return {...details,id:cid,mangaId:chapter.sourceManga.mangaId}
  } catch (error) {
    if (error instanceof ReaderError) failure=error.readerStatus
    else if (error?.type==='cloudflareError' || /needs website verification/i.test(error?.message))
      failure='Verification needed'
    else if (/\b429\b/.test(error?.message)) failure='Rate limited (429)'
    else if (/\b403\b/.test(error?.message)) failure='Access denied (403)'
    const hid=id.split('-')[0]
    status(releasePath(token.path,hid,cid) ? {label:failure,hid,cid} : failure)
    throw error
  } finally { done=true }
}
base.getChapterDetails = async chapter => {
  const id=plainId(chapter.sourceManga.mangaId), cid=String(chapter.chapterId)
  const key=JSON.stringify([id,cid])
  if (!opening.has(key)) {
    const pending=openChapter(chapter,id,cid).finally(()=>opening.delete(key))
    opening.set(key,pending)
  }
  return opening.get(key)
}
return { ComixToPlus:base }
