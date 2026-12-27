// SPDX-License-Identifier: GPL-3.0-only
// About text is plain text in Paperback 0.9. A related-title card opens a
// separate, read-only translation preview. Keep chapter and library IDs intact.
const previewPrefix = 'translate-en/'
const translationOrigin = 'https://api.mymemory.translated.net/get?'
const inTranslation = new Map()
const translationLanguages = [
  ['auto','Detect script'],['ja','Japanese'],['ko','Korean'],['zh-CN','Chinese'],
  ['es','Spanish'],['fr','French'],['de','German'],['it','Italian'],['pt','Portuguese'],
  ['ru','Russian'],['id','Indonesian'],['vi','Vietnamese'],['th','Thai'],['ar','Arabic']
]

function plainText(value) {
  if (typeof value!=='string') return ''
  // Discard malformed UTF-16 before encoding any individual request.
  const text = value.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g,
    ch=>ch.length===2 ? ch : '\uFFFD')
  return Application.decodeHTMLEntities(text.replace(/<br\s*\/?>|<\/p>/gi,'\n')
    .replace(/<\/?[a-z][^>]*>/gi,'')).replace(/\r\n?/g,'\n').replace(/\n{3,}/g,'\n\n').trim()
}
function distinctNames(primary,values) {
  const seen = new Set([normalized(primary)])
  const names = []
  function add(value) {
    if (Array.isArray(value)) return value.forEach(add)
    if (value && typeof value==='object') {
      if (value.title || value.name) return add(value.title || value.name)
      for (const [key,label] of Object.entries(value))
        if (/^[a-z]{2,3}(?:[-_][a-z]{2,4})?$/i.test(key)) add(label)
      return
    }
    const title = plainText(value).replace(/\s+/g,' ')
    if (title && !seen.has(normalized(title))) {
      seen.add(normalized(title))
      names.push(title)
    }
  }
  add(values)
  return names
}
function normalizeDetail(detail) {
  if (!detail) return detail
  const d = detail
  const title = plainText(d.title) || plainText(d.title?.en) || d.hid
  const altTitles = distinctNames(title,[d.englishTitle,d.titleEnglish,d.title_en,d.nativeTitle,
    d.originalTitle,d.altTitles,d.alt_titles,d.alternativeTitles,d.aliases,d.title])
  const synopsis = plainText(d.synopsis) || plainText(d.synopsis?.en) ||
    plainText(d.description) || plainText(d.description?.en)
  return {...d,title,altTitles,synopsis}
}
function detectScript(text,kind) {
  if (/[\u3041-\u3096\u30A1-\u30FA]/.test(text)) return 'ja'
  if (/[\uAC00-\uD7A3\u1100-\u11FF]/.test(text)) return 'ko'
  if (/[\u3400-\u9FFF]/.test(text)) return kind==='Manga' ? 'ja' : 'zh-CN'
  if (/[\u0E01-\u0E5B]/.test(text)) return 'th'
  if (/[\u0600-\u06FF]/.test(text)) return 'ar'
  if (/[а-яё]/i.test(text)) return 'ru'
  return ''
}
function translationParts(entry) {
  const override = translationLanguages.some(([key])=>key===entry.from && key!=='auto') ? entry.from : ''
  const bodyLang = override || detectScript(entry.text,entry.kind)
  const options = [entry.title,...entry.aliases].map(title=>({title,lang:detectScript(title,entry.kind)}))
  const native = options.find(t=>t.lang && t.lang===bodyLang) ||
    options.find(t=>t.lang) || (override ? {title:entry.title,lang:override} : undefined)
  return {bodyLang,native}
}
function aboutRows() {
  const entries = stored('about',[])
  return Array.isArray(entries) ? entries : []
}
function aboutRecord(id) {
  return aboutRows().find(x=>x.id===id)
}
function updateAbout(entry) {
  save('about',[entry,...aboutRows().filter(x=>x.id!==entry.id)].slice(0,16))
}
// A stale preview must never submit a changed description, including when
// Paperback refreshes a previously opened preview from its own history.
function revision() {
  return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)
}
function sameRecord(a,b) {
  return a && b && a.title===b.title && a.text===b.text && a.kind===b.kind &&
    JSON.stringify(a.aliases)===JSON.stringify(b.aliases)
}
function formattedAbout(entry,aliases=entry.aliases) {
  const translated = entry.english
  const blocks = []
  if (translated?.text) blocks.push(translated.text)
  if (translated?.title) blocks.push('Title translation · '+translated.title)
  if (translated?.text || translated?.title) blocks.push('Machine translation by MyMemory')
  if (entry.text) blocks.push(translated?.text ? 'Original\n'+entry.text : entry.text)
  if (option('showAliases') && aliases.length)
    blocks.push('Alternate titles\n• '+aliases.join('\n• '))
  return blocks.join('\n\n')
}
function withAbout(id,info) {
  let entry = {id,title:info.primaryTitle,aliases:info.secondaryTitles,text:info.synopsis,
    kind:info.tagGroups?.[0]?.tags?.[0]?.title,cover:info.thumbnailUrl,
    rating:info.contentRating,from:'auto',revision:revision()}
  const enabled = option('translateCard')
  const previous = enabled && aboutRecord(id)
  if (sameRecord(previous,entry)) entry = {...previous,cover:entry.cover,rating:entry.rating}
  const extras = [...(info.extras||[])]
  // Never translate as a side effect of browsing or a normal library update.
  if (enabled && (entry.text || entry.aliases.length || detectScript(entry.title,entry.kind))) {
    const {native,bodyLang} = translationParts(entry)
    try {
      updateAbout(entry)
      if (native || (bodyLang && entry.text) || entry.english) {
        extras.unshift({id:'english-preview',type:'relation',title:'Description',items:[{
          id:previewPrefix+entry.revision+'/'+id,imageUrl:info.thumbnailUrl,
          title:entry.english?'View English translation':'Translate to English',
          subtitle:entry.english?'Saved on this device':'MyMemory · title and description'
        }]})
      }
    } catch { /* The original series remains usable if storage is full. */ }
  }
  const primaryTitle=preferredTitle(id,entry.title)
  const aliases=distinctNames(primaryTitle,[entry.title,entry.aliases])
  const secondaryTitles=distinctNames(primaryTitle,[entry.english?.title,aliases])
  return {...info,extras,primaryTitle,secondaryTitles,synopsis:formattedAbout(entry,aliases)}
}

