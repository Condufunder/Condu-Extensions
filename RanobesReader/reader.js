// SPDX-License-Identifier: GPL-3.0-only
// Extend Inkdex / Popmango's native reader with chapter indexing, optional
// image pages, matched colors, a local preview and updated discovery lists.
const namespace = 'ranobes.reader.09.'
const media = REPOSITORY + '/RanobesReader/static/'
const origin = 'https://ranobes.net'
const example = 'reader-preview'
const index = new BookIndex()
const options = {
  mode:['Reading format','text',{text:'Text',images:'Images'}],
  theme:['Page theme','amoled',{green:'Green',dark:'Dark Green',blue:'Dark Blue',amoled:'Dark AMOLED',custom:'Custom colors'}],
  face:['Typeface','sans',{sans:'Sans serif',serif:'Serif'}],
  size:['Text size','18',{'14':'14','16':'16','18':'18','20':'20','22':'22','24':'24'}],
  leading:['Line spacing','1.5',{'1.35':'Compact','1.5':'Regular','1.75':'Relaxed'}],
  browse:['Browse order','latest',{latest:'Latest Updates',popular:'Most Popular',novels:'All Novels'}]
}
function option(key) {
  const [,fallback,choices] = options[key]
  const value = stored(key,fallback)
  return Object.prototype.hasOwnProperty.call(choices,value) ? value : fallback
}
function style() {
  return styleFor(option('theme'),option('face'),option('size'),option('leading'),stored('bg',''),stored('fg',''))
}
const imageMode = () => option('mode') === 'images'
// Paperback selects its reader from the title before it asks for the chapter.
// A preference can change between these calls, or in another process. Scope
// both cache keys to the chosen format, retaining old untagged library keys.
const typeFor = mode => mode === 'images' ? 'comic' : 'novel'
const formatLabel = mode => mode === 'images' ? 'Images' : 'Text'
const typedId = (id,mode) => 'rn-'+mode+'/'+id.replace(/^\//,'')
function untag(id) {
  const prefix = /^rn-(text|images)\/(.+)$/.exec(id)
  if (!prefix) return {path:id}
  const key = prefix[2]
  const path = key===example || /^rn-pos-\d+-\d+$/.test(key) ? key : '/'+key
  return {path,mode:prefix[1]}
}
function savedMode(manga) {
  const type = manga.mangaInfo?.contentType
  if (type === 'comic') return 'images'
  if (type === 'novel') return 'text'
  return undefined
}
function searchItem(row,mode=option('mode')) {
  return {...row,mangaId:typedId(row.mangaId,mode),
    subtitle:[formatLabel(mode),row.subtitle].filter(Boolean).join(' · ')}
}
function makeTitle(id,info) {
  const {mode,path}=untag(id)
  const selected = mode || option('mode')
  const alternatives = mode ? [mode==='text'?'images':'text'] : ['text','images']
  const relation = {type:'relation',id:'formats',title:'Reading format',items:alternatives.map(other=>({
    id:typedId(path,other),title:'Open as '+formatLabel(other),imageUrl:info.thumbnailUrl,
    subtitle:info.primaryTitle
  }))}
  return {mangaId:id,mangaInfo:{...info,contentType:typeFor(selected),
    additionalInfo:{...info.additionalInfo,'Reading format':formatLabel(selected)},
    extras:[relation,...(info.extras||[])]}}
}
const originalSettings = base.getSettingsForm.bind(base)
base.getSettingsForm = async () => {
  const original = await originalSettings()
  return new SettingsPage('Ranobes Reader', page => {
    const select = key => page.choice(key, options[key][0], Object.entries(options[key][2]),
      () => option(key), value => {
        save(key,value)
        if (key === 'browse' || key === 'mode') Application.invalidateDiscoverSections?.()
      })
    const color = (key,title,fallback) =>
      page.input(key,title,stored(key,fallback),v => save(key,clean(v)))
    const rows = [select('theme')]
    if (option('theme') === 'custom') {
      rows.push(color('bg','Background','#19191a'),color('fg','Text color','#cccccc'))
    }
    rows.push(select('face'),select('size'),select('leading'))
    if (!imageMode()) rows.push(page.toggle('styled','Apply style to text',stored('styled',true),v => save('styled',!!v)))
    return [
      section('format','Reader',[select('mode')],
        'Choose the format for Search and Discover. Saved entries keep their reader. To switch, search again and open the result marked Text or Images.'),
      section('appearance','Appearance',rows,
        'Both formats share the same colors. Use six hex digits for each custom color. Paperback may override text styles. Images fixes the palette and layout.'),
      section('discover','Discovery',[select('browse')],'Choose the first list and the default order for an empty search.'),
      ...original.getSections(),
      section('storage','Local storage',[page.button('clear','Clear page and list cache',() => {
        index.currentIndex = null
        save('index',null)
        for (let i=0;i<8;i++) save('slot'+i,null)
      })],'Close open chapters first. This clears locally rendered layouts and the last chapter index. Your library and downloads stay in Paperback.')
    ]
  })
}

// Keep upstream search filters and metadata. The reading order feed is the
// actual updates page. Views are sorted at the site, not by local page rank.
const standardSections = base.getDiscoverSections.bind(base)
const standardItems = base.getDiscoverSectionItems.bind(base)
const standardSearch = base.getSearchResults.bind(base)
const standardSorts = base.getSortingOptions.bind(base)
const preview = () => searchItem({mangaId:example,title:'Reader Preview',imageUrl:media+'icon.png',
  subtitle:'The Last Lantern',contentRating:'SAFE'})
function fixItem(item) {
  const id = localPath(item.mangaId,'novel')
  return id ? searchItem({...item,mangaId:id}) : null
}
function fixList(result) {
  return { ...result, items:result.items.map(fixItem).filter(Boolean) }
}
async function listing(order,query,metadata) {
  const title = clean(query.title)
  const filtered = tools.searchPath(title,query.metadata,order==='popular'?{id:'views_desc'}:undefined)
  const chronological = order==='latest' && !filtered
  const route = chronological ? '/updates/' : filtered || '/novels/'
  const state = metadata?.route === route ? metadata : {}
  const seen = new Set(state.seen || [])
  const rows = []
  let page = state.page || 1, more = false
  for (let pass=0;pass<5;pass++){
    const $ = tools.load(await tools.fetchHtml(origin+route+(page>1?'page/'+page+'/':'')))
    const data = catalog($,chronological,order,seen)
    rows.push(...data.rows)
    more = data.more
    page++
    if (!more || ((order!=='latest' || chronological) && rows.length)) break
  }
  if (order==='latest' && filtered) rows.sort((a,b)=>b.seconds-a.seconds)
  const mode = option('mode')
  const items = rows.map(({item:{image,...item}})=>searchItem({...item,imageUrl:image},mode))
  return {items,metadata:more && rows.length ? {route,page,seen:Array.from(seen)} : undefined}
}
base.getDiscoverSections = async () => {
  const all = await standardSections()
  const type = all.find(x=>x.id==='most-viewed').type
  const feeds = ['latest','popular','novels'].map(id=>({id,title:options.browse[2][id],type}))
  return [feeds.find(s=>s.id===option('browse')),...feeds.filter(s=>s.id!==option('browse')),
    ...all.filter(s=>['most-rated','completed'].includes(s.id)),{id:'sample',title:'Try the reader',type}]
}
base.getDiscoverSectionItems = async (section,metadata) => {
  if (section.id==='sample') return {items:[{...preview(),type:'prominentCarouselItem'}]}
  if (!['latest','popular','novels'].includes(section.id)) return fixList(await standardItems(section,metadata))
  const result = await listing(section.id,{title:''},metadata)
  return {...result,items:result.items.map(row=>({...row,type:'prominentCarouselItem'}))}
}
base.getSortingOptions = async () => [{id:'default',label:'Default'},{id:'latest',label:'Latest Updates'},
  {id:'views_desc',label:'Most Popular (views)'},...(await standardSorts()).filter(o=>!['default','views_desc'].includes(o.id))]
base.getSearchResults = async (query, metadata, sort) => {
  const title = clean(query.title)
  if (/^reader preview$/i.test(title)) return {items:[preview()]}
  const direct = localPath(title,'novel')
  if (direct) {
    const mode = option('mode')
    const {mangaInfo:info} = await base.getMangaDetails(typedId(direct,mode))
    return {items:[searchItem({mangaId:direct,title:info.primaryTitle,imageUrl:info.thumbnailUrl,contentRating:info.contentRating},mode)]}
  }
  if (sort?.id === 'latest' || sort?.id === 'views_desc')
    return listing(sort.id==='latest'?'latest':'popular',{...query,title},metadata)
  if ((!sort || sort.id==='default') && !title && !tools.searchPath('',query.metadata))
    return listing(option('browse'),{...query,title},metadata)
  return fixList(await standardSearch({...query,title},metadata,sort))
}
base.getMangaDetails = async id => {
  const {path:raw} = untag(id)
  if (raw===example) return makeTitle(id,{
    primaryTitle:'Reader Preview',secondaryTitles:[],thumbnailUrl:media+'icon.png',
    synopsis:'Try the selected format and colors on a short original chapter.',
    author:'Condufunder',status:'Completed',contentRating:'SAFE'})
  const path = mustPath(raw,'novel')
  const $ = tools.load(await tools.fetchHtml(origin+path))
  const wrap = $('.r-desription .cont-text, .r-description .cont-text').first()
  const full = wrap.find('.moreless__full').first()
  const copy = (clean(full.text()) ? full : wrap).clone()
  copy.find('script,style,button,.grey,.moreless__toggle,.moreless_btns,a[href*="/tags/genre/"]').remove()
  copy.find('br').replaceWith(' ')
  copy.find('p, div').each((_,el)=>{$(el).append(' ')})
  const result = tools.details($,origin+path)
  const info = result.mangaInfo
  info.synopsis = clean(copy.text()) || info.synopsis
  info.author ||= clean($('h1.title a').first().text()) || undefined
  info.shareUrl = origin+path
  return makeTitle(id,info)
}

base.getChapters = async manga => {
  const {path,mode} = untag(manga.mangaId)
  const contentType = typeFor(mode || savedMode(manga) || option('mode'))
  const sourceManga = {...manga,mangaInfo:{...manga.mangaInfo,contentType}}
  const rows = path===example ? [{id:example,name:'The Last Lantern',chapNum:1,sortingIndex:1}] :
    await index.getChapters(path)
  return rows.map(row=>({chapterId:mode ? typedId(row.id,mode) : row.id,sourceManga,langCode:'en',chapNum:row.chapNum,
    volume:0,title:row.name || undefined,sortingIndex:row.sortingIndex,publishDate:row.time}))
}

function escapeXML(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}
// Build clean XHTML from the reading area. Only passive, typographic tags
// survive. Links, ads, handlers, forms and site styling cannot enter the reader.
function textPage($, paragraphs, heading) {
  let body
  if ($) {
    const root = $('#arrticle, #article .chapter-content').first().clone()
    const allowed = /^(?:p|div|br|em|i|strong|b|u|s|sup|sub|small|hr|li|ol|ul|h[1-6]|blockquote|pre|span|section|ruby|rt)$/
    root.find('*').toArray().reverse().forEach(node => {
      const el = $(node)
      if (node.name==='img') {
        el.replaceWith(escapeXML(node.attribs.alt ? '['+node.attribs.alt+']' : ''))
      } else if (!allowed.test(node.name)) el.replaceWith(el.contents())
      else for (const key of Object.keys(node.attribs || {})) el.removeAttr(key)
    })
    body = tools.load(root.html() || '', null, false).html({xml:true}).trim()
    if (body && heading) body = '<h3>'+escapeXML(heading)+'</h3>'+body
  }
  if (!body) body = paragraphs.map(p=>'<p>'+escapeXML(p)+'</p>').join('')
  let css='', inline=''
  if (stored('styled',true)) {
    const s=style()
    const colors='background-color:'+s.bg+' !important;color:'+s.fg+' !important;'
    const font='font-family:'+(s.face==='serif'?'Georgia,serif':'-apple-system,sans-serif')+
      ';font-size:'+s.size+'px;line-height:'+s.leading+';'
    css='<style type="text/css">html,body,body *{'+colors+'}body{'+font+'}p{margin:0 0 0.8em}</style>'
    inline=' style="'+colors+font+'"'
  }
  return '<html xmlns="http://www.w3.org/1999/xhtml"><head>'+css+'</head><body'+inline+'>'+body+'</body></html>'
}

// Only opaque page tokens, slot numbers and page numbers appear on GitHub
// Pages. The 0.9 response hook returns a new ArrayBuffer for every PNG.
const marker = media+'page.png?rn='
const interceptor = base.requestManager
const request = interceptor.interceptRequest.bind(interceptor)
const response = interceptor.interceptResponse.bind(interceptor)
interceptor.interceptRequest = async req => req.url.startsWith(marker) ?
  {url:req.url,method:'GET',headers:{accept:'image/png'}} : request(req)
interceptor.interceptResponse = async (req,res,data) => {
  if (!req.url.startsWith(marker)) return response(req,res,data)
  const match = /^([0-7])-([a-z0-9]+)-(\d+)$/.exec(req.url.slice(marker.length))
  const record = match && stored('slot'+match[1],null)
  if (!record || record.token!==match[2] || !record.book.pages[+match[3]])
    throw Error('This local page expired. Close and reopen the chapter.')
  if (res.status!==200) throw Error('The page template is unavailable. Retry or choose Text.')
  return png(record.book,+match[3]).buffer
}
function imagePages(paragraphs) {
  const book = typeset(paragraphs,style())
  const slot = stored('next',0)%8
  const token = Date.now().toString(36)+Math.random().toString(36).slice(2,12)
  save('slot'+slot,{token,book})
  save('next',(slot+1)%8)
  return book.pages.map((_,i)=>marker+slot+'-'+token+'-'+i)
}
base.getChapterDetails = async chapter => {
  const mangaId = chapter.sourceManga.mangaId, id = chapter.chapterId
  const title = untag(mangaId), part = untag(id)
  if (title.mode !== part.mode) throw Error('Chapter format changed. Refresh chapters or reopen the matching Search result.')
  // For an already opened title, the reader chosen by the app takes priority.
  const mode = savedMode(chapter.sourceManga) || title.mode || option('mode')
  let $, heading, paragraphs
  if (title.path===example && part.path===example) paragraphs = sampleText
  else {
    const number = mustPath(title.path,'novel').match(/^\/novels\/(\d+)-/)[1]
    const match = /^rn-pos-(\d+)-(\d+)$/.exec(part.path)
    if (match && match[1]!==number) throw Error('That entry belongs to another novel.')
    const row = match ? await index.resolvePosition(number,+match[2]) : null
    const path = mustPath(row ? row.id : part.path,'chapter')
    if (!path.includes('-'+number+'/')) throw Error('Refresh chapters to update this novel’s links.')
    $ = tools.load(await tools.fetchHtml(origin+path))
    paragraphs = paragraphsFrom($)
    if (row?.title && clean(paragraphs[0])!==row.title) {
      heading=row.title
      paragraphs.unshift(heading)
    }
  }
  if (mode==='images') return {id,mangaId,type:'images',pages:imagePages(paragraphs)}
  return {id,mangaId,type:'html',html:textPage($,paragraphs,heading)}
}
return { RanobesReader:base }
