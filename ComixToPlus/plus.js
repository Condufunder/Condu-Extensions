// SPDX-License-Identifier: GPL-3.0-only
// The stock 0.9 source handles browsing, site requests and reading. The Plus
// layer handles Paperback IDs, translation selection and local settings.
const namespace = 'comixtoplus.v1.'
const defaults = { one:true, dedupe:true, bridge:true, follow:true, order:'', filter:'off', names:'' }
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
  return handleResponse(req,res,data)
}
function verificationSettings(page,userAgent) {
  const request = {method:'GET',url:comixHome,headers:{'user-agent':userAgent}}
  const check = cookieJar.cookiesForUrl(comixHome).find(c => c.name==='cf_clearance')
  const status = !check ? 'None' : check.expires ? 'Saved' : 'Session only'
  const items = [
    item('webViewRow','open_comix','Open Comix',{
      request,
      onComplete:page.selector('finish_comix', cookies => rememberCheck(request,cookies)),
      onCancel:page.selector('cancel_comix', () => {})
    }),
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
  if (rule.all || rule.picks.some(Boolean)) rows.push(rule)
  save('rules', rows)
}

function seriesPage(id) {
  return page => {
    const rule = ruleFor(id)
    const series = recent().find(row => row.id === id)
    const labels = new Set([...(series?.groups || []), ...rule.picks.filter(Boolean)])
    const choices = [['','Automatic'], ...Array.from(labels).sort().map(name => [name,name])]
    return [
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
    rows.map(({id,title}, i) => page.link('series_' + i,title || id,seriesPage(id))) :
    [item('labelRow','empty','Open a title first',{isSelectable:false})],
    'Refresh the chapter list of a title to see it here. Your saved choices survive the recent list rotating.')]
}

function settings(page,userAgent) {
  const toggle = (key, title) => page.toggle(key,title,option(key),value => {
    save(key, Boolean(value))
    if (key === 'follow' && !value) save('last', [])
  })
  return [
    verificationSettings(page,userAgent),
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
  }
  try { save('slugs', Array.from(known).slice(-600)) } catch {}
  return result
}
for (const method of ['getSearchResults','getDiscoverSectionItems']) {
  const run = base[method].bind(base)
  base[method] = async (...args) => mapSlugs(await run(...args))
}
base.mangaUrl = id => stock.url(new Map(stored('slugs', [])).get(id) || plainId(id))
base.getSettingsForm = async () => {
  const userAgent = await Application.getDefaultUserAgent()
  return new SettingsPage('ComixTo Plus', page => settings(page,userAgent))
}
base.getMangaDetails = async id => {
  const result = await stock.manga(plainId(id))
  result.mangaId = id
  return result
}

const chapterMaps = new Map(), loading = new Map()
async function loadReleases(manga) {
  const id = plainId(manga.mangaId)
  if (loading.has(id)) return loading.get(id)
  const task = (async () => {
    const result = stock.chapters(manga)
    // A stalled WebView must not keep this title's shared promise pending
    // indefinitely. A timeout releases the slot, with no automatic retries.
    const rows = typeof Application.sleep === 'function' ? await Promise.race([
      result, Application.sleep(45).then(() => {
        throw Error('Chapter loading timed out. Use Open Comix in ComixTo Plus settings, then refresh chapters.')
      })
    ]) : await result
    if (!rows.length) throw Error('Comix returned no chapters. Use Open Comix in ComixTo Plus settings, check the title there, then refresh chapters.')
    const entries = new Map()
    for (const raw of rows) {
      const number = Number(raw.chapNum)
      if (!raw.plusId || !/^title\/[^/]+\/[^/]+$/.test(raw.chapterId)) continue
      const group = raw.plusGroup || ''
      const row = { id:String(raw.plusId), group, volume:raw.volume,
        langCode:language(raw.langCode), chapNum:Number.isFinite(number) ? number : raw.chapNum }
      entries.set(row.id, { row, raw })
    }
    if (!entries.size && rows.length) throw Error('Unexpected Comix chapter links. Refresh Chapters.')
    chapterMaps.delete(id)
    chapterMaps.set(id,entries)
    if (chapterMaps.size > 8) chapterMaps.delete(chapterMaps.keys().next().value)
    return entries
  })()
  loading.set(id, task)
  try { return await task } finally { loading.delete(id) }
}

base.getChapters = async manga => {
  const id = plainId(manga.mangaId)
  const entries = await loadReleases(manga)
  const rows = Array.from(entries.values(), entry => entry.row)
  const groups = new Map(rows.map(r => [normalized(r.group),groupName(r.group)]))
  const next = { id, title:manga.mangaInfo?.primaryTitle || recent().find(r => r.id === id)?.title || id,
    groups:Array.from(groups.values()).sort() }
  try { save('recent',[next,...recent().filter(r => r.id !== id)].slice(0,24)) } catch {}
  const filter = option('filter')
  const listed = new Set(names(option('names')).map(normalized))
  const active = !listed.size || filter === 'off' ? rows :
    rows.filter(row => listed.has(normalized(row.group)) === (filter === 'allow'))
  const rule = ruleFor(id)
  const winners = chooseChapters(active,{
    one:option('one'), dedupe:option('dedupe'), bridge:option('bridge'),
    follow:option('follow'), all:rule.all, priority:[...rule.picks.filter(Boolean),...names(option('order'))],
    last:stored('last',[]).filter(r => r.id === id).map(r => [r.lang,r.group])
  })
  return winners.map(row => {
    const { raw } = entries.get(row.id)
    return { chapterId:row.id, sourceManga:manga, langCode:row.langCode, chapNum:row.chapNum,
      title:raw.plusTitle || undefined, version:groupName(row.group), volume:row.volume ?? 0,
      publishDate:raw.publishDate, sortingIndex:row.chapNum }
  })
}
base.getChapterDetails = async chapter => {
  const id = plainId(chapter.sourceManga.mangaId), cid = String(chapter.chapterId)
  // Rebuild the URL map when the app opens a saved chapter in a new process.
  const result = chapterMaps.get(id)?.get(cid) || (await loadReleases(chapter.sourceManga)).get(cid)
  if (!result) throw Error('That upload is no longer listed. Refresh Chapters to find another version.')
  const details = await stock.details({ ...chapter, chapterId:result.raw.chapterId })
  if (details.pages?.length && option('follow')) {
    const lang = result.row.langCode
    const other = stored('last',[]).filter(r => r.id !== id || r.lang !== lang)
    try { save('last',[{id,lang,group:groupName(result.row.group)}, ...other].slice(0,128)) } catch {}
  }
  return { ...details, id:cid, mangaId:chapter.sourceManga.mangaId }
}
return { ComixToPlus:base }