// The public get endpoint accepts a single paragraph and at most 500 UTF-8
// bytes. Prefer sentence boundaries, then whitespace, then a Unicode character.
function pieces(text) {
  const result=[]
  for (let line of text.split(/\n+/).map(s=>s.trim()).filter(Boolean)) {
    const parts=[]
    while (line) {
      let bytes=0,end=0,sentence=0,space=0
      for (const ch of line) {
        const cp=ch.codePointAt(0)
        bytes+=cp<=127?1:cp<=2047?2:cp<=65535?3:4
        if (bytes>500) break
        end+=ch.length
        if (/[。！？.!?]/.test(ch)) sentence=end
        if (/\s/.test(ch)) space=end
      }
      if (end<line.length) end=sentence || space || end
      parts.push(line.slice(0,end).trim())
      line=line.slice(end).trimStart()
      if (parts.length>12) throw Error('This description is too long for a single translation.')
    }
    result.push(parts)
  }
  if (result.reduce((n,r)=>n+r.length,0)>12)
    throw Error('This description is too long for a single translation.')
  return result
}
async function requestEnglish(text,lang) {
  const url = translationOrigin+'langpair='+encodeURIComponent(lang+'|en')+'&q='+encodeURIComponent(text)
  const [response,data] = await Application.scheduleRequest({url,method:'GET',headers:{accept:'application/json'}})
  const limited = 'MyMemory has reached its usage limit. Try again later.'
  if (response.status===429) throw Error(limited)
  if (response.status!==200) throw Error('Translation is unavailable. Try again later.')
  const json = JSON.parse(Application.arrayBufferToUTF8String(data))
  if (json.quotaFinished || Number(json.responseStatus)===429) throw Error(limited)
  const out=plainText(json.responseData?.translatedText)
  if (Number(json.responseStatus)!==200 || !out || /^(MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID (?:LANGUAGE|SOURCE)|PLEASE SELECT A LANGUAGE)/i.test(out))
    throw Error('No English translation was returned. Check the source language and retry.')
  return out
}

// A third party must not receive the site's referer or any stored cookies.
// Only the fixed translation endpoint is exempt from Comix-specific headers.
for (const manager of [base.requestManager,base.cookieStorageInterceptor]) {
  const request = manager.interceptRequest.bind(manager)
  const response = manager.interceptResponse.bind(manager)
  manager.interceptRequest = async req => req.url.startsWith(translationOrigin)
    ? {method:'GET',url:req.url,headers:{accept:'application/json'}} : request(req)
  manager.interceptResponse = async (req,res,data) => req.url.startsWith(translationOrigin)
    ? data : response(req,res,data)
}
const unavailable = 'Translation is unavailable. Try again later.'
const reopen = 'Enable Translate in About and reopen this series from ComixTo Plus.'
async function translateRecord(id) {
  const entry=aboutRecord(id)
  if (!option('translateCard') || !entry) throw Error(reopen)
  if (entry.english) return entry
  if (inTranslation.has(id)) return inTranslation.get(id)
  const {native,bodyLang} = translationParts(entry)
  if (!native && !(bodyLang && entry.text)) throw Error('Choose a source language for this series in Series Preferences.')
  const paragraphs=bodyLang ? pieces(entry.text) : []
  let cancelled=false
  const current=()=>{
    const row=aboutRecord(id)
    if (cancelled || !option('translateCard') || row?.revision!==entry.revision)
      throw Error('The title or translation settings changed. Reopen the series.')
    return row
  }
  async function request(text,lang) {
    current()
    try { return await requestEnglish(text,lang) }
    catch (e) {
      if (['MyMemory has reached its usage limit. Try again later.',
        'No English translation was returned. Check the source language and retry.'].includes(e?.message)) throw e
      throw Error(unavailable)
    }
  }
  const run=async()=>{
    const output=[]
    for (const paragraph of paragraphs) {
      const line=[]
      for (const part of paragraph) line.push(await request(part,bodyLang))
      output.push(line.join(' '))
    }
    const english={text:output.join('\n\n'),title:''}
    if (native && native.title.length<=500 && pieces(native.title).flat().length===1) {
      try { english.title=await request(native.title,native.lang) }
      catch (e) { if (!english.text) throw e } // keep a completed description
    }
    if (!english.text && !english.title) throw Error(unavailable)
    const row={...current(),english}
    updateAbout(row)
    return row
  }
  const job=run()
  const pending=typeof Application.sleep==='function' ?
    Promise.race([job,Application.sleep(28).then(()=>{cancelled=true;throw Error('Translation timed out. Try again later.')})]) : job
  inTranslation.set(id,pending)
  try { return await pending } finally { inTranslation.delete(id) }
}

async function translatedView(previewId) {
  const [token,value,...rest]=previewId.slice(previewPrefix.length).split('/')
  if (rest.length || !token || !value) throw Error(reopen)
  const id=plainId(value)
  let entry=aboutRecord(id), error=''
  if (!entry || entry.revision!==token || !option('translateCard')) {
    error='This preview is out of date. Reopen the original series and tap Translate to English.'
    entry=undefined
  } else {
    try { entry=await translateRecord(id) } catch (e) { error=e.message || unavailable }
  }
  const title=entry?.title || 'Translation'
  const cover=entry?.cover || base.posterUrl(null)
  const aliases=entry ? distinctNames(title,[entry.english?.title,entry.aliases]) : []
  // Paperback renders this inside its native series screen. Keep reading on
  // the existing series so a translation never splits the chapter history.
  return {mangaId:previewId,mangaInfo:{
    primaryTitle:title+' · English preview',secondaryTitles:aliases,thumbnailUrl:cover,
    contentRating:entry?.rating || 'MATURE',shareUrl:base.mangaUrl(id),tagGroups:[],
    synopsis:[error,entry && formattedAbout(entry),'Return to the original series to read chapters.'].filter(Boolean).join('\n\n'),
    extras:[{id:'original',type:'relation',title:'Original series',
      items:[{id,imageUrl:cover,title:preferredTitle(id,title)}]}]
  }}
}

function translationSection(page) {
  const enabled=option('translateCard')
  const rows=[
    page.toggle('showAliases','Show Alternate Titles',option('showAliases'),v=>save('showAliases',!!v)),
    page.toggle('translateCard','Translate in About',enabled,v=>{
      save('translateCard',!!v)
      if (!v) save('about',[])
    })
  ]
  if (enabled) rows.push(page.button('clearAbout','Clear Translation History',()=>save('about',[])))
  return section('about','Titles and descriptions',rows,
    'Expand About and tap Translate to English, or use Series Preferences. MyMemory receives the public description and a source title when you request translation. The last 16 descriptions and results stay in Paperback. Turn this off to clear them.')
}
function seriesTranslation(page,id) {
  const row=option('translateCard') && aboutRecord(id)
  if (!row) return []
  const english=row.english
  const message=english ? [english.title,english.text,'Reopen the series to see this in About.'].filter(Boolean).join('\n\n')
    : page.translationStatus || 'Tap to send the source title and description to MyMemory for English translation. Choose the original language if detection is wrong.'
  return [section('translate','Translation',[
    page.choice('translateFrom','Source language',translationLanguages,()=>aboutRecord(id)?.from||'auto',from=>{
      const current=aboutRecord(id)
      if (current && current.from!==from) updateAbout({...current,from,english:undefined,revision:revision()})
      page.translationStatus=''
    }),
    english ? page.button('removeTranslation','Remove Translation',()=>{
      const current=aboutRecord(id)
      if (current) updateAbout({...current,english:undefined,revision:revision()})
      page.translationStatus=''
    }) : page.button('translate','Translate to English',async()=>{
      page.translationStatus='Translating…'
      page.reloadForm()
      try { await translateRecord(id);page.translationStatus='' }
      catch(e) { page.translationStatus=e.message || unavailable }
    })
  ],message)]
}
